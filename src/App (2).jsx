import React, { useEffect, useMemo, useState, useRef } from "react";
import { createClient } from "@supabase/supabase-js";
import L from "leaflet";
import {
  ArrowRight, MapPin, ShieldCheck, Wrench, Truck, Search, Menu, X,
  Navigation, Phone, Clock3, CheckCircle2, AlertTriangle, CarFront,
  PackageSearch, UserRound, ChevronRight, WifiOff, LocateFixed, Mic, Zap
} from "lucide-react";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;
const smsNumber = import.meta.env.VITE_DISPATCH_SMS_NUMBER || "+2348000000000";

const models = {
  "Acura": [
    "MDX",
    "TL",
    "RDX"
  ],
  "Ashok Leyland": [
    "Dost",
    "Boss",
    "Partner"
  ],
  "Aston Martin": [
    "DB11",
    "DB12",
    "DBX",
    "Vantage"
  ],
  "Audi": [
    "A4",
    "A6",
    "Q5",
    "Q7"
  ],
  "BAIC": [
    "X35",
    "X55",
    "X65",
    "BJ40",
    "BJ80"
  ],
  "BMW": [
    "3 Series",
    "5 Series",
    "X3",
    "X5",
    "1 Series",
    "2 Series",
    "4 Series",
    "6 Series",
    "7 Series",
    "8 Series",
    "X1",
    "X2",
    "X4",
    "X6",
    "X7"
  ],
  "BYD": [
    "Atto 3",
    "Dolphin",
    "Seal",
    "Han",
    "Tang",
    "Song Plus"
  ],
  "Bentley": [
    "Bentayga",
    "Continental GT",
    "Flying Spur"
  ],
  "Buick": [
    "Enclave",
    "Encore",
    "Envision",
    "Regal"
  ],
  "Cadillac": [
    "Escalade",
    "CTS",
    "XT5",
    "XT6",
    "SRX"
  ],
  "Changan": [
    "CS35 Plus",
    "CS55 Plus",
    "CS75 Plus",
    "Alsvin",
    "Eado",
    "UNI-T",
    "UNI-K"
  ],
  "Chery": [
    "Tiggo 2",
    "Tiggo 4",
    "Tiggo 7",
    "Tiggo 8",
    "Arrizo 5",
    "Arrizo 6"
  ],
  "Chevrolet": [
    "Cruze",
    "Equinox"
  ],
  "Chrysler": [
    "300",
    "Pacifica",
    "Town & Country"
  ],
  "Citroën": [
    "C3",
    "C4",
    "C5 Aircross",
    "Berlingo"
  ],
  "DFSK": [
    "Glory 580",
    "Glory 500",
    "C35"
  ],
  "Dacia": [
    "Duster",
    "Sandero",
    "Logan"
  ],
  "Daewoo": [
    "Matiz",
    "Lanos",
    "Nubira",
    "Leganza"
  ],
  "Daihatsu": [
    "Terios",
    "Mira",
    "Charade",
    "Sirion"
  ],
  "Dodge": [
    "Charger",
    "Challenger",
    "Durango",
    "Journey",
    "Caliber"
  ],
  "Dongfeng": [
    "AX7",
    "Rich",
    "Shine",
    "580"
  ],
  "FAW": [
    "Bestune T77",
    "Bestune T99",
    "V2"
  ],
  "Ferrari": [
    "Roma",
    "Portofino",
    "488",
    "F8",
    "Purosangue"
  ],
  "Fiat": [
    "500",
    "Panda",
    "Tipo",
    "Ducato"
  ],
  "Ford": [
    "Edge",
    "Explorer",
    "Escape",
    "Focus",
    "Fusion",
    "Fiesta",
    "Ranger",
    "F-150",
    "Transit",
    "Expedition",
    "Mustang"
  ],
  "Foton": [
    "Tunland",
    "View",
    "Toano",
    "Aumark"
  ],
  "GAC": [
    "GS3",
    "GS4",
    "GS5",
    "GS8",
    "GA4",
    "GA6",
    "GN8",
    "Emkoo",
    "Empow"
  ],
  "GMC": [
    "Yukon",
    "Terrain",
    "Acadia",
    "Sierra"
  ],
  "Geely": [
    "Coolray",
    "Emgrand",
    "Azkarra",
    "Okavango",
    "Monjaro"
  ],
  "Genesis": [
    "G70",
    "G80",
    "G90",
    "GV70",
    "GV80"
  ],
  "Great Wall": [
    "Wingle 5",
    "Wingle 7",
    "Poer"
  ],
  "Haval": [
    "H2",
    "H6",
    "H9",
    "Jolion"
  ],
  "Honda": [
    "Accord",
    "Civic",
    "CR-V",
    "Pilot",
    "Odyssey",
    "City",
    "Fit",
    "HR-V",
    "Passport",
    "Crosstour"
  ],
  "Hummer": [
    "H2",
    "H3",
    "EV"
  ],
  "Hyundai": [
    "Elantra",
    "Sonata",
    "Tucson",
    "Santa Fe",
    "Accent",
    "i10",
    "i20",
    "i30",
    "Creta",
    "Starex",
    "Palisade"
  ],
  "Infiniti": [
    "FX",
    "Q50",
    "QX60"
  ],
  "Innoson": [
    "G5",
    "G6",
    "G40",
    "G80",
    "Caris",
    "Ikenga",
    "IVM 5000"
  ],
  "Isuzu": [
    "D-Max",
    "MU-X",
    "N-Series"
  ],
  "Iveco": [
    "Daily",
    "Eurocargo",
    "S-Way"
  ],
  "JAC": [
    "J4",
    "J7",
    "S2",
    "S3",
    "S4",
    "S5",
    "T6",
    "T8",
    "T9"
  ],
  "JMC": [
    "Vigus",
    "Boarding",
    "Carryall"
  ],
  "Jaguar": [
    "XF",
    "XJ",
    "F-Pace",
    "E-Pace",
    "XE"
  ],
  "Jeep": [
    "Wrangler",
    "Cherokee",
    "Grand Cherokee",
    "Compass",
    "Renegade"
  ],
  "Jetour": [
    "X70",
    "X90",
    "Dashing",
    "T2"
  ],
  "Kia": [
    "Rio",
    "Sportage",
    "Sorento",
    "Optima",
    "Picanto",
    "Cerato",
    "Forte",
    "K5",
    "Seltos",
    "Carnival",
    "Telluride"
  ],
  "Lamborghini": [
    "Urus",
    "Huracan",
    "Aventador",
    "Revuelto"
  ],
  "Land Rover": [
    "Range Rover",
    "Discovery",
    "Defender",
    "Range Rover Sport",
    "Range Rover Evoque",
    "Range Rover Velar",
    "Discovery Sport",
    "Freelander"
  ],
  "Lexus": [
    "RX",
    "ES",
    "GX",
    "IS",
    "LX",
    "NX",
    "UX",
    "GS",
    "LS",
    "RC"
  ],
  "Lincoln": [
    "Navigator",
    "Aviator",
    "MKX",
    "MKZ",
    "Nautilus"
  ],
  "MAN": [
    "TGL",
    "TGM",
    "TGS",
    "TGX"
  ],
  "MG": [
    "MG3",
    "MG5",
    "MG6",
    "ZS",
    "HS",
    "RX5"
  ],
  "Mahindra": [
    "Scorpio",
    "XUV500",
    "XUV700",
    "Thar",
    "Pik Up"
  ],
  "Maserati": [
    "Ghibli",
    "Levante",
    "Quattroporte",
    "Grecale"
  ],
  "Maxus": [
    "T60",
    "T90",
    "G10",
    "V80"
  ],
  "Mazda": [
    "Mazda3",
    "Mazda6",
    "CX-5"
  ],
  "McLaren": [
    "570S",
    "720S",
    "Artura",
    "GT"
  ],
  "Mercedes-Benz": [
    "C-Class",
    "E-Class",
    "GLE",
    "GLK",
    "S-Class",
    "A-Class",
    "B-Class",
    "CLA",
    "CLS",
    "GLA",
    "GLB",
    "GLC",
    "GLS",
    "G-Class",
    "ML-Class",
    "GL-Class",
    "Sprinter",
    "Vito"
  ],
  "Mini": [
    "Cooper",
    "Countryman",
    "Clubman"
  ],
  "Mitsubishi": [
    "Outlander",
    "Pajero",
    "Lancer"
  ],
  "Nissan": [
    "Altima",
    "Sentra",
    "Pathfinder",
    "Murano",
    "Sunny",
    "Almera",
    "Maxima",
    "Note",
    "Juke",
    "Qashqai",
    "X-Trail",
    "Patrol",
    "Navara",
    "Frontier",
    "Primera"
  ],
  "Opel": [
    "Astra",
    "Corsa",
    "Insignia",
    "Mokka",
    "Vectra"
  ],
  "Peugeot": [
    "206",
    "307",
    "406",
    "508",
    "207",
    "208",
    "301",
    "308",
    "407",
    "3008",
    "5008",
    "Partner",
    "Boxer"
  ],
  "Pontiac": [
    "Vibe",
    "G6",
    "Grand Prix"
  ],
  "Porsche": [
    "Cayenne",
    "Macan",
    "Panamera",
    "911",
    "Taycan"
  ],
  "Proton": [
    "Saga",
    "Persona",
    "X50",
    "X70"
  ],
  "Ram": [
    "1500",
    "2500",
    "3500",
    "ProMaster"
  ],
  "Renault": [
    "Clio",
    "Megane",
    "Duster",
    "Koleos",
    "Logan"
  ],
  "Rolls-Royce": [
    "Ghost",
    "Phantom",
    "Cullinan",
    "Wraith"
  ],
  "SEAT": [
    "Ibiza",
    "Leon",
    "Ateca",
    "Arona"
  ],
  "Scania": [
    "P Series",
    "G Series",
    "R Series",
    "S Series"
  ],
  "Scion": [
    "tC",
    "xB",
    "xD",
    "FR-S"
  ],
  "Sinotruk": [
    "HOWO",
    "Sitrak"
  ],
  "Skoda": [
    "Octavia",
    "Superb",
    "Kodiaq",
    "Karoq",
    "Fabia"
  ],
  "SsangYong": [
    "Rexton",
    "Korando",
    "Tivoli",
    "Actyon"
  ],
  "Subaru": [
    "Forester",
    "Outback",
    "Legacy",
    "Impreza",
    "WRX",
    "Crosstrek"
  ],
  "Suzuki": [
    "Swift",
    "Vitara"
  ],
  "Tata": [
    "Nexon",
    "Harrier",
    "Safari",
    "Tiago",
    "Xenon"
  ],
  "Tesla": [
    "Model S",
    "Model 3",
    "Model X",
    "Model Y",
    "Cybertruck"
  ],
  "Toyota": [
    "Corolla",
    "Camry",
    "Highlander",
    "RAV4",
    "Sienna",
    "Land Cruiser",
    "Hilux",
    "Venza",
    "Avalon",
    "Yaris",
    "Hiace",
    "Coaster",
    "Prado",
    "Fortuner",
    "Matrix",
    "4Runner",
    "Tacoma",
    "Tundra",
    "Avensis",
    "Picnic",
    "Verso"
  ],
  "Volkswagen": [
    "Golf",
    "Passat",
    "Tiguan",
    "Jetta",
    "Polo",
    "Touareg",
    "Transporter",
    "Amarok",
    "Sharan",
    "Beetle"
  ],
  "Volvo": [
    "XC60",
    "XC90"
  ]
};

  function MechanicFinder() {
  const [mechanics, setMechanics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMechanics() {
      if (!supabase) {
        setError("Service temporarily unavailable.");
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .rpc("get_map_providers");

      if (error) {
        setError("Unable to load mechanics.");
      } else {
        setMechanics(
          (data || []).filter(
            p => p.provider_type === "Mechanic"
          )
        );
      }

      setLoading(false);
    }

    loadMechanics();
  }, []);

  return (
    <div className="service-grid">
      {loading && <p>Finding mechanics...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && mechanics.length === 0 && (
        <p>No mechanics currently available.</p>
      )}

      {mechanics.map(mechanic => (
        <div className="service-card" key={mechanic.id}>
          <Wrench size={24} />
          <h3>{mechanic.business_name}</h3>
          <p>Verified mechanic</p>
          <p>Available for assistance</p>
          <a className="btn btn-primary" href="#rescue">
            Request assistance
          </a>
        </div>
      ))}
    </div>
  );
}
const RESCUE_STEPS = [
  ["pending", "Request received"], ["assigned", "Provider assigned"],
  ["en_route", "Provider on the way"], ["arrived", "Provider arrived"],
  ["in_progress", "Work in progress"], ["awaiting_otp", "Awaiting your confirmation"],
  ["completed", "Service completed"]
];
const PART_STEPS = [
  ["pending", "Request received"], ["sourcing", "Sourcing part"],
  ["quoted", "Quote ready"], ["approved", "Quote approved"], ["paid", "Payment verified"],
  ["dispatched", "Out for delivery"], ["delivered", "Delivery confirmed"]
];
const NEXT_RESCUE = { assigned: "en_route", en_route: "arrived", arrived: "in_progress", in_progress: "awaiting_otp" };
const NEXT_LABEL = { en_route: "On my way", arrived: "I have arrived", in_progress: "Start work", awaiting_otp: "Request completion confirmation" };
const cardStyle = { padding: 16, marginTop: 12, border: "1px solid #ddd", borderRadius: 12 };
const buttonRow = { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 12 };
const statusLabel = status => String(status || "pending").replace(/_/g, " ");
const partSeller = p => /part/i.test(String(p.provider_type || ""));
const hasFullPayment = r => r.paid_at && String(r.payment_reference || "").trim() &&
  r.quoted_price != null && r.delivery_fee != null && r.amount_paid != null &&
  Number(r.amount_paid) >= Number(r.quoted_price) + Number(r.delivery_fee);

