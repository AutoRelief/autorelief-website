// Place at the project root: api/paystack-test.js.
// Preview-only test checkout. Never writes to the order database.
import { randomUUID } from 'node:crypto';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const REFERENCE = /^ar-test-[0-9a-f-]{36}$/i;
const CHECKOUT_HOST = 'checkout.paystack.com';

function enabled() {
  return process.env.VERCEL_ENV === 'preview' &&
    process.env.VERCEL_GIT_COMMIT_REF === 'otp-integration' &&
    /^sk_test_[A-Za-z0-9]+$/.test(process.env.PAYSTACK_SECRET_KEY || '') &&
    Boolean(process.env.VITE_SUPABASE_URL && process.env.VITE_SUPABASE_ANON_KEY);
}

function reply(status, data) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });
}

class CheckoutError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function jsonFetch(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(15000),
    redirect: 'error'
  });
  let data;
  try { data = await response.json(); } catch { data = null; }
  return { ok: response.ok, data };
}

function approvedAmount(order) {
  function cents(value) {
    const match = /^(\d{1,11})(?:\.(\d{1,2}))?$/.exec(String(value));
    if (!match) return null;
    const n = Number(match[1]) * 100 + Number((match[2] || '').padEnd(2, '0'));
    return Number.isSafeInteger(n) ? n : null;
  }

  const subtotal = cents(order.quoted_price);
  const delivery = cents(order.delivery_fee);

  if (subtotal === null || delivery === null || subtotal <= 0 ||
      !Number.isSafeInteger(subtotal + delivery)) {
    throw new CheckoutError(409, 'This quotation has an invalid total.');
  }

  return subtotal + delivery;
}

async function loadAuthorizedOrder(request, requestId, quoteId) {
  if (!UUID.test(requestId || '') || !UUID.test(quoteId || '')) {
    throw new CheckoutError(400, 'Invalid quotation.');
  }

  const authorization = request.headers.get('authorization') || '';

  if (!/^Bearer [^\s]+$/.test(authorization)) {
    throw new CheckoutError(401, 'Sign in first.');
  }

  const base = process.env.VITE_SUPABASE_URL.replace(/\/$/, '');

  const headers = {
    apikey: process.env.VITE_SUPABASE_ANON_KEY,
    Authorization: authorization
  };

  const auth = await jsonFetch(base + '/auth/v1/user', { headers });
  const user = auth.data;

  if (!auth.ok || !UUID.test(user?.id || '') ||
      user.is_anonymous === true || !user.email) {
    throw new CheckoutError(401, 'Sign in with your email account to test checkout.');
  }

  const query = new URLSearchParams({
    select: 'id,user_id,status,archived_at,quoted_price,delivery_fee,autorelief_quote_id,autorelief_quote_approved_at',
    id: 'eq.' + requestId,
    user_id: 'eq.' + user.id,
    limit: '1'
  });

  const result = await jsonFetch(
    base + '/rest/v1/spare_parts_requests?' + query,
    { headers }
  );

  if (!result.ok) {
    throw new CheckoutError(502, 'Unable to load your quotation. Try again.');
  }

  const order = Array.isArray(result.data) ? result.data[0] : null;

  if (!order || order.user_id !== user.id || order.id !== requestId) {
    throw new CheckoutError(404, 'Quotation not found.');
  }

  if (order.archived_at ||
      order.status !== 'approved' ||
      !order.autorelief_quote_approved_at ||
      order.autorelief_quote_id !== quoteId) {
    throw new CheckoutError(409, 'This quotation is no longer approved or has changed.');
  }

  return { user, order, amount: approvedAmount(order) };
}

