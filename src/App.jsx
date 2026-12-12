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
  const [isAdmin, setIsAdmin] = useState(false);
  const [isProvider, setIsProvider] = useState(false);
const [providerId, setProviderId] = useState(null);
const [showProviderDashboard, setShowProviderDashboard] = useState(false);
const [showAdminDashboard, setShowAdminDashboard] = useState(false);
const [adminRequests, setAdminRequests] = useState([]);
const [adminLoading, setAdminLoading] = useState(false);
const [adminError, setAdminError] = useState("");
const [adminPartRequests, setAdminPartRequests] = useState([]);
const [adminPartLoading, setAdminPartLoading] = useState(false);
const [adminPartError, setAdminPartError] = useState("");
  useEffect(() => {
  let active = true;

  setIsAdmin(false);
   setIsProvider(false);
setProviderId(null);
setShowProviderDashboard(false); 
  setShowAdminDashboard(false);
  setAdminRequests([]);
  setAdminError("");
  setAdminLoading(false);
setAdminPartRequests([]);
setAdminPartLoading(false);
setAdminPartError("");
  if (supabase && session?.user?.id) {
    supabase.rpc("get_my_provider_id").then(({ data, error }) => {
  if (active) {
    setIsProvider(!error && Boolean(data));
    setProviderId(error ? null : data);
  }
});
    supabase.rpc("is_admin").then(({ data, error }) => {
      if (active) {
        setIsAdmin(!error && data === true);
      }
    });
  }

  return () => {
    active = false;
  };
}, [session?.user?.id]);

  useEffect(() => {
  if (!supabase || !isAdmin || !showAdminDashboard) return;

  let active = true;

  setAdminLoading(true);
  setAdminError("");
  setAdminRequests([]);

  async function loadAdminRequests() {
    const { data, error } = await supabase
      .from("rescue_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (!active) return;

    if (error) {
      setAdminError(error.message);
    } else {
    setAdminRequests((data || []).filter(r => !r.archived_at));
    }

    setAdminLoading(false);
  }

  loadAdminRequests();
    setAdminPartLoading(true);
setAdminPartError("");
setAdminPartRequests([]);

async function loadAdminPartRequests() {
  const { data, error } = await supabase
    .from("spare_parts_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (!active) return;

  if (error) {
    setAdminPartError(error.message);
  } else {
    setAdminPartRequests(data || []);
  }

  setAdminPartLoading(false);
}

loadAdminPartRequests();

  return () => {
    active = false;
  };
}, [isAdmin, showAdminDashboard, session?.user?.id]);
  const [accountMode, setAccountMode] = useState("");
  const [email, setEmail] = useState("");
const [fullName, setFullName] = useState("");
const [customerPhone, setCustomerPhone] = useState("");
const [password, setPassword] = useState("");
  const [accountNotice, setAccountNotice] = useState("");
  const [accountBusy, setAccountBusy] = useState(false);
  const [myRequests, setMyRequests] = useState([]);
const [requestsLoading, setRequestsLoading] = useState(false);
const [requestsError, setRequestsError] = useState("");
const [showMyRequests, setShowMyRequests] = useState(false);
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
 const requestsVersion = React.useRef(0);

async function loadMyRequests() {
  if (!supabase || !session?.user?.id || session.user.is_anonymous) return;

  const version = ++requestsVersion.current;
  const userId = session.user.id;

  setRequestsLoading(true);
  setRequestsError("");
  setMyRequests([]);

  try {
    const { data, error } = await supabase
      .from("rescue_requests")
      .select("id,user_id,service_type,vehicle_brand,vehicle_model,vehicle_year,status,created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (version !== requestsVersion.current) return;

    if (error) throw error;

    setMyRequests(data || []);
  } catch (error) {
    if (version === requestsVersion.current) {
      setRequestsError(error.message);
    }
  } finally {
    if (version === requestsVersion.current) {
      setRequestsLoading(false);
    }
  }
}
  useEffect(() => {
    if (!supabase) return;
    const {data: {subscription}} = supabase.auth.onAuthStateChange((_event, next) => {
    requestsVersion.current += 1;
  setSession(next);
  setMyRequests([]);
  setShowMyRequests(false);
  setRequestsError("");
  setRequestsLoading(false);
});
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
  if (!supabase || !session?.user?.id ||
      session.user.is_anonymous || !showMyRequests) return;

  const channel = supabase
    .channel(`customer-requests-${session.user.id}`)
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "rescue_requests",
        filter: `user_id=eq.${session.user.id}`
      },
      () => {
        loadMyRequests();
      }
    )
    .subscribe((status) => {
      if (status === "SUBSCRIBED") {
        loadMyRequests();
      }
    });

  return () => {
    requestsVersion.current += 1;
    supabase.removeChannel(channel);
  };
}, [session?.user?.id, showMyRequests]);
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
          {session && !session.user.is_anonymous ? <><span>Signed in: {session.user.email}</span><button className="btn btn-quiet" onClick={async()=>{const {error}=await supabase.auth.signOut();setAccountNotice(error?error.message:"Signed out.");}}>Log out</button>
         <button
  type="button"
  className="btn btn-primary"
  onClick={() => {
    setShowMyRequests(true);
    loadMyRequests();
  }}
>
  My Requests
</button>{isAdmin && (
  <button
    type="button"
    className="btn btn-primary"
    onClick={() => {
      setShowMyRequests(false);
      setShowAdminDashboard(true);
    }}
  >
    Admin Dashboard
  </button>
)}{isProvider && (
  <button
    type="button"
    className="btn btn-primary"
    onClick={() => setShowProviderDashboard(true)}
  >
    Provider Dashboard
  </button>
)} </> : <><button className="btn btn-primary" onClick={()=>setAccountMode("register")}>Create account</button><button className="btn btn-quiet" onClick={()=>setAccountMode("login")}>Log in</button><a className="btn btn-quiet" href="#rescue" onClick={()=>setAccountMode("")}>Continue as guest</a></>}
          </div>
        {session && isProvider && showProviderDashboard && (
  <div className="provider-form" style={{ marginTop: 20 }}>
    <h3>Provider Dashboard</h3>
    <p>View and manage your assigned service requests.</p>

    <button
      type="button"
      className="btn btn-quiet"
      onClick={() => setShowProviderDashboard(false)}
    >
      Close
    </button>
  </div>
)}
          {session && !session.user.is_anonymous && showMyRequests && (
  <div className="provider-form" style={{marginTop:20}}>
    <h3>My Rescue Requests</h3>
    <p>View and track your roadside assistance requests.</p>

    <button
      type="button"
      className="btn btn-quiet"
      onClick={() => setShowMyRequests(false)}
    >
      Close
    </button>

    {requestsLoading && <p>Loading your requests...</p>}

    {requestsError && <p>{requestsError}</p>}

    {!requestsLoading && !requestsError && myRequests.length === 0 && (
      <p>You have no rescue requests yet.</p>
    )}

    {myRequests.map((request) => (
      <div
        key={request.id}
        style={{
          padding:16,
          marginTop:12,
          border:"1px solid #ddd",
          borderRadius:12
        }}
      >
        <h4>{request.service_type}</h4>
        <p>
          Vehicle: {request.vehicle_brand}{" "}
          {request.vehicle_model}{" "}
          {request.vehicle_year}
        </p>
        <div style={{
  background: "#faf8f2",
  padding: 16,
  borderRadius: 12,
  marginTop: 15
}}>
  <h4>Track your rescue</h4>

  {request.status === "cancelled" ? (
    <p style={{color: "#dc2626", fontWeight: "bold"}}>
      Request cancelled
    </p>
  ) : (
    [
      ["pending", "Request received"],
      ["confirmed", "Request confirmed"],
      ["assigned", "Service provider assigned"],
["en_route", "Provider on the way"],
["arrived", "Provider arrived"],
      ["completed", "Service completed"]
    ].map(([value, label], index, steps) => {
      const current = steps.findIndex(
        step => step[0] === (request.status || "pending")
      );

      return (
        <div key={value} style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "10px 0",
          opacity: index <= current ? 1 : 0.45
        }}>
          <span style={{
            background: index <= current ? "#c9a227" : "#ddd",
            color: "#fff",
            borderRadius: "50%",
            width: 28,
            height: 28,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            {index < current ? "✓" : index + 1}
          </span>
          <span style={{
            fontWeight: index === current ? "bold" : "normal"
          }}>
            {label}
          </span>
        </div>
      );
    })
  )}
</div>
        <p>
          Date: {new Date(request.created_at).toLocaleString()}
        </p>
      </div>
    ))}
  </div>
)}

{session && isAdmin && showAdminDashboard && (
  <div className="provider-form" style={{marginTop:20}}>
    <h3>AutoRelief Admin Dashboard</h3>
    <p>View and manage all roadside rescue and spare parts requests.</p>

    <button
      type="button"
      className="btn btn-quiet"
      onClick={() => setShowAdminDashboard(false)}
    >
      Close Dashboard
    </button>

    {adminLoading && <p>Loading rescue requests...</p>}

    {adminError && <p>{adminError}</p>}

    {!adminLoading && !adminError && (
      <h4>Total Rescue Requests: {adminRequests.length}</h4>
    )}

    {adminRequests.map((request) => (
      <div
        key={request.id}
        style={{
          border:"1px solid #ddd",
          padding:15,
          marginTop:12,
          borderRadius:10
        }}
      >
        <h4>{request.service_type}</h4>
        <p>Reference: {request.id}</p>
        <p>
          Vehicle: {request.vehicle_brand}{" "}
          {request.vehicle_model}{" "}
          {request.vehicle_year}
        </p>
        <p>Status: {request.status || "Pending"}</p>
        <label className="field-label">
  Update request status
  <select
    value={request.status || "pending"}
    onChange={async (e) => {
      const newStatus = e.target.value;

      if (
        newStatus === "cancelled" &&
        !window.confirm("Cancel this rescue request?")
      ) return;

      const { data, error } = await supabase
        .from("rescue_requests")
        .update({ status: newStatus })
        .eq("id", request.id)
        .select("id, status")
        .single();

      if (error) {
        alert(error.message);
        return;
      }

      setAdminRequests((prev) =>
        prev.map((r) =>
          r.id === request.id
            ? { ...r, status: data.status }
            : r
        )
      );
    }}
  >
    <option value="pending">Pending</option>
    <option value="confirmed">Confirmed</option>
    <option value="assigned">Mechanic assigned</option>
    <option value="en_route">On the way</option>
    <option value="arrived">Arrived</option>
    <option value="completed">Completed</option>
    <option value="cancelled">Cancelled</option>
  </select>
</label>
        {["cancelled", "completed"].includes(request.status) && (
  <div style={{display:"flex", gap:10, marginTop:12}}>
    <button
      type="button"
      className="btn btn-quiet"
      onClick={async () => {
        if (!window.confirm("Archive this request?")) return;

        const { data, error } = await supabase
          .from("rescue_requests")
          .update({ archived_at: new Date().toISOString() })
          .eq("id", request.id)
          .in("status", ["cancelled", "completed"])
          .select("id")
          .single();

        if (error || !data) {
          alert(error?.message || "Archive failed");
          return;
        }

        setAdminRequests(prev =>
          prev.filter(r => r.id !== request.id)
        );
      }}
    >
      Archive Request
    </button>

    <button
      type="button"
      style={{
        background:"#b91c1c",
        color:"white",
        padding:"10px 15px",
        border:"none",
        borderRadius:8,
        cursor:"pointer"
      }}
      onClick={async () => {
        if (!window.confirm("Permanently delete this request? This cannot be undone.")) return;

        const { data, error } = await supabase
          .from("rescue_requests")
          .delete()
          .eq("id", request.id)
          .in("status", ["cancelled", "completed"])
          .select("id")
          .single();

        if (error || !data) {
          alert(error?.message || "Delete failed");
          return;
        }

        setAdminRequests(prev =>
          prev.filter(r => r.id !== request.id)
        );
      }}
    >
      Delete Request
    </button>
  </div>
)}
        <p>
          Date: {new Date(request.created_at).toLocaleString()}
        </p>
      </div>
    ))}
    <hr style={{ margin: "25px 0" }} />

<h3>Spare Parts Requests</h3>

{adminPartLoading && <p>Loading spare parts requests...</p>}

{adminPartError && <p>{adminPartError}</p>}

{!adminPartLoading && !adminPartError && (
  <h4>Total Spare Parts Requests: {adminPartRequests.length}</h4>
)}

{adminPartRequests.map((request) => (
  <div
    key={request.id}
    style={{
      border: "1px solid #ddd",
      padding: 15,
      marginTop: 12,
      borderRadius: 10
    }}
  >
    <h4>Spare Part Request</h4>
    <p>Vehicle: {request.vehicle_make} {request.vehicle_model} {request.vehicle_year}</p>

<p>Spare Part: {request.part_name}</p>

<p>Description: {request.description || "Not provided"}</p>

<p>Phone Number: {request.phone_number}</p>

<p>Delivery Location: {request.delivery_location}</p>

<p>Quoted Price: {request.quoted_price != null ? `₦${request.quoted_price}` : "Not yet quoted"}</p>
    {request.photo_path && (
  <button
    type="button"
    className="btn btn-quiet"
    onClick={async () => {
      const { data, error } = await supabase.storage
        .from("spare-parts-photos")
        .createSignedUrl(request.photo_path, 60);

      if (error || !data?.signedUrl) {
        alert("Unable to open photo");
        return;
      }

      window.open(data.signedUrl, "_blank", "noopener,noreferrer");
    }}
  >
    View Uploaded Photo
  </button>
)}
    <p>Reference: {request.id}</p>
    <p>Status: {request.status || "Pending"}</p>
    <p>Date: {new Date(request.created_at).toLocaleString()}</p>
  </div>
))}
  </div>
)}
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