function useDashboardData(load) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const sequence = useRef(0);
  const alive = useRef(false);
  const refresh = React.useCallback(async () => {
    const ticket = ++sequence.current;
    if (!alive.current) return;
    try {
      const result = await load();
      if (alive.current && ticket === sequence.current) {
        setData(result);
        setError("");
        setLoading(false);
      }
    } catch (e) {
      if (alive.current && ticket === sequence.current) {
        setError(e.message || "Unable to load requests.");
        setLoading(false);
      }
    }
  }, [load]);
  useEffect(() => {
    alive.current = true;
    refresh();
    const timer = setInterval(refresh, 5000);
    return () => {
      alive.current = false;
      sequence.current++;
      clearInterval(timer);
    };
  }, [refresh]);
  return {data, error, loading, refresh};
}

function RequestTimeline({status, steps}) {
  const current = steps.findIndex(([value]) => value === status);
  if (status === "cancelled") return <p style={{color:"#b91c1c",fontWeight:"bold"}}>Request cancelled</p>;
  if (current < 0) return <p>Status: {statusLabel(status)}</p>;
  return <div style={{background:"#faf8f2",color:"#222",padding:16,borderRadius:12,marginTop:12}}>
    {steps.map(([value,label], index) => (
      <div key={value} style={{display:"flex",alignItems:"center",gap:12,padding:"8px 0",opacity:index <= current ? 1 : 0.5}}>
        <span style={{background:index <= current ? "#c9a227" : "#777",color:"#fff",borderRadius:"50%",width:28,height:28,display:"grid",placeItems:"center",flexShrink:0}}>{index < current ? "✓" : index+1}</span>
        <span style={{fontWeight:index === current ? "bold" : "normal"}}>{label}</span>
      </div>
    ))}
  </div>;
}