function callbackOrigin(request) {
  const origin = request.headers.get('origin');

  const hosts = [
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL
  ].filter(Boolean);

  if (!origin ||
      !hosts.includes(origin.replace(/^https:\/\//, '')) ||
      !origin.startsWith('https://')) {
    throw new CheckoutError(403, 'Open the AutoRelief preview deployment to test checkout.');
  }

  return origin;
}

async function paystack(path, options = {}) {
  return jsonFetch('https://api.paystack.co' + path, {
    ...options,
    headers: {
      Authorization: 'Bearer ' + process.env.PAYSTACK_SECRET_KEY,
      'Content-Type': 'application/json'
    }
  });
}

async function initialize(request, context) {
  const origin = callbackOrigin(request);
  const { user, order, amount } = context;

  const reference = 'ar-test-' + randomUUID();

  const callback = new URL('/', origin);
  callback.searchParams.set('ar_test_request', order.id);
  callback.searchParams.set('ar_test_quote', order.autorelief_quote_id);
  callback.searchParams.set('ar_test_reference', reference);

  const cancel = new URL(callback);
  cancel.searchParams.set('ar_test_cancel', '1');

  const result = await paystack('/transaction/initialize', {
    method: 'POST',
    body: JSON.stringify({
      email: user.email,
      amount: String(amount),
      currency: 'NGN',
      reference,
      callback_url: callback.href,
      channels: ['card'],
      metadata: JSON.stringify({
        autorelief_test: true,
        autorelief_request_id: order.id,
        autorelief_quote_id: order.autorelief_quote_id,
        autorelief_user_id: user.id,
        cancel_action: cancel.href
      })
    })
  });

  const txn = result.data?.data;
  let checkout;

  try {
    checkout = new URL(txn.authorization_url);
  } catch {
    checkout = null;
  }

  if (!result.ok ||
      result.data?.status !== true ||
      txn?.reference !== reference ||
      !checkout ||
      checkout.protocol !== 'https:' ||
      checkout.hostname !== CHECKOUT_HOST ||
      checkout.username ||
      checkout.password ||
      checkout.port) {
    throw new CheckoutError(502, 'Paystack could not open test checkout. Please try again.');
  }

  return reply(200, {
    authorizationUrl: checkout.href,
    reference,
    mode: 'test'
  });
}

async function verify(context, reference) {
  if (!REFERENCE.test(reference || '')) {
    throw new CheckoutError(400, 'Invalid test payment reference.');
  }

  const { user, order, amount } = context;

  const result = await paystack(
    '/transaction/verify/' + encodeURIComponent(reference)
  );

  if (!result.ok ||
      result.data?.status !== true ||
      !result.data?.data) {
    throw new CheckoutError(502, 'Could not verify the test payment yet. Retry in a moment.');
  }

  const txn = result.data.data;
  let metadata = txn.metadata;

  if (typeof metadata === 'string') {
    try {
      metadata = JSON.parse(metadata);
    } catch {
      metadata = null;
    }
  }

  if (txn.reference !== reference ||
      txn.domain !== 'test' ||
      txn.currency !== 'NGN' ||
      Number(txn.amount) !== amount ||
      metadata?.autorelief_test !== true ||
      metadata.autorelief_request_id !== order.id ||
      metadata.autorelief_quote_id !== order.autorelief_quote_id ||
      metadata.autorelief_user_id !== user.id ||
      String(txn.customer?.email || '').toLowerCase() !== user.email.toLowerCase()) {
    throw new CheckoutError(409, 'This test payment does not match your approved quotation.');
  }

  return reply(200, {
    mode: 'test',
    verified: txn.status === 'success',
    amountKobo: amount,
    reference,
    paymentStatus: txn.status === 'success' ? 'success' : 'not confirmed'
  });
}

export default {
  async fetch(request) {
    const active = enabled();

    if (request.method === 'GET') {
      return reply(200, { enabled: active, mode: 'test' });
    }

    if (request.method !== 'POST') {
      return reply(405, { error: 'Method not allowed.' });
    }

    if (!active) {
      return reply(403, {
        error: 'Test checkout is not enabled on this deployment.'
      });
    }

    try {
      callbackOrigin(request);

      const body = await request.json().catch(() => null);

      if (!body || !['initialize', 'verify'].includes(body.action)) {
        throw new CheckoutError(400, 'Invalid payment action.');
      }

      const context = await loadAuthorizedOrder(
        request,
        body.requestId,
        body.quoteId
      );

      if (body.action === 'initialize') {
        return await initialize(request, context);
      }

      return await verify(context, body.reference);

    } catch (error) {
      if (error instanceof CheckoutError) {
        return reply(error.status, { error: error.message });
      }

      return reply(502, {
        error: 'Test payment service is temporarily unavailable. Please retry.'
      });
    }
  }
};