function CompletionCode({requestId, requestType}) {
  const [code, setCode] = useState("");
  const [expires, setExpires] = useState(0);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [now, setNow] = useState(Date.now());
  const remaining = Math.max(0, Math.ceil((expires-now)/1000));
  useEffect(() => {
    if (!code) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [code]);
  async function generateCode() {
    if (busy || (code && remaining > 0)) return;
    setBusy(true); setNotice("");
    try {
      const {data, error} = await supabase.rpc("request_completion_otp", {p_request_id:requestId,p_request_type:requestType});
      if (error) throw error;
      if (!/^\d{6}$/.test(String(data))) throw new Error("Unexpected response. Please contact support.");
      const issued = Date.now();
      setNow(issued); setExpires(issued + 15*60*1000); setCode(String(data));
    } catch (e) { setNotice(e.message || "Unable to generate code."); }
    finally { setBusy(false); }
  }
  return <div style={{...cardStyle,background:"#fff8e5",color:"#222"}}>
    <h4>Confirm completion</h4>
    <p>Only generate and share this code with your assigned provider after the work is finished or your part has been received and checked.</p>
    {code && remaining > 0 ? <>
      <p style={{fontSize:30,fontWeight:700,letterSpacing:6,margin:"12px 0"}}>{code}</p>
      <p>Expires in approximately {Math.floor(remaining/60)}:{String(remaining%60).padStart(2,"0")}.</p>
      <small>Keep this screen open until the provider confirms. The code is not sent by SMS or email.</small>
    </> : <button type="button" className="btn btn-primary" disabled={busy} onClick={generateCode}>{busy ? "Generating…" : code ? "Request new code" : "Get completion code"}</button>}
    {notice && <p role="status">{notice}</p>}
  </div>;
}

function CustomerDashboard({userId,onClose}) {
  const load = React.useCallback(async () => {
    const [rescue,parts] = await Promise.all([
      supabase.from("rescue_requests").select("id,service_type,vehicle_brand,vehicle_model,vehicle_year,status,created_at").eq("user_id",userId).order("created_at",{ascending:false}),
      supabase.from("spare_parts_requests").select("id,part_name,vehicle_make,vehicle_model,vehicle_year,status,quoted_price,delivery_fee,created_at").eq("user_id",userId).order("created_at",{ascending:false})
    ]);
    return {rescue:rescue.data || [],parts:parts.data || [],rescueError:rescue.error?.message,partsError:parts.error?.message};
  }, [userId]);
  const {data,error,loading,refresh} = useDashboardData(load);
  return <div className="provider-form" style={{marginTop:20}}>
    <h3>My Requests</h3><p>Track the progress of your roadside rescue and spare parts orders.</p>
    <div style={buttonRow}><button type="button" className="btn btn-quiet" onClick={refresh}>Refresh</button><button type="button" className="btn btn-quiet" onClick={onClose}>Close</button></div>
    {loading && <p>Loading requests…</p>}{error && <p role="alert">{error}</p>}
    <h4>Roadside Rescue</h4>
    {data?.rescueError && <p role="alert">{data.rescueError}</p>}
    {data && !data.rescueError && !data.rescue.length && <p>No rescue requests yet.</p>}
    {data?.rescue.map(r => <div key={r.id} style={cardStyle}>
      <h4>{r.service_type}</h4><p>Vehicle: {[r.vehicle_brand,r.vehicle_model,r.vehicle_year].filter(Boolean).join(" ") || "Not provided"}</p>
      <p>Reference: {r.id}</p><RequestTimeline status={r.status} steps={RESCUE_STEPS}/>
      {r.status === "awaiting_otp" && <CompletionCode requestId={r.id} requestType="rescue"/>}
      <small>{new Date(r.created_at).toLocaleString()}</small>
    </div>)}
    <h4 style={{marginTop:24}}>Spare Parts Orders</h4>
    {data?.partsError && <p role="alert">{data.partsError}</p>}
    {data && !data.partsError && !data.parts.length && <p>No spare parts requests yet.</p>}
    {data?.parts.map(r => <div key={r.id} style={cardStyle}>
      <h4>{r.part_name}</h4><p>Vehicle: {[r.vehicle_make,r.vehicle_model,r.vehicle_year].filter(Boolean).join(" ")}</p>
      <p>Reference: {r.id}</p><p>Quote: {r.quoted_price == null ? "Awaiting quote" : "₦" + (Number(r.quoted_price)+Number(r.delivery_fee || 0)).toLocaleString("en-NG")}</p>
      <RequestTimeline status={r.status} steps={PART_STEPS}/>
      {r.status === "dispatched" && <CompletionCode requestId={r.id} requestType="spare_parts"/>}
      <small>{new Date(r.created_at).toLocaleString()}</small>
    </div>)}
  </div>;
}

function ProviderJob({request,type,onRefresh,onVerified}) {
  const [otp,setOtp] = useState("");
  const [busy,setBusy] = useState(false);
  const [notice,setNotice] = useState("");
  const [verified,setVerified] = useState(false);
  const rescue = type === "rescue";
  const next = rescue ? NEXT_RESCUE[request.status] : null;
  const canConfirm = rescue ? request.status === "awaiting_otp" : request.status === "dispatched";
  async function advance() {
    if (!next || busy) return;
    setBusy(true);setNotice("");
    try {
      const {error} = await supabase.rpc("update_my_rescue_status",{p_request_id:request.id,p_new_status:next});
      if (error) throw error;
      await onRefresh();
    } catch(e) {setNotice(e.message || "Unable to update status.");}
    finally {setBusy(false);}
  }
  async function confirm(e) {
    e.preventDefault();
    if (!canConfirm || busy || verified || !/^\d{6}$/.test(otp)) return;
    setBusy(true);setNotice("");
    try {
      const {data,error} = await supabase.rpc("confirm_request_completion",{p_request_id:request.id,p_request_type:type,p_otp:otp});
      if (error) throw error;
      const messages = {
        verified:"Completion verified successfully.",already_verified:"This request has already been verified.",
        incorrect_otp:"Incorrect code. Ask the customer to check the code.",
        otp_expired:"Code expired. Ask the customer to request a new one.",
        attempt_limit_reached:"Attempt limit reached. Ask the customer for a new code.",
        otp_not_found:"No active code. Ask the customer to generate one."
      };
      setNotice(messages[data] || "Verification was not confirmed. Please contact support.");
      setOtp("");
      if (data === "verified" || data === "already_verified") {setVerified(true);onVerified(messages[data]);await onRefresh();}
    } catch(e) {setNotice(e.message || "Unable to verify the code.");}
    finally {setBusy(false);}
  }
  return <div style={cardStyle}>
    <h4>{rescue ? request.service_type : request.part_name}</h4>
    <p>Reference: {request.id}</p>
    <p>Vehicle: {[rescue ? request.vehicle_brand : request.vehicle_make,request.vehicle_model,request.vehicle_year].filter(Boolean).join(" ") || "Not provided"}</p>
    <p>{rescue ? "Location" : "Delivery location"}: {rescue ? request.location : request.delivery_location}</p>
    <p>Status: <b>{statusLabel(request.status)}</b></p>
    {next && <button type="button" className="btn btn-primary" disabled={busy} onClick={advance}>{busy ? "Updating…" : NEXT_LABEL[next]}</button>}
    {canConfirm && !verified && <form onSubmit={confirm} style={{marginTop:12}}>
      <label className="field-label">Customer's 6-digit completion code
        <input value={otp} onChange={e=>setOtp(e.target.value.replace(/\D/g,"").slice(0,6))} inputMode="numeric" autoComplete="off" maxLength={6} pattern="[0-9]{6}" required placeholder="Enter code"/>
      </label>
      <button className="btn btn-primary" disabled={busy || otp.length !== 6} type="submit">{busy ? "Verifying…" : "Verify and complete"}</button>
    </form>}
    {notice && <p role="status">{notice}</p>}
  </div>;
}

function ProviderDashboard({onClose}) {
  const [completionNotice,setCompletionNotice]=useState("");
  const load = React.useCallback(async () => {
    const [r,p] = await Promise.all([supabase.rpc("get_my_rescue_requests"),supabase.rpc("get_my_assigned_part_orders")]);
    return {rescue:Array.isArray(r.data) ? r.data : [],parts:Array.isArray(p.data) ? p.data : [],rescueError:r.error?.message,partsError:p.error?.message};
  }, []);
  const {data,error,loading,refresh}=useDashboardData(load);
  return <div className="provider-form" style={{marginTop:20}}>
    <h3>Provider Dashboard</h3><p>View your assigned jobs and verify completed work with the customer's code.</p>
    <div style={buttonRow}><button type="button" className="btn btn-quiet" onClick={refresh}>Refresh</button><button type="button" className="btn btn-quiet" onClick={onClose}>Close</button></div>
    {completionNotice && <p role="status" style={{color:"#15803d",fontWeight:700}}>{completionNotice}</p>}
    {loading && <p>Loading assigned jobs…</p>}{error && <p role="alert">{error}</p>}
    <h4>Roadside Rescue</h4>{data?.rescueError && <p role="alert">{data.rescueError}</p>}
    {data && !data.rescueError && !data.rescue.length && <p>No active rescue assignments.</p>}
    {data?.rescue.map(r=><ProviderJob key={r.id} request={r} type="rescue" onRefresh={refresh} onVerified={setCompletionNotice}/>)}
    <h4 style={{marginTop:24}}>Spare Parts Deliveries</h4>{data?.partsError && <p role="alert">{data.partsError}</p>}
    {data && !data.partsError && !data.parts.length && <p>No active parts deliveries.</p>}
    {data?.parts.map(r=><ProviderJob key={r.id} request={r} type="spare_parts" onRefresh={refresh} onVerified={setCompletionNotice}/>)}
  </div>;
}

function AdminControls({request,type,providers,onRefresh}) {
  const [chosen,setChosen] = useState("");
  const [busy,setBusy] = useState(false);
  const [notice,setNotice] = useState("");
  const rescue = type === "rescue";
  const table = rescue ? "rescue_requests" : "spare_parts_requests";
  const terminal = rescue ? ["completed","cancelled"].includes(request.status) : ["delivered","cancelled"].includes(request.status);
  const assignable = !request.provider_id && (rescue ? request.status === "pending" : ["pending","sourcing","quoted","approved","paid"].includes(request.status));
  const eligible = providers.filter(p=>p.is_verified && p.is_available && p.user_id && p.user_id !== request.user_id && (rescue ? !partSeller(p) : partSeller(p)));
  const assigned = providers.find(p=>p.id === request.provider_id);
  const canCancel = !terminal && (rescue || (["pending","sourcing","quoted","approved"].includes(request.status) && !request.payment_reference && !request.paid_at && !Number(request.amount_paid || 0)));
  const canDispatch = !rescue && request.status === "paid" && request.provider_id && assigned?.is_verified && hasFullPayment(request);
  async function change(action,payload,question) {
    if (busy || (question && !window.confirm(question))) return;
    setBusy(true);setNotice("");
    try {
      let query = action === "delete" ? supabase.from(table).delete() : supabase.from(table).update(payload);
      query=query.eq("id",request.id).eq("status",request.status);
      if (action === "assign") query=query.is("provider_id",null);
      if (!rescue && (action === "cancel" || action === "delete")) query=query.is("paid_at",null).is("payment_reference",null).or("amount_paid.is.null,amount_paid.eq.0");
      const {data,error}=await query.select("id").single();
      if (error || !data) throw error || new Error("Request changed. Refresh and try again.");
      setNotice("Request updated."); setChosen(""); await onRefresh();
    } catch(e) {setNotice(e.message || "Unable to update request.");}
    finally {setBusy(false);}
  }
  return <div>
    <p>Assigned provider: {assigned?.business_name || (request.provider_id ? request.provider_id : "Not yet assigned")}</p>
    {assignable && <div>
      <label className="field-label">Assign a verified available provider
        <select value={chosen} onChange={e=>setChosen(e.target.value)}>
          <option value="">Select provider</option>{eligible.map(p=><option key={p.id} value={p.id}>{p.business_name} — {p.provider_type}</option>)}
        </select>
      </label>
      {!eligible.length && <small>No eligible linked provider accounts available for this service.</small>}
      <button type="button" className="btn btn-primary" disabled={busy || !eligible.some(p=>p.id===chosen)} onClick={()=>change("assign",rescue ? {provider_id:chosen,status:"assigned"} : {provider_id:chosen})}>Assign provider</button>
    </div>}
    <div style={buttonRow}>
      {rescue && NEXT_RESCUE[request.status] && <button type="button" className="btn btn-quiet" disabled={busy} onClick={()=>change("advance",{status:NEXT_RESCUE[request.status]},"Update this request to "+statusLabel(NEXT_RESCUE[request.status])+"?")}>{NEXT_LABEL[NEXT_RESCUE[request.status]]}</button>}
      {canDispatch && <button type="button" className="btn btn-primary" disabled={busy} onClick={()=>change("dispatch",{status:"dispatched"},"Confirm this paid order has been dispatched?")}>Mark dispatched</button>}
      {canCancel && <button type="button" className="btn btn-quiet" disabled={busy} onClick={()=>change("cancel",{status:"cancelled"},"Cancel this request?")}>Cancel request</button>}
      {terminal && <button type="button" className="btn btn-quiet" disabled={busy} onClick={()=>change("archive",{archived_at:new Date().toISOString()},"Archive this request?")}>Archive request</button>}
      {terminal && (rescue || (request.status==="cancelled" && !request.paid_at && !request.payment_reference && !Number(request.amount_paid || 0))) && <button type="button" style={{background:"#b91c1c",color:"white",padding:"10px 15px",border:"none",borderRadius:8}} disabled={busy} onClick={()=>change("delete",null,"Permanently delete this request? This cannot be undone.")}>Delete request</button>}
    </div>
    {notice && <p role="status">{notice}</p>}
  </div>;
}

function AdminDashboard({onClose}) {
  const load=React.useCallback(async()=>{
    const [r,p,v]=await Promise.all([
      supabase.from("rescue_requests").select("*").is("archived_at",null).order("created_at",{ascending:false}),
      supabase.from("spare_parts_requests").select("*").is("archived_at",null).order("created_at",{ascending:false}),
      supabase.from("providers").select("id,business_name,provider_type,user_id,is_verified,is_available")
    ]);
    return {rescue:r.data || [],parts:p.data || [],providers:v.data || [],rescueError:r.error?.message,partsError:p.error?.message,providersError:v.error?.message};
  },[]);
  const {data,error,loading,refresh}=useDashboardData(load);
  async function viewPhoto(path) {
    const {data,error}=await supabase.storage.from("spare-parts-photos").createSignedUrl(path,60);
    if (error || !data?.signedUrl) {alert("Unable to open photo");return;}
    window.open(data.signedUrl,"_blank","noopener,noreferrer");
  }
  return <div className="provider-form" style={{marginTop:20}}>
    <h3>AutoRelief Admin Dashboard</h3><p>Assign providers, track progress and manage requests. Completion requires customer confirmation.</p>
    <div style={buttonRow}><button type="button" className="btn btn-quiet" onClick={refresh}>Refresh</button><button type="button" className="btn btn-quiet" onClick={onClose}>Close Dashboard</button></div>
    {loading && <p>Loading dashboard…</p>}{error && <p role="alert">{error}</p>}{data?.providersError && <p role="alert">Provider list: {data.providersError}</p>}
    <h4>Total Rescue Requests: {data?.rescue.length ?? 0}</h4>{data?.rescueError && <p role="alert">{data.rescueError}</p>}
    {data?.rescue.map(r=><div key={r.id} style={cardStyle}>
      <h4>{r.service_type}</h4><p>Reference: {r.id}</p><p>Vehicle: {[r.vehicle_brand,r.vehicle_model,r.vehicle_year].filter(Boolean).join(" ")}</p>
      <p>Location: {r.location}</p><p>Phone: {r.customer_phone}</p><p>Status: {statusLabel(r.status)}</p>
      <AdminControls request={r} type="rescue" providers={data.providers} onRefresh={refresh}/>
      <small>{new Date(r.created_at).toLocaleString()}</small>
    </div>)}
    <h4 style={{marginTop:24}}>Total Spare Parts Requests: {data?.parts.length ?? 0}</h4>{data?.partsError && <p role="alert">{data.partsError}</p>}
    {data?.parts.map(r=><div key={r.id} style={cardStyle}>
      <h4>{r.part_name}</h4><p>Reference: {r.id}</p><p>Vehicle: {[r.vehicle_make,r.vehicle_model,r.vehicle_year].filter(Boolean).join(" ")}</p>
      <p>Description: {r.description || "Not provided"}</p><p>Phone: {r.phone_number}</p><p>Delivery location: {r.delivery_location}</p>
      <p>Quoted price: {r.quoted_price == null ? "Not yet quoted" : "₦"+r.quoted_price}</p><p>Status: {statusLabel(r.status)}</p>
      {r.photo_path && <button type="button" className="btn btn-quiet" onClick={()=>viewPhoto(r.photo_path)}>View uploaded photo</button>}
      <AdminControls request={r} type="spare_parts" providers={data.providers} onRefresh={refresh}/>
      <small>{new Date(r.created_at).toLocaleString()}</small>
    </div>)}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, setLocation] = useState(null);
  const [locationLabel, setLocationLabel] = useState("Location not captured yet");
  const [locating, setLocating] = useState(false);
  const [sosState, setSosState] = useState("idle");
  const [countdown, setCountdown] = useState(5);
  const [issue, setIssue] = useState("Breakdown");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [otherBrand, setOtherBrand] = useState("");
  const [otherModel, setOtherModel] = useState("");
  const [otherYear, setOtherYear] = useState("");
  const [description, setDescription] = useState("");
  const [session, setSession] = useState(null);
  const [roles, setRoles] = useState({userId:null,admin:false,provider:false});
  const [dashboard, setDashboard] = useState("");
  const authIdentity = useRef(null);
  const accountId = session?.user?.id || null;
  const isAdmin = roles.userId === accountId && roles.admin;
  const isProvider = roles.userId === accountId && roles.provider;
  useEffect(() => {
    if (!supabase || !accountId || session?.user?.is_anonymous) return;
    let active = true;
    Promise.all([supabase.rpc("is_admin"),supabase.rpc("get_my_provider_id")]).then(([a,p])=>{
      if (active) setRoles({userId:accountId,admin:!a.error && a.data === true,provider:!p.error && Boolean(p.data)});
    }).catch(()=>{if(active)setRoles({userId:accountId,admin:false,provider:false});});
    return ()=>{active=false;};
  },[accountId,session?.user?.is_anonymous]);
  const [accountMode, setAccountMode] = useState("");
  const [email, setEmail] = useState("");
const [fullName, setFullName] = useState("");
const [customerPhone, setCustomerPhone] = useState("");
const [password, setPassword] = useState("");
  const [accountNotice, setAccountNotice] = useState("");
  const [accountBusy, setAccountBusy] = useState(false);
  const [showPartsForm, setShowPartsForm] = useState(false);
const [partBrand, setPartBrand] = useState("");
const [partModel, setPartModel] = useState("");
const [partYear, setPartYear] = useState("");
const [partName, setPartName] = useState("");
const [partDescription, setPartDescription] = useState("");
const [partLocation, setPartLocation] = useState("");
const [partPhone, setPartPhone] = useState("");
const [partPhoto, setPartPhoto] = useState(null);
const [partBusy, setPartBusy] = useState(false);
const [partNotice, setPartNotice] = useState("");
  const actualBrand = brand === "Other" ? otherBrand.trim() : brand;
  const actualModel = model === "Other" || brand === "Other" ? otherModel.trim() : model;
  const actualYear = year === "Other" ? otherYear : year;
  const vehicle = [actualBrand, actualModel, actualYear].filter(Boolean).join(" ");
  useEffect(() => {
    if (!supabase) return;
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,next)=>{
      const identity = next?.user?.id || null;
      if (authIdentity.current !== identity) {
        authIdentity.current = identity;
        setDashboard("");
        setRoles({userId:null,admin:false,provider:false});
      }
      setSession(next);
    });
    return ()=>subscription.unsubscribe();
  },[]);
  async function accountAction(e) {
  e.preventDefault();

  if (!supabase) {
    setAccountNotice("Account service unavailable.");
    return;
  }

  if (accountMode === "register" &&
      (!fullName.trim() || !customerPhone.trim())) {
    setAccountNotice("Please enter your full name and phone number.");
    return;
  }

  setAccountBusy(true);
  setAccountNotice("");

  try {
    let result;

    const metadata = {
      full_name: fullName.trim(),
      phone: customerPhone.trim()
    };

    if (accountMode === "register" && session?.user?.is_anonymous) {
      result = await supabase.auth.updateUser(
        {
          email: email.trim(),
          password,
          data: metadata
        },
        {
          emailRedirectTo: window.location.origin
        }
      );
    } else if (accountMode === "register") {
      result = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: metadata,
          emailRedirectTo: window.location.origin
        }
      });
    } else {
      result = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password
      });
    }

    if (result.error) throw result.error;

    setPassword("");
    setFullName("");
    setCustomerPhone("");

    setAccountNotice(
      accountMode === "register"
        ? "Registration submitted. Check your email to confirm your account."
        : "Signed in successfully."
    );

    setAccountMode("");

  } catch (error) {
    setAccountNotice(error.message);
  } finally {
    setAccountBusy(false);
  }
}
  const [phone, setPhone] = useState("");
  const [notice, setNotice] = useState("");
  const [requestId, setRequestId] = useState("");
  const [mapReady, setMapReady] = useState(false);
  const [providerFilter, setProviderFilter] = useState("All");

const services = [
  {
    icon: Truck,
    title: "Roadside Rescue & Vehicle Assistance",
    desc: "Find mechanics, vulcanizers, auto electricians, towing operators and other vehicle assistance specialists.",
    tag: "Vehicle assistance",
    href: "#rescue",
    type: "All"
  },
  {
    icon: PackageSearch,
    title: "Find Spare Parts",
    desc: "Find trusted spare parts suppliers, request quotations and arrange delivery.",
    tag: "Trusted suppliers",
   href: "#parts",
    type: "Spare Parts"
  }
];

  const captureLocation = () => {
    setNotice("");
    if (!navigator.geolocation) {
      setNotice("This browser does not support GPS location. You can still enter your location when requesting help.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const point = { lat: coords.latitude, lng: coords.longitude };
        setLocation(point);
        setLocationLabel(`${point.lat.toFixed(5)}, ${point.lng.toFixed(5)}`);
        setLocating(false);
        setNotice("Your location is ready to attach to a request.");
      },
      () => {
        setLocating(false);
        setNotice("We couldn't access your location. Check your browser permission or use SMS with your location.");
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 }
    );
  };

 useEffect(() => {
  if (!location || !document.getElementById("map")) return;

  const map = L.map("map", {
    zoomControl: false,
    scrollWheelZoom: false
  }).setView([location.lat, location.lng], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  L.control.zoom({
    position: "bottomright"
  }).addTo(map);

  L.marker([location.lat, location.lng])
    .addTo(map)
    .bindPopup("Your shared location")
    .openPopup();

  let active = true;

  async function loadProviders() {
    if (!supabase || !session?.user?.id) return;

    const { data, error } = await supabase
      .rpc("get_map_providers");

    if (!active) return;

    if (error) {
      console.error("Provider map error:", error);
      return;
    }

   (data || []).filter((provider) =>
  providerFilter === "All"
    ? [
  "Mechanic",
  "Towing",
  "Vulcanizer",
  "Tyre specialist",
  "Auto electrician",
  "Battery specialist",
  "Fuel delivery",
  "Panel beater"
].includes(provider.provider_type)
    : provider.provider_type === providerFilter
).forEach((provider) => {
      const lat = Number(provider.latitude);
      const lng = Number(provider.longitude);

      if (
        provider.latitude == null ||
        provider.longitude == null ||
        !Number.isFinite(lat) ||
        !Number.isFinite(lng) ||
        Math.abs(lat) > 90 ||
        Math.abs(lng) > 180
      ) return;

      const popup = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = provider.business_name || "Service provider";

      const type = document.createElement("p");
      type.textContent = provider.provider_type || "AutoRelief provider";

      popup.append(name, type);

    const category = String(
  provider.provider_type || ""
).toLowerCase();

let markerColor = "#64748b";

if (category.includes("tow")) {
  markerColor = "#dc2626";
} else if (
  category.includes("vulcan") ||
  category.includes("tyre") ||
  category.includes("tire")
) {
  markerColor = "#9333ea";
} else if (
  category.includes("part")
) {
  markerColor = "#d4af37";
} else if (
  category.includes("electric")
) {
  markerColor = "#ea580c";
} else if (
  category.includes("mechanic")
) {
  markerColor = "#16a34a";
}

L.circleMarker([lat, lng], {
  radius: 9,
  color: markerColor,
  fillColor: markerColor,
  fillOpacity: 0.9
})
  .addTo(map)
  .bindPopup(popup);
   
    });
  }

  loadProviders();
  setMapReady(true);

  return () => {
    active = false;
    map.remove();
  };
}, [location, session?.user?.id, providerFilter]);

  useEffect(() => {
    if (sosState !== "counting") return;
    if (countdown <= 0) {
      dispatchRequest();
      return;
    }
    const timer = setTimeout(() => setCountdown(v => v - 1), 1000);
    return () => clearTimeout(timer);
  }, [sosState, countdown]);

  const startSOS = () => {
    if (!location) {
      setNotice("Capture your GPS location first so responders know where to find you.");
      captureLocation();
      return;
    }
    if (!phone.trim() || (issue === "Other" && !description.trim()) || (brand === "Other" && !actualBrand) || ((model === "Other" || brand === "Other") && !actualModel) || (year === "Other" && (!/^\d{4}$/.test(actualYear) || Number(actualYear)<1886 || Number(actualYear)>new Date().getFullYear()+1))) {
      setNotice("Enter your phone number and complete any selected Other fields with valid details."); return;
    }
    setCountdown(5);
    setSosState("counting");
    setNotice("SOS will be sent in 5 seconds. Cancel if this was accidental.");
  };
  const cancelSOS = () => {
    setSosState("idle");
    setCountdown(5);
    setNotice("SOS cancelled. No request was sent.");
  };

  async function dispatchRequest() {
    setSosState("sending");
    const payload = {
      service_type: issue, issue_description: issue === "Other" ? description.trim() : null,
      vehicle_brand: actualBrand || null, vehicle_model: actualModel || null,
      vehicle_year: actualYear ? Number(actualYear) : null,
      customer_phone: phone.trim(), latitude: location?.lat, longitude: location?.lng,
      location: locationLabel
    };
    try {
      if (supabase) {
        const {data: current, error: sessionError} = await supabase.auth.getSession();
        if (sessionError) throw sessionError;
        let active = current.session;
        if (!active) {
          const {data, error} = await supabase.auth.signInAnonymously();
          if (error) throw error;
          active = data.session;
        }
        if (!active) throw new Error("No active session");
        const {data, error} = await supabase.functions.invoke("create-rescue-request", {body: payload, headers:{Authorization: `Bearer ${active.access_token}`}});
        if (error) throw error;
        if (!data?.success || !data?.request?.id) throw new Error("Request not confirmed");
        setRequestId(data.request.id);
        setSosState("sent");
        setNotice("Your request has been submitted. A dispatcher will need to confirm a responder.");
      } else {
        const localId = `AR-${Date.now().toString().slice(-6)}`;
        setRequestId(localId);
        setSosState("sent");
        setNotice("Demo request created on this device only. Connect Supabase before accepting real emergencies.");
      }
    } catch (e) {
      console.error("Rescue request failed", e);
      setSosState("idle");
      setNotice("We couldn't submit the request online. Use the SMS fallback below or call your local emergency contact.");
    }
  }

  const sendSMSFallback = () => {
    const coords = location ? `${location.lat}, ${location.lng}` : "GPS unavailable";
    const body = `AUTORELIEF SOS. I need roadside assistance. Issue: ${issue === "Other" ? description : issue}. Vehicle: ${vehicle || "Not provided"}. Location: ${coords}. Phone: ${phone || "Not provided"}.`;
    window.location.href = `sms:${smsNumber}?body=${encodeURIComponent(body)}`;
  };

  const startVoiceSOS = () => {
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) { setNotice("Voice activation is not supported in this browser. Use the SOS button instead."); return; }
    const recognition = new Speech();
    recognition.lang = "en-NG";
    recognition.continuous = false;
    recognition.onresult = e => {
      const spoken = e.results?.[0]?.[0]?.transcript?.toLowerCase() || "";
      if (spoken.includes("help") || spoken.includes("emergency")) startSOS();
      else setNotice(`Heard: “${spoken}”. Say “Help” or use the SOS button.`);
    };
    recognition.onerror = () => setNotice("Voice recognition stopped. Please use the SOS button.");
    recognition.start();
    setNotice("Listening briefly for “Help”. Voice activation is experimental; it does not dispatch until the countdown completes.");
  };

  const submitProvider = async (e) => {
    e.preventDefault();
    setNotice("Provider registration is a prototype form. Connect Supabase and add identity verification before accepting applications.");
  };
const submitPartRequest = async (e) => {
  e.preventDefault();
  if (partBusy) return;

  setPartBusy(true);
  setPartNotice("");

  try {
    let { data: { session: currentSession } } =
      await supabase.auth.getSession();

    if (!currentSession) {
      const { data, error } =
        await supabase.auth.signInAnonymously();

      if (error) throw error;
      currentSession = data.session;
    }

    const userId = currentSession.user.id;
    let photoPath = null;

    if (partPhoto) {
      if (partPhoto.size > 5 * 1024 * 1024) {
        throw new Error("Photo must be below 5 MB.");
      }

      if (!partPhoto.type.startsWith("image/")) {
        throw new Error("Please select an image.");
      }

      photoPath = `${userId}/${crypto.randomUUID()}`;

      const { error: uploadError } = await supabase.storage
        .from("spare-parts-photos")
        .upload(photoPath, partPhoto);

      if (uploadError) throw uploadError;
    }

    const { error } = await supabase
      .from("spare_parts_requests")
      .insert({
        user_id: userId,
        vehicle_make: partBrand,
        vehicle_model: partModel,
        vehicle_year: partYear,
        part_name: partName,
        description: partDescription,
        delivery_location: partLocation,
        phone_number: partPhone,
        photo_path: photoPath
      });

    if (error) throw error;

    setPartNotice(
      "Request submitted successfully! AutoRelief will contact you with an update."
    );

    setPartBrand("");
    setPartModel("");
    setPartYear("");
    setPartName("");
    setPartDescription("");
    setPartLocation("");
    setPartPhone("");
    setPartPhoto(null);

  } catch (error) {
    setPartNotice(error.message || "Unable to submit request.");
  } finally {
    setPartBusy(false);
  }
};
  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Zap size={21} fill="currentColor"/></span><span>Auto<span>Relief</span><small>ROAD SUPPORT, REIMAGINED</small></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#services" onClick={() => setMenuOpen(false)}>Our services</a>
          <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#providers" onClick={() => setMenuOpen(false)}>For providers</a>
          <a href="#safety" onClick={() => setMenuOpen(false)}>Safety</a>
        </nav>
        <div className="nav-actions"><a className="nav-call" href="tel:+2348000000000"><Phone size={15}/> Get support</a><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
      </header>

      <main>
        <section className="section" id="account" style={{paddingTop:16,paddingBottom:16,background:"#111111",color:"#f5f1e8",borderBottom:"1px solid #d4af3730"}}>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center"}}>
          {session && !session.user.is_anonymous ? <>
            <span>Signed in: {session.user.email}</span>
            <button type="button" className="btn btn-quiet" onClick={async()=>{const {error}=await supabase.auth.signOut();setAccountNotice(error?error.message:"Signed out.");}}>Log out</button>
          </> : <>
            <button type="button" className="btn btn-primary" onClick={()=>setAccountMode("register")}>Create account</button>
            <button type="button" className="btn btn-quiet" onClick={()=>setAccountMode("login")}>Log in</button>
            <a className="btn btn-quiet" href="#rescue" onClick={()=>setAccountMode("")}>Continue as guest</a>
          </>}
          {session && <button type="button" className="btn btn-primary" onClick={()=>{setDashboard("customer");setAccountMode("");}}>My Requests</button>}
          {session && isAdmin && <button type="button" className="btn btn-primary" onClick={()=>{setDashboard("admin");setAccountMode("");}}>Admin Dashboard</button>}
          {session && isProvider && <button type="button" className="btn btn-primary" onClick={()=>{setDashboard("provider");setAccountMode("");}}>Provider Dashboard</button>}
          </div>
          {session && dashboard === "customer" && <CustomerDashboard key={accountId+":customer"} userId={accountId} onClose={()=>setDashboard("")}/>}
          {session && isAdmin && dashboard === "admin" && <AdminDashboard key={accountId+":admin"} onClose={()=>setDashboard("")}/>}
          {session && isProvider && dashboard === "provider" && <ProviderDashboard key={accountId+":provider"} onClose={()=>setDashboard("")}/>}
 {accountMode && (
          <form
    className="provider-form"
    style={{maxWidth:480, marginTop:16}}
    onSubmit={accountAction}
  >
    <h3>
      {accountMode === "register"
        ? "Create customer account"
        : "Log in"}
    </h3>

    {accountMode === "register" && (
      <>
        <label className="field-label">
          Full name
          <input
            type="text"
            required
            placeholder="Enter your full name"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
          />
        </label>

        <label className="field-label">
          Phone number
          <input
            type="tel"
            required
            placeholder="+234..."
            value={customerPhone}
            onChange={e => setCustomerPhone(e.target.value)}
          />
        </label>
      </>
    )}

    <label className="field-label">
      Email address
      <input
        type="email"
        required
        placeholder="Enter your email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
    </label>

    <label className="field-label">
      Password
      <input
        type="password"
        minLength={8}
        required
        placeholder="Minimum 8 characters"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
    </label>

    <button
      className="btn btn-primary"
      type="submit"
      disabled={accountBusy}
    >
      {accountBusy
        ? "Please wait..."
        : accountMode === "register"
        ? "Create account"
        : "Log in"}
    </button>

    <button
      type="button"
      className="btn btn-quiet"
      onClick={() => setAccountMode("")}
    >
      Cancel
    </button>
  </form>
)}
          {accountNotice && <p role="status">{accountNotice}</p>}
        </section>
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse-dot"></span> LAGOS PILOT • BUILT FOR THE UNEXPECTED</div>
            <h1>When the road<br/>lets you down,<br/><em>we show up.</em></h1>
            <p className="hero-lede">Reliable roadside help, trusted mechanics and hard-to-find car parts — all in one place.</p>
            <div className="hero-buttons"><a className="btn btn-primary" href="#rescue">Get roadside help <ArrowRight size={17}/></a><a className="btn btn-quiet" href="#services">Explore services <ChevronRight size={17}/></a></div>
            <div className="hero-trust"><span><ShieldCheck size={17}/> Provider verification planned</span><span><MapPin size={17}/> Starting in Lagos</span></div>
          </div>
          <div className="hero-art">
            <div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
            <div className="hero-car"><div className="car-glow"></div><CarFront size={190} strokeWidth={1.05}/></div>
            <div className="float-card card-top"><span className="float-icon"><MapPin size={17}/></span><span><b>Location first</b><small>Share your GPS in one tap</small></span></div>
            <div className="float-card card-bottom"><span className="float-icon orange"><Wrench size={17}/></span><span><b>Help is on the way</b><small>Human-led dispatch</small></span><span className="live-dot"></span></div>
            <div className="hero-stamp">YOUR<br/>ROAD<br/>PARTNER</div>
          </div>
        </section>

        <section className="quick-strip">
          <div><span className="strip-icon"><Clock3/></span><span><b>Simple when it matters</b><small>Low-friction help request</small></span></div>
          <div><span className="strip-icon"><LocateFixed/></span><span><b>Location-aware</b><small>GPS-enabled requests</small></span></div>
          <div><span className="strip-icon"><ShieldCheck/></span><span><b>Safety-led</b><small>Human dispatcher oversight</small></span></div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-head"><div><div className="eyebrow dark-eyebrow">ONE PLATFORM. MORE PEACE OF MIND.</div><h2>Whatever the car needs,<br/><em>start here.</em></h2></div><p>From a sudden breakdown to a part you have searched everywhere for, AutoRelief helps you take the next step.</p></div>
          <div className="service-grid">{services.map((s, i) => <a className="service-card" href={s.href} onClick={() => setProviderFilter(s.type)} key={s.title}><div className="service-top"><span className="service-icon"><s.icon size={23}/></span><span className="service-number">0{i+1}</span></div><div className="service-tag">{s.tag}</div><h3>{s.title}</h3><p>{s.desc}</p><span className="service-link">Explore service <ArrowRight size={16}/></span></a>)}</div>
        </section>

        <section className="rescue-section" id="rescue">
          <div className="rescue-copy"><div className="eyebrow light-eyebrow">NEED HELP RIGHT NOW?</div><h2>One tap to start.<br/><em>Help without the hassle.</em></h2><p>Share your location, tell us what happened and send a request. A real dispatcher should review and coordinate the response.</p><ul className="rescue-points"><li><CheckCircle2/> GPS location attached to your request</li><li><CheckCircle2/> Five-second cancellation window</li><li><CheckCircle2/> SMS fallback if mobile data fails</li></ul><div className="rescue-note"><AlertTriangle size={16}/> This prototype is not connected to a live dispatch centre. Do not rely on it for emergencies.</div></div>
          <div className="sos-panel">
            <div className="panel-heading"><div><span className="panel-kicker">ROADSIDE ASSISTANCE</span><h3>Request emergency help</h3></div><span className="secure-pill"><ShieldCheck size={14}/> Secure flow</span></div>
            <div className="location-box"><div className="location-icon"><MapPin/></div><div className="location-text"><b>Your current location</b><small>{locationLabel}</small></div><button className="locate-btn" onClick={captureLocation} disabled={locating}>{locating ? "Locating…" : "Capture GPS"}</button></div>
            {location && <div id="map" className="map-box" aria-label="Map showing your current location"></div>}
            <label className="field-label" htmlFor="issue">What happened?</label><select id="issue" value={issue} onChange={e=>setIssue(e.target.value)}><option>Breakdown</option><option>Flat tyre</option><option>Battery / won't start</option><option>Overheating</option><option>Accident / recovery</option><option>Need towing</option><option>Other</option></select>
            {issue === "Other" && <input aria-label="Describe issue" placeholder="Describe what happened" value={description} onChange={e=>setDescription(e.target.value)}/>}
            <label className="field-label" htmlFor="brand">Vehicle brand (optional)</label>
            <select id="brand" value={brand} onChange={e=>{setBrand(e.target.value);setModel("");setOtherBrand("");setOtherModel("");}}><option value="">Select brand</option>{Object.keys(models).sort().map(v=><option key={v}>{v}</option>)}<option>Other</option></select>
            {brand === "Other" && <input aria-label="Other brand" placeholder="Enter vehicle brand" value={otherBrand} onChange={e=>setOtherBrand(e.target.value)}/>}
            {brand && brand !== "Other" && <><label className="field-label" htmlFor="model">Vehicle model</label><select id="model" value={model} onChange={e=>setModel(e.target.value)}><option value="">Select model</option>{(models[brand]||[]).map(v=><option key={v}>{v}</option>)}<option>Other</option></select></>}
            {(model === "Other" || brand === "Other") && <input aria-label="Other model" placeholder="Enter vehicle model" value={otherModel} onChange={e=>setOtherModel(e.target.value)}/>}
            <label className="field-label" htmlFor="year">Vehicle year (optional)</label><select id="year" value={year} onChange={e=>setYear(e.target.value)}><option value="">Select year / Not sure</option>{Array.from({length:new Date().getFullYear()+2-1980},(_,i)=>new Date().getFullYear()+1-i).map(v=><option key={v}>{v}</option>)}<option>Other</option></select>
            {year === "Other" && <input aria-label="Other year" type="number" placeholder="Enter vehicle year" value={otherYear} onChange={e=>setOtherYear(e.target.value)}/>}
            <label className="field-label" htmlFor="phone">Phone number</label><input id="phone" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+234…" inputMode="tel"/>
            {notice && <div className="notice" role="status">{notice}</div>}
            {sosState === "counting" ? <div className="countdown-wrap"><div className="countdown-number">{countdown}</div><div><b>Sending your SOS shortly</b><small>Cancel now if this was accidental.</small></div><button className="cancel-btn" onClick={cancelSOS}>Cancel</button></div> :
             sosState === "sent" ? <div className="sent-state"><CheckCircle2 size={22}/><span><b>Request recorded</b><small>Reference: {requestId} · Demo / pending dispatcher integration</small></span></div> :
             <button className="sos-button" onClick={startSOS} disabled={sosState==="sending"}><span className="sos-pulse"></span><span>{sosState==="sending" ? "Sending request…" : "HOLD ON — REQUEST HELP"}</span><ArrowRight size={18}/></button>}
            <div className="panel-bottom"><button onClick={sendSMSFallback}><MessageIcon/> Use SMS fallback</button><button onClick={startVoiceSOS}><Mic size={15}/> Try voice “Help”</button></div>
            <p className="tiny-disclaimer">GPS is shared only when you request help. Exact location retention must be configured on the live backend.</p>
          </div>
        </section>

        <section className="section how-section" id="how"><div className="section-head"><div><div className="eyebrow dark-eyebrow">NO LONG FORMS. NO GUESSWORK.</div><h2>Help, in <em>three steps.</em></h2></div><p>Designed for stressful roadside moments, with clear actions and as little typing as possible.</p></div>
          <div className="steps"><div className="step"><span>01</span><div className="step-icon"><LocateFixed/></div><h3>Share your location</h3><p>Tap once to capture your GPS coordinates. You can also use the SMS fallback.</p></div><div className="step"><span>02</span><div className="step-icon"><AlertTriangle/></div><h3>Tell us what happened</h3><p>Choose the issue, add your vehicle details if you can, then send your request.</p></div><div className="step"><span>03</span><div className="step-icon"><Truck/></div><h3>Dispatcher coordinates help</h3><p>A human dispatcher reviews the request and assigns an available, suitable provider.</p></div></div>
        </section>

        <section className="provider-section" id="providers"><div className="provider-copy"><div className="eyebrow light-eyebrow">FOR THE PEOPLE WHO KEEP LAGOS MOVING</div><h2>Are you a mechanic,<br/>tow operator or parts<br/><em>specialist?</em></h2><p>Join the AutoRelief provider network. Register your craft, service area and availability so drivers can find the right help.</p><a className="btn btn-light" href="#provider-form">Become a provider <ArrowRight size={17}/></a></div>
          <form className="provider-form" id="provider-form" onSubmit={submitProvider}><div className="form-title"><span className="service-icon"><UserRound/></span><div><h3>Provider interest form</h3><small>Start your registration</small></div></div><label className="field-label">Your name<input required placeholder="Full name"/></label><label className="field-label">Phone number<input required inputMode="tel" placeholder="+234…"/></label><label className="field-label">Your craft<select><option>Mechanic</option><option>Auto electrician</option><option>Tyre specialist</option><option>Towing / recovery</option><option>Spare parts dealer</option><option>Panel beater</option><option>Other</option></select></label><label className="field-label">Area you serve<input placeholder="e.g. Gbagada, Lagos"/></label><button className="btn btn-primary full-btn" type="submit">Submit interest <ArrowRight size={17}/></button><small className="form-foot">Identity and credential checks must be completed before activation.</small></form>
        </section>

        <section className="section parts-section" id="parts"><div className="parts-card"><div><div className="eyebrow dark-eyebrow">THE PART YOU CAN'T FIND?</div><h2>Let’s track it <em>down.</em></h2><p>Tell us the vehicle, part name and location. AutoRelief is designed to help source hard-to-find spare parts from trusted sellers.</p><button
  type="button"
  className="btn btn-primary"
  onClick={() => setShowPartsForm(!showPartsForm)}
>
  {showPartsForm ? "Close form" : "Request a part"}
  <ArrowRight size={17}/>
</button></div><div className="parts-visual"><div className="parts-ring"></div><PackageSearch size={105} strokeWidth={1}/><span className="parts-chip">PART FINDER</span></div></div></section>
       {showPartsForm && (
  <section className="section">
    <form
      className="provider-form"
    onSubmit={submitPartRequest}
    >
      <h2>Request a Spare Part</h2>
      <p>Tell us what you need. We'll track it down.</p>

      <label>Vehicle Make</label>
      <input
        value={partBrand}
        onChange={(e) => setPartBrand(e.target.value)}
        placeholder="e.g. Toyota"
        required
      />

      <label>Vehicle Model</label>
      <input
        value={partModel}
        onChange={(e) => setPartModel(e.target.value)}
        placeholder="e.g. Camry"
        required
      />

      <label>Year of Manufacture</label>
      <select
        value={partYear}
        onChange={(e) => setPartYear(e.target.value)}
        required
      >
        <option value="">Select year</option>
        {Array.from({length: 47}, (_, i) => 2026 - i).map(y => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>

      <label>Spare Part Needed</label>
      <input
        value={partName}
        onChange={(e) => setPartName(e.target.value)}
        placeholder="e.g. Front brake pads"
        required
      />

      <label>Additional Description (Optional)</label>
<textarea
  value={partDescription}
  onChange={(e) => setPartDescription(e.target.value)}
  placeholder="Tell us more about the part"
  rows={4}
  style={{
    display: "block",
    width: "100%",
    padding: "14px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    marginBottom: "18px",
    resize: "vertical",
    boxSizing: "border-box"
  }}
/>

<label style={{ display: "block" }}>
  Upload Part Photo (Optional)
</label>
<input
  type="file"
  accept="image/*"
  onChange={(e) => setPartPhoto(e.target.files[0] || null)}
/>

{partPhoto && (
  <div style={{ margin: "12px 0 20px" }}>
    <img
      src={URL.createObjectURL(partPhoto)}
      alt="Selected spare part"
      onLoad={(e) => URL.revokeObjectURL(e.currentTarget.src)}
      style={{
        display: "block",
        width: "180px",
        height: "180px",
        objectFit: "contain",
        borderRadius: "12px",
        border: "1px solid #ddd"
      }}
    />
    <p style={{ fontSize: "13px", marginTop: "8px" }}>
      Selected photo: {partPhoto.name}
    </p>
  </div>
)}

      <label>Delivery Location</label>
      <input
        value={partLocation}
        onChange={(e) => setPartLocation(e.target.value)}
        placeholder="Enter your location"
        required
      />

      <label>Phone Number</label>
      <input
        type="tel"
        value={partPhone}
        onChange={(e) => setPartPhone(e.target.value)}
        placeholder="+234"
        required
      />

     <button
  type="submit"
  className="btn btn-primary"
  disabled={partBusy}
>
  {partBusy ? "Submitting request..." : "Submit Part Request"}
</button>

{partNotice && (
  <p role="status" style={{ marginTop: 12 }}>
    {partNotice}
  </p>
)}
    </form>
  </section>
)} 

        <section className="section safety-section" id="safety"><div className="section-head"><div><div className="eyebrow dark-eyebrow">BUILT AROUND TRUST</div><h2>Safety is not<br/><em>an add-on.</em></h2></div><p>AutoRelief is being designed with privacy, accountability and responsible dispatch at its core.</p></div><div className="safety-grid"><div><ShieldCheck/><h3>Verified providers</h3><p>Mechanic identity and credentials should be reviewed before provider activation, with OCR-assisted document capture and human approval.</p></div><div><MapPin/><h3>Location privacy</h3><p>Use precise location only for an active request. The live backend should automatically expire location records after the session.</p></div><div><Zap/><h3>Abuse protection</h3><p>Rate-limit SOS requests, detect duplicate accounts and flag unusual payment patterns for review.</p></div><div><WifiOff/><h3>Low-connectivity fallback</h3><p>Keep the core page lightweight and offer a prefilled SMS containing the request and GPS coordinates when data is unavailable.</p></div></div></section>

        <section className="final-cta"><div><div className="eyebrow light-eyebrow">THE ROAD IS UNPREDICTABLE. HELP SHOULDN'T BE.</div><h2>Drive with a little<br/><em>more peace of mind.</em></h2></div><a className="btn btn-light" href="#rescue">Get started <ArrowRight size={17}/></a></section>
      </main>

      <footer><a className="brand footer-brand" href="#"><span className="brand-mark"><Zap size={20} fill="currentColor"/></span><span>Auto<span>Relief</span><small>RELIABLE HELP. WHEREVER THE ROAD TAKES YOU.</small></span></a><div className="footer-links"><a href="#services">Services</a><a href="#providers">Join as provider</a><a href="#safety">Safety & privacy</a><a href="mailto:hello@autorelief.ng">Contact</a></div><small className="copyright">© {new Date().getFullYear()} AutoRelief. Lagos, Nigeria.</small></footer>
    </div>
  );
}

function MessageIcon(){ return <Phone size={15}/>; }
export default App;
