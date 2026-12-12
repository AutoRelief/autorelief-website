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
const configuredSmsNumber = String(import.meta.env.VITE_DISPATCH_SMS_NUMBER || "").trim();
const smsNumber = /^\+[1-9]\d{7,14}$/.test(configuredSmsNumber) && configuredSmsNumber !== "+2348000000000" ? configuredSmsNumber : "";
const PROVIDER_CRAFTS = ["Mechanic","Auto electrician","Tyre specialist","Towing / recovery","Spare parts dealer","Panel beater","Other"];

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
const PREMIUM_CSS = '/* AutoRelief premium dashboard — confined to dashboards and part request. */\n.ar-dashboard,.ar-parts-form{--ar-gold:#d4af37;--ar-bright:#f4d66f;--ar-base:#111214;--ar-card:#1c1e21;--ar-line:#35373a;--ar-text:#f8f7f4;--ar-muted:#b5b8bf;box-sizing:border-box;color:var(--ar-text);background:var(--ar-base);border:1px solid var(--ar-line);border-radius:22px;padding:clamp(16px,3vw,32px);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.5;text-align:left;min-width:0}\n.ar-dashboard *,.ar-parts-form *{box-sizing:border-box}\n.ar-dashboard{margin:22px 0 8px;width:100%;max-width:1440px}\n.ar-dashboard h3,.ar-dashboard h4,.ar-parts-form h2{margin:0;color:var(--ar-text);font-weight:750;letter-spacing:-.025em;font-family:inherit;line-height:1.2}\n.ar-dashboard p,.ar-parts-form p{margin:0;color:var(--ar-muted);font-size:14px;line-height:1.55}\n.ar-dashboard small,.ar-parts-form small{color:var(--ar-muted)}\n.ar-dashboard-head{display:flex;justify-content:space-between;align-items:flex-start;gap:20px;flex-wrap:wrap;padding:4px 0 22px;border-bottom:1px solid var(--ar-line)}\n.ar-dashboard-head h3{font-size:clamp(27px,3.4vw,39px);margin:7px 0 8px}.ar-dashboard-head p{max-width:650px}\n.ar-kicker{display:flex;align-items:center;gap:8px;color:var(--ar-gold);font-size:11px;letter-spacing:1.55px;font-weight:750}\n.ar-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.ar-dashboard .btn,.ar-parts-form .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;margin:0;min-height:44px;border-radius:10px;padding:11px 16px;line-height:1.25;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;white-space:normal;box-shadow:none;text-decoration:none;transition:background .15s,border-color .15s}\n.ar-dashboard .btn-primary,.ar-parts-form .btn-primary{background:var(--ar-gold);color:#15130c;border:1px solid var(--ar-gold)}\n.ar-dashboard .btn-primary:hover,.ar-parts-form .btn-primary:hover{background:var(--ar-bright);border-color:var(--ar-bright)}\n.ar-dashboard .btn-quiet{color:var(--ar-text);background:#202226;border:1px solid #414349}\n.ar-dashboard .btn-quiet:hover{border-color:var(--ar-gold);color:var(--ar-bright)}\n.ar-dashboard .btn:disabled,.ar-parts-form .btn:disabled{opacity:.45;cursor:not-allowed}\n.ar-dashboard .ar-danger{color:#fff;background:#a91e29;border:1px solid #d24651}\n.ar-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:22px 0 28px}\n.ar-stats>div{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;align-items:center;padding:16px;background:#1b1d20;border:1px solid var(--ar-line);border-radius:14px}\n.ar-stats svg{color:var(--ar-gold)}.ar-stats span{font-size:13px;color:var(--ar-muted)}.ar-stats strong{grid-column:1/-1;font-size:30px;line-height:1.1;font-weight:750;color:var(--ar-text)}\n.ar-section-head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:27px 0 13px}\n.ar-section-head h4{display:flex;align-items:center;gap:10px;font-size:19px}.ar-section-head h4 svg{color:var(--ar-gold)}.ar-section-head>span{font-size:12px;font-weight:650;background:#26282c;color:var(--ar-muted);border-radius:20px;padding:5px 12px}\n.ar-card-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:16px;align-items:start}\n.ar-request-card{background:var(--ar-card);border:1px solid var(--ar-line);border-radius:18px;padding:clamp(15px,2vw,24px);min-width:0;box-shadow:0 9px 24px #0002}\n.ar-card-head{display:flex;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap}.ar-card-icon{display:grid;place-items:center;background:#d4af3719;color:var(--ar-gold);border:1px solid #d4af373e;border-radius:12px;width:48px;height:48px;flex-shrink:0}\n.ar-card-title{min-width:0;flex:1}.ar-card-title h4{overflow-wrap:anywhere;font-size:21px;margin-top:4px}.ar-card-title .ar-kicker{font-size:10px}\n.ar-status{display:inline-flex;align-items:center;gap:7px;border-radius:999px;padding:6px 10px;font-size:12px;line-height:1.3;font-weight:750;text-transform:capitalize;white-space:nowrap}\n.ar-status-dot{width:8px;height:8px;border-radius:50%;background:currentColor;display:inline-block;flex-shrink:0}\n.ar-status-pending{background:#f59e0b20;color:#fdb563}.ar-status-active{background:#60a5fa20;color:#9bc6ff}.ar-status-success{background:#22c55e20;color:#76e4a2}.ar-status-confirm{background:#d4af3724;color:#f5d56e}.ar-status-danger{background:#f8717120;color:#fca5a5}\n.ar-details{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--ar-line);border:1px solid var(--ar-line);border-radius:12px;overflow:hidden;margin-bottom:16px}\n.ar-detail{background:#181a1d;padding:12px 14px;min-width:0;display:flex;flex-direction:column;gap:4px}.ar-detail>span{font-size:11px;color:var(--ar-muted);text-transform:uppercase;letter-spacing:.55px;font-weight:650}.ar-detail strong{font-size:14px;color:var(--ar-text);font-weight:650;overflow-wrap:anywhere}.ar-wide{grid-column:1/-1}.ar-wide strong{font-size:12px;color:#d1d3d8}\n.ar-timeline{border:1px solid var(--ar-line);border-radius:14px;padding:15px;margin:15px 0;background:#151619}\n.ar-timeline-head{display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:13px;color:var(--ar-muted);font-weight:650;margin-bottom:12px}\n.ar-timeline-head span:first-child{color:var(--ar-text)}.ar-progress{height:5px;background:#35373a;border-radius:10px;overflow:hidden;margin-bottom:17px}.ar-progress>div{height:100%;background:linear-gradient(90deg,#d4af37,#f2d779);border-radius:10px;transition:width .3s}\n.ar-timeline ol{margin:0;padding:0;list-style:none}\n.ar-step{display:flex;position:relative;align-items:flex-start;gap:12px;padding:0 0 20px;color:var(--ar-muted);min-height:55px}.ar-step:last-child{padding-bottom:0;min-height:0}\n.ar-step:not(:last-child):after{content:"";position:absolute;left:15px;top:33px;width:2px;height:calc(100% - 32px);background:#404249}\n.ar-step.ar-done:not(:last-child):after{background:#399d64}\n.ar-step-mark{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;flex-shrink:0;border:1px solid #42454a;background:#24262a;position:relative;z-index:1}\n.ar-step.ar-done .ar-step-mark{border-color:#367950;background:#203a2a;color:#72e7a0}\n.ar-step.ar-current .ar-step-mark{border-color:var(--ar-gold);background:#d4af3724;color:var(--ar-bright);box-shadow:0 0 0 4px #d4af3714}\n.ar-step.ar-current strong{color:var(--ar-bright)}.ar-step.ar-done strong{color:#e9f9ee}.ar-step.ar-future strong{color:#a0a3ab}\n.ar-step>div{flex:1;min-width:0;padding-top:2px}.ar-step strong{display:block;font-size:14px;font-weight:700}.ar-step small{display:block;font-size:12px;line-height:1.4;margin-top:3px}\n.ar-step.ar-future small{color:#9a9da5}.ar-wait-dot,.ar-live-dot{width:9px;height:9px;border-radius:50%;background:#777b84}.ar-live-dot{background:var(--ar-bright)}.ar-now{font-size:10px;font-weight:800;color:var(--ar-bright);background:#d4af3718;padding:4px 7px;border-radius:7px;margin-top:3px}\n.ar-otp-box{background:#242015;border:1px solid #d4af3766;border-radius:14px;padding:18px;margin:16px 0;color:var(--ar-text)}\n.ar-otp-box h4{display:flex;align-items:center;gap:8px;color:var(--ar-bright);font-size:18px;margin-bottom:8px}.ar-otp-box .btn{margin-top:14px;width:100%}\n.ar-code{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px;margin:16px 0}.ar-code span{display:grid;place-items:center;color:var(--ar-bright);border:1px solid #d4af3766;border-radius:8px;background:#16140f;font-size:clamp(20px,3.5vw,32px);font-weight:800;min-height:56px;font-variant-numeric:tabular-nums}\n.ar-expiry,.ar-date{display:flex;gap:7px;align-items:center}.ar-expiry{color:var(--ar-bright)!important;margin:8px 0!important}.ar-date{font-size:11px;margin-top:16px;color:var(--ar-muted)}\n.ar-management{display:grid;gap:12px;margin-top:16px;border-top:1px solid var(--ar-line);padding-top:16px}.ar-management>.ar-detail{border-radius:10px;border:1px solid var(--ar-line)}\n.ar-management .field-label,.ar-otp-box .field-label{display:flex;flex-direction:column;gap:7px;color:var(--ar-text);font-size:13px;font-weight:650;margin:7px 0 11px}\n.ar-dashboard input:not([type=checkbox]),.ar-dashboard select,.ar-parts-form input:not([type=file]),.ar-parts-form select,.ar-parts-form textarea{display:block;width:100%;max-width:100%;padding:12px 14px;min-height:46px;background:#121316;color:var(--ar-text);border:1px solid #50535a;border-radius:10px;font-family:inherit;font-size:14px;line-height:1.4;outline:none;color-scheme:dark}\n.ar-dashboard input:focus,.ar-dashboard select:focus,.ar-parts-form input:focus,.ar-parts-form textarea:focus,.ar-parts-form select:focus{border-color:var(--ar-gold);box-shadow:0 0 0 3px #d4af3724}\n.ar-dashboard .ar-verify input{font-size:20px;letter-spacing:5px;font-weight:700}.ar-dashboard .ar-verify input::placeholder{font-size:14px;letter-spacing:0;font-weight:400}\n.ar-dashboard .ar-job>.btn-primary{width:100%;margin-top:10px}.ar-management .btn-primary{min-width:140px}\n.ar-quote{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;border:1px solid #d4af3744;background:#d4af3710;border-radius:12px;padding:13px;margin:12px 0}.ar-quote span{font-size:13px;color:var(--ar-muted)}.ar-quote strong{font-size:18px;color:var(--ar-bright)}\n.ar-dashboard .ar-photo-button{width:100%;min-height:52px;border-style:dashed}\n.ar-alert,.ar-empty,.ar-dashboard [role=alert],.ar-dashboard [role=status]{display:flex;align-items:center;gap:9px;border:1px solid var(--ar-line);padding:12px;border-radius:10px;margin:10px 0;overflow-wrap:anywhere}.ar-alert-success{background:#173325;color:#82e7a8;border-color:#3a794f}.ar-alert-danger,.ar-dashboard [role=alert]{color:#fca5a5;background:#3a1c20;border-color:#7a353e}.ar-empty{background:#191b1e;color:var(--ar-muted)}\n.ar-parts-section{background:#111214!important}.ar-parts-form{max-width:680px;margin:0 auto}.ar-form-heading{display:flex;gap:16px;align-items:center;margin-bottom:28px}.ar-form-heading h2{color:var(--ar-gold);font-size:clamp(26px,4vw,36px);margin:5px 0 8px}\n.ar-parts-form>label:not(.ar-upload){display:block;font-weight:650;font-size:14px;color:var(--ar-text);margin:19px 0 8px}\n.ar-parts-form input:not([type=file]),.ar-parts-form select{border-radius:30px;min-height:52px}.ar-parts-form textarea{resize:vertical;min-height:100px}.ar-parts-form input::placeholder,.ar-parts-form textarea::placeholder{color:#94979d}\n.ar-upload{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;border:1px dashed #b69742;border-radius:14px;background:#d4af370c;padding:23px 14px;margin-top:20px;color:var(--ar-gold);cursor:pointer}\n.ar-upload span{font-size:12px;color:var(--ar-muted)}.ar-upload input{width:100%;max-width:310px;color:var(--ar-muted);font-size:12px;margin-top:8px}.ar-upload input::file-selector-button{margin-right:8px;background:#2b2c30;color:var(--ar-text);border:1px solid var(--ar-line);padding:9px;border-radius:8px;cursor:pointer}\n.ar-parts-form>.btn-primary{width:100%;margin-top:23px;min-height:52px}.ar-parts-form [role=status]{padding:12px;background:#24262a;border-radius:10px}\n@media(max-width:600px){.ar-dashboard,.ar-parts-form{border-radius:16px;padding:14px}.ar-stats{gap:7px}.ar-stats>div{display:flex;flex-direction:column;align-items:flex-start;padding:11px 8px;gap:5px}.ar-stats span{font-size:11px}.ar-stats strong{font-size:23px}.ar-card-head{gap:9px}.ar-card-title h4{font-size:18px}.ar-request-card{padding:14px}.ar-card-icon{width:40px;height:40px}.ar-step small{font-size:11px}.ar-timeline{padding:12px}.ar-timeline-head{font-size:12px}.ar-now{font-size:9px}.ar-detail{padding:10px}.ar-code{gap:4px}.ar-code span{min-height:43px}.ar-form-heading{align-items:flex-start;gap:12px}.ar-actions .btn{min-height:42px}.ar-details{grid-template-columns:1fr}.ar-wide{grid-column:auto}}\n@media(prefers-reduced-motion:reduce){.ar-dashboard *,.ar-parts-form *{transition:none!important}}\n';
const RESCUE_AND_APPLICATION_CSS = "\n.ar-rescue-panel,.ar-provider-application{background:#181a1d!important;color:#f8f7f4!important;border:1px solid #48443a!important;border-radius:20px!important;padding:clamp(16px,3vw,30px)!important;min-width:0;box-shadow:0 12px 32px #0003;color-scheme:dark}\n.ar-rescue-panel h3,.ar-provider-application h3{color:#f8f7f4!important;font-weight:750}.ar-rescue-panel .panel-kicker,.ar-provider-application .ar-kicker{color:#e5c459!important;letter-spacing:1px}\n.ar-rescue-panel .field-label,.ar-provider-application .field-label{color:#efece5!important;font-weight:650;display:block;margin:15px 0 7px}\n.ar-rescue-panel input,.ar-rescue-panel select,.ar-rescue-panel textarea,.ar-provider-application input,.ar-provider-application select{box-sizing:border-box;display:block;width:100%;min-height:46px;padding:12px 14px;background:#111214!important;color:#f8f7f4!important;border:1px solid #50535a!important;border-radius:10px!important;font:inherit;line-height:1.4;color-scheme:dark}\n.ar-rescue-panel input::placeholder,.ar-provider-application input::placeholder{color:#989ba2}\n.ar-rescue-panel input:focus,.ar-rescue-panel select:focus,.ar-provider-application input:focus,.ar-provider-application select:focus{outline:2px solid #d4af37;outline-offset:2px}\n.ar-rescue-panel .location-box,.ar-rescue-panel .countdown-wrap,.ar-rescue-panel .sent-state{background:#232529!important;color:#f8f7f4!important;border:1px solid #45484e!important;border-radius:12px}\n.ar-rescue-panel .location-text b,.ar-rescue-panel .countdown-wrap b,.ar-rescue-panel .sent-state b{color:#f8f7f4!important}\n.ar-rescue-panel .location-text small,.ar-rescue-panel .tiny-disclaimer,.ar-rescue-panel .countdown-wrap small,.ar-rescue-panel .sent-state small,.ar-provider-application small,.ar-provider-application p{color:#b6b8bf!important}\n.ar-rescue-panel .locate-btn,.ar-rescue-panel .cancel-btn{background:#24262a!important;color:#f4d66f!important;border:1px solid #8f7937!important;border-radius:8px}\n.ar-rescue-panel .sos-button,.ar-provider-application .btn-primary{background:#d4af37!important;color:#17130a!important;border-radius:12px!important;font-weight:800;min-height:52px}\n.ar-rescue-panel .notice,.ar-rescue-feedback,.ar-sms-preview,.ar-application-status{color:#f1e5bb!important;background:#252219!important;border:1px solid #725f33!important;border-radius:12px;padding:14px;line-height:1.5;margin:12px 0;overflow-wrap:anywhere}\n.ar-rescue-tools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0}\n.ar-rescue-tools button,.ar-rescue-tools a{display:flex;gap:9px;align-items:center;justify-content:center;text-align:left;min-width:0;background:#222428!important;color:#f4d66f!important;border:1px solid #46494f!important;border-radius:12px;padding:12px;font:inherit;font-size:13px;text-decoration:none;cursor:pointer;min-height:52px}\n.ar-rescue-tools button:disabled{opacity:.45;cursor:not-allowed}\n.ar-rescue-tools strong,.ar-rescue-tools small{display:block}.ar-rescue-tools strong{font-size:13px}.ar-rescue-tools small{color:#b6b8bf;font-size:11px;margin-top:4px}\n.ar-sms-preview h4{color:#f4d66f;margin:0 0 8px}.ar-sms-preview p{font-size:13px;color:#e1d9bc;margin:8px 0}.ar-sms-preview textarea{resize:vertical}\n.ar-application-status{display:flex;align-items:flex-start;gap:12px}.ar-application-status svg{color:#e5c459;flex-shrink:0}.ar-application-status strong{color:#f8f7f4}\n@media(max-width:430px){.ar-rescue-tools{grid-template-columns:1fr}.ar-rescue-panel,.ar-provider-application{padding:16px!important}}\n";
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

const STEP_DESCRIPTIONS = {
  pending: "Your request has been received.", assigned: "A verified provider has been assigned.",
  en_route: "Your provider is on the way.", arrived: "Your provider has reached the location.",
  in_progress: "The provider is carrying out the service.", awaiting_otp: "Work finished — awaiting customer confirmation.",
  completed: "Completion code verified successfully.", sourcing: "AutoRelief is sourcing the part.",
  quoted: "A quotation is ready for review.", approved: "The quotation has been approved.",
  paid: "Payment has been verified.", dispatched: "The part is out for delivery.", delivered: "Delivery confirmed with the completion code."
};
function StatusBadge({status}) {
  const tone = ["completed","delivered","paid"].includes(status) ? "success" : status === "cancelled" ? "danger" : ["pending","sourcing","quoted"].includes(status) ? "pending" : ["awaiting_otp","dispatched"].includes(status) ? "confirm" : "active";
  return <span className={"ar-status ar-status-"+tone}><span className="ar-status-dot"/>{statusLabel(status)}</span>;
}
function RequestHeader({title,status,type}) {
  return <div className="ar-card-head"><span className="ar-card-icon">{type==="rescue" ? <Wrench size={23}/> : <PackageSearch size={23}/>}</span><div className="ar-card-title"><span className="ar-kicker">{type==="rescue" ? "ROADSIDE RESCUE" : "SPARE PART REQUEST"}</span><h4>{title || "Request"}</h4></div><StatusBadge status={status}/></div>;
}
function Detail({label,children,wide=false}) {
  return <div className={"ar-detail"+(wide?" ar-wide":"")}><span>{label}</span><strong>{children || "Not provided"}</strong></div>;
}
function DashboardHeading({title,subtitle,eyebrow,refresh,onClose,kind}) {
  return <div className="ar-dashboard-head"><div><div className="ar-kicker"><span className="ar-status-dot"/> {eyebrow}</div><h3>{title}</h3><p>{subtitle}</p></div><div className="ar-actions"><button type="button" className="btn btn-quiet" onClick={refresh}><Clock3 size={17}/> Refresh</button><button type="button" className="btn btn-quiet" onClick={onClose}><X size={17}/> Close</button></div></div>;
}
function DashboardStats({data,kind}) {
  if(!data) return null;
  const count=(key)=>data[key+"Error"] ? "—" : data[key].length;
  const active=[...data.rescue,...data.parts].filter(r=>!["completed","delivered","cancelled"].includes(r.status)).length;
  return <div className="ar-stats"><div><Wrench size={19}/><span>Rescue requests</span><strong>{count("rescue")}</strong></div><div><PackageSearch size={19}/><span>Spare parts</span><strong>{count("parts")}</strong></div><div><Clock3 size={19}/><span>{kind==="provider"?"Active jobs":"In progress"}</span><strong>{data.rescueError||data.partsError?"—":active}</strong></div></div>;
}
function SectionHeading({type,title,count}) {
  return <div className="ar-section-head"><h4>{type==="rescue"?<Wrench size={20}/>:<PackageSearch size={20}/>} {title}</h4>{count!=null&&<span>{count} {count===1?"request":"requests"}</span>}</div>;
}
function RequestTimeline({status, steps}) {
  const current = steps.findIndex(([value]) => value === status);
  if (status === "cancelled") return <div className="ar-alert ar-alert-danger"><AlertTriangle size={18}/> Request cancelled</div>;
  if (current < 0) return null;
  const terminal=["completed","delivered"].includes(status);
  return <div className="ar-timeline"><div className="ar-timeline-head"><span>Service progress</span><span>{current+1} of {steps.length} stages</span></div>
    <div className="ar-progress" role="progressbar" aria-label="Request progress" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={current+1}><div style={{width:((current+1)/steps.length*100)+"%"}}/></div>
    <ol>{steps.map(([value,label], index) => {
      const done=index<current || (index===current && terminal), active=index===current && !terminal;
      return <li key={value} className={"ar-step "+(done?"ar-done":active?"ar-current":"ar-future")} aria-current={index===current?"step":undefined}>
        <span className="ar-step-mark">{done?<CheckCircle2 size={22}/>:active&&value==="awaiting_otp"?<ShieldCheck size={21}/>:active?<span className="ar-live-dot"/>:<span className="ar-wait-dot"/>}</span>
        <div><strong>{label}</strong><small>{STEP_DESCRIPTIONS[value]}</small></div>{active&&<span className="ar-now">NOW</span>}
      </li>;
    })}</ol>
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
  return <div className="ar-otp-box">
    <h4><ShieldCheck size={20}/> Confirm completion</h4>
    <p>Only generate and share this code with your assigned provider after the work is finished or your part has been received and checked.</p>
    {code && remaining > 0 ? <>
      <div className="ar-code" aria-label="Your completion code">{code.split("").map((digit,i)=><span key={i}>{digit}</span>)}</div>
      <p className="ar-expiry"><Clock3 size={16}/> Expires in {Math.floor(remaining/60)}:{String(remaining%60).padStart(2,"0")}.</p>
      <small>Keep this screen open until the provider confirms. The code is not sent by SMS or email.</small>
    </> : <button type="button" className="btn btn-primary" disabled={busy} onClick={generateCode}>{busy ? "Generating…" : code ? "Request new code" : "Get completion code"}</button>}
    {notice && <p role="status">{notice}</p>}
  </div>;
}

const QUOTE_CSS = `
.ar-dashboard .ar-price-box{display:grid;gap:10px;padding:16px;border:1px solid #66562b;border-radius:15px;background:linear-gradient(145deg,#242117,#1c1e21);margin:10px 0;color:#f8f7f4}
.ar-dashboard .ar-price-heading{display:flex;align-items:center;gap:8px;flex-wrap:wrap;color:#e5c459;font-size:13px;letter-spacing:.06em;text-transform:uppercase;font-weight:800}
.ar-dashboard .ar-price-line{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:14px;color:#d6d4cc}
.ar-dashboard .ar-price-line strong{color:#f8f7f4;text-align:right;overflow-wrap:anywhere}
.ar-dashboard .ar-price-total{border-top:1px solid #67582c;padding-top:12px;font-size:16px;font-weight:700}
.ar-dashboard .ar-price-total strong{color:#f5d770;font-size:clamp(18px,2.3vw,25px)}
.ar-dashboard .ar-quote-editor{padding:16px;border:1px solid #45423a;border-radius:15px;display:grid;gap:12px;margin:10px 0;background:#202124}
.ar-dashboard .ar-quote-editor h5{font-size:16px;margin:0;color:#f4d66f}
.ar-dashboard .ar-quote-editor p,.ar-dashboard .ar-quote-editor small{color:#c4c1b9;margin:0;line-height:1.5}
.ar-dashboard .ar-quote-inputs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.ar-dashboard .ar-quote-editor .field-label{display:grid;gap:6px;font-weight:600;font-size:13px}
.ar-dashboard .ar-quote-editor input{width:100%;min-width:0;color:#f8f7f4!important;background:#151618!important;border:1px solid #535149!important;border-radius:10px!important;padding:12px!important}
.ar-dashboard .ar-approval-panel{display:grid;gap:10px;border:1px solid #66562b;background:#262317;padding:15px;border-radius:13px;margin:10px 0}
.ar-dashboard .ar-approval-panel p{margin:0;color:#dfd9c4;line-height:1.5}
.ar-dashboard .ar-quote-editor .ar-price-box{margin:0}
@media(max-width:560px){.ar-dashboard .ar-quote-inputs{grid-template-columns:1fr}.ar-dashboard .ar-price-line{font-size:13px}.ar-dashboard .ar-price-total{font-size:15px}}
`;
const quoteMoney = value => new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(value));
function quoteCents(value) {
  const s=String(value).trim();
  if(!/^\d{1,10}(\.\d{0,2})?$/.test(s)) return null;
  const [whole,decimal=""]=s.split(".");
  const cents=Number(whole)*100+Number(decimal.padEnd(2,"0"));
  return cents<=100000000000?cents:null;
}
function QuotationBreakdown({request,preview=false}) {
  if(request.quoted_price==null) return <div className="ar-quote"><span>Quoted price</span><strong>Not yet quoted</strong></div>;
  const hasBreakdown=request.autorelief_quote_id!=null || preview;
  return <div className="ar-price-box">
    <div className="ar-price-heading"><PackageSearch size={17}/> {preview?"Quotation preview":"Quotation breakdown"}</div>
    {hasBreakdown?<>
      <div className="ar-price-line"><span>Spare part price</span><strong>{quoteMoney(request.autorelief_part_base_price)}</strong></div>
      <div className="ar-price-line"><span>AutoRelief service charge (10%)</span><strong>{quoteMoney(request.autorelief_service_fee)}</strong></div>
    </>:<div className="ar-price-line"><span>Existing quote subtotal</span><strong>{quoteMoney(request.quoted_price)}</strong></div>}
    <div className="ar-price-line"><span>Delivery fee</span><strong>{quoteMoney(request.delivery_fee||0)}</strong></div>
    <div className="ar-price-line ar-price-total"><span>Total payable</span><strong>{quoteMoney(Number(request.quoted_price)+Number(request.delivery_fee||0))}</strong></div>
  </div>;
}
function AdminQuoteEditor({request,onRefresh}){
  const [part,setPart]=useState(request.autorelief_part_base_price==null?"":String(request.autorelief_part_base_price));
  const [delivery,setDelivery]=useState(String(request.delivery_fee??0));
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState("");
  const partCents=quoteCents(part),deliveryCents=quoteCents(delivery);
  const valid=partCents!==null && partCents>0 && deliveryCents!==null;
  const feeCents=valid?Math.round(partCents/10):0;
  const total=valid?(partCents+feeCents+deliveryCents)/100:0;
  async function save(e){
    e.preventDefault();
    if(busy||!valid)return;
    if(!window.confirm("Send this quotation for "+quoteMoney(total)+" to the customer?"))return;
    setBusy(true);setNotice("");
    try{
      const {error}=await supabase.rpc("autorelief_save_part_quote",{
        p_request_id:request.id,p_part_price:partCents/100,p_delivery_fee:deliveryCents/100,
        p_expected_quote_id:request.autorelief_quote_id||null
      });
      if(error)throw error;
      setNotice("Quotation sent for customer approval.");
      await onRefresh();
    }catch(e){setNotice(e.message||"Unable to save quotation. Please refresh and try again.");}
    finally{setBusy(false);}
  }
  if(!["pending","sourcing","quoted"].includes(request.status)||request.archived_at||request.paid_at||request.payment_reference||Number(request.amount_paid||0)!==0)return null;
  return <form className="ar-quote-editor" onSubmit={save}>
    <h5>{request.status==="quoted"?"Update quotation":"Prepare quotation"}</h5>
    <small>Enter the supplier's price and delivery. AutoRelief adds its 10% service charge to the part price only.</small>
    <div className="ar-quote-inputs">
      <label className="field-label">Part price (₦)<input type="text" inputMode="decimal" required value={part} onChange={e=>setPart(e.target.value)} placeholder="45000" maxLength={13} disabled={busy}/></label>
      <label className="field-label">Delivery fee (₦)<input type="text" inputMode="decimal" required value={delivery} onChange={e=>setDelivery(e.target.value)} placeholder="3000" maxLength={13} disabled={busy}/></label>
    </div>
    {valid&&<QuotationBreakdown preview request={{autorelief_part_base_price:partCents/100,autorelief_service_fee:feeCents/100,quoted_price:(partCents+feeCents)/100,delivery_fee:deliveryCents/100}}/>}
    <button type="submit" className="btn btn-primary full-btn" disabled={busy||!valid}>{busy?"Sending…":request.status==="quoted"?"Update quotation":"Send quotation"} <ArrowRight size={17}/></button>
    {notice&&<p role="status">{notice}</p>}
  </form>;
}
// Checkout uses the preview server only; real orders never become paid during this test.
function TestPaymentPanel({request}){
  const [available,setAvailable]=useState(false);
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState("");
  const [verified,setVerified]=useState(false);
  const returned=useMemo(()=>{
    const params=new URLSearchParams(window.location.search);
    if(params.get("ar_test_request")!==request.id||params.get("ar_test_quote")!==request.autorelief_quote_id)return null;
    return {reference:params.get("ar_test_reference"),cancelled:params.get("ar_test_cancel")==="1"};
  },[request.id,request.autorelief_quote_id]);
  useEffect(()=>{
    let active=true;
    if(import.meta.env.VITE_VERCEL_ENV!=="preview")return;
    fetch("/api/paystack-test",{cache:"no-store"}).then(r=>r.ok?r.json():null)
      .then(d=>{if(active)setAvailable(d?.enabled===true);}).catch(()=>{});
    return ()=>{active=false;};
  },[]);
  async function paymentCall(action,reference){
    const {data,error}=await supabase.auth.getSession();
    if(error||!data?.session?.access_token)throw new Error("Sign in to your email account first.");
    const response=await fetch("/api/paystack-test",{
      method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+data.session.access_token},
      body:JSON.stringify({action,requestId:request.id,quoteId:request.autorelief_quote_id,reference})
    });
    const result=await response.json().catch(()=>null);
    if(!response.ok||!result||result.mode!=="test")throw new Error(result?.error||"Test checkout is not available. Please retry.");
    return result;
  }
  async function check(){
    if(!returned?.reference||busy)return;
    setBusy(true);setNotice("");setVerified(false);
    try{
      const result=await paymentCall("verify",returned.reference);
      setVerified(result.verified===true);
      setNotice(result.verified===true
        ? "Test payment verified successfully. No real money was charged; this order remains awaiting real payment."
        : "Test payment has not been confirmed. Retry verification or start another test checkout.");
    }catch(e){setNotice(e.message||"Test payment verification failed.");}
    finally{setBusy(false);}
  }
  useEffect(()=>{
    if(!available||!returned)return;
    if(returned.cancelled){setNotice("Test checkout cancelled. No real payment was made.");return;}
    if(returned.reference)void check();
    // Verify on this quote's return, then allow manual retry.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[available,returned]);
  async function start(){
    if(busy)return;
    setBusy(true);setNotice("");setVerified(false);
    try{
      const result=await paymentCall("initialize");
      const url=new URL(result.authorizationUrl);
      if(url.protocol!=="https:"||url.hostname!=="checkout.paystack.com")throw new Error("Invalid checkout link.");
      window.location.assign(url.href);
    }catch(e){setNotice(e.message||"Could not open test checkout.");setBusy(false);}
  }
  if(!available||!request.autorelief_quote_id)return null;
  return <div className="ar-approval-panel">
    <strong><ShieldCheck size={17}/> Paystack test checkout</strong>
    <p>Preview only. Use Paystack test card details, not your real card. No real order will be marked paid.</p>
    {notice&&<p role="status" style={verified?{color:"#a7e8bc"}:undefined}>{notice}</p>}
    {returned?.reference&&!verified&&!returned.cancelled&&<button type="button" className="btn btn-quiet full-btn" disabled={busy} onClick={check}>{busy?"Verifying…":"Retry test verification"}</button>}
    <button type="button" className="btn btn-primary full-btn" disabled={busy} onClick={start}>{busy?"Please wait…":"Test Pay "+quoteMoney(Number(request.quoted_price)+Number(request.delivery_fee||0))} <ArrowRight size={18}/></button>
  </div>;
}
function CustomerQuoteApproval({request,onRefresh}){
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState("");
  const total=Number(request.quoted_price)+Number(request.delivery_fee||0);
  async function approve(){
    if(busy||!request.autorelief_quote_id)return;
    if(!window.confirm("Approve "+quoteMoney(total)+"? This confirms the price only; no payment is taken."))return;
    setBusy(true);setNotice("");
    try{
      const {data,error}=await supabase.rpc("autorelief_approve_part_quote",{
        p_request_id:request.id,p_quote_id:request.autorelief_quote_id,p_expected_total:Math.round(total*100)/100
      });
      if(error||data!==true)throw error||new Error("Quotation could not be approved.");
      setNotice("Quotation approved. Awaiting payment.");
      await onRefresh();
    }catch(e){setNotice(e.message||"Unable to approve quotation. Refresh and try again.");}
    finally{setBusy(false);}
  }
  if(request.archived_at)return null;
  if(request.status==="approved")return <><div className="ar-approval-panel"><strong><CheckCircle2 size={17}/> Quotation approved · awaiting payment</strong><p>Payment is not yet confirmed. AutoRelief will provide payment instructions.</p></div><TestPaymentPanel request={request}/></>;
  if(request.status!=="quoted")return null;
  if(!request.autorelief_quote_id)return <div className="ar-approval-panel"><p>Please contact AutoRelief for an updated quotation.</p></div>;
  return <div className="ar-approval-panel">
    <strong>Ready for your approval</strong><p>Review the total of {quoteMoney(total)} before approving. No money will be collected by this button.</p>
    <button type="button" className="btn btn-primary full-btn" disabled={busy} onClick={approve}>{busy?"Approving…":"Approve quotation"} <CheckCircle2 size={18}/></button>
    {notice&&<p role="status">{notice}</p>}
  </div>;
}

function CustomerDashboard({userId,onClose}) {
  const load = React.useCallback(async () => {
    const [rescue,parts] = await Promise.all([
      supabase.from("rescue_requests").select("id,service_type,vehicle_brand,vehicle_model,vehicle_year,status,created_at").eq("user_id",userId).order("created_at",{ascending:false}),
      supabase.from("spare_parts_requests").select("id,part_name,vehicle_make,vehicle_model,vehicle_year,status,quoted_price,delivery_fee,created_at,archived_at,autorelief_part_base_price,autorelief_service_fee,autorelief_quote_id,autorelief_quote_approved_at").eq("user_id",userId).order("created_at",{ascending:false})
    ]);
    return {rescue:rescue.data || [],parts:parts.data || [],rescueError:rescue.error?.message,partsError:parts.error?.message};
  }, [userId]);
  const {data,error,loading,refresh} = useDashboardData(load);
  return <div className="ar-dashboard ar-customer">
    <DashboardHeading title="My Requests" subtitle="Track your roadside assistance and spare parts orders, every step of the way." eyebrow="CUSTOMER PORTAL" refresh={refresh} onClose={onClose}/>
    <DashboardStats data={data} kind="customer"/>
    {loading && <p>Loading requests…</p>}{error && <p role="alert">{error}</p>}
    <SectionHeading type="rescue" title="Roadside Rescue" count={data?.rescue.length}/>
    {data?.rescueError && <p role="alert">{data.rescueError}</p>}
    {data && !data.rescueError && !data.rescue.length && <p className="ar-empty"><CheckCircle2 size={20}/> No rescue requests yet.</p>}
    <div className="ar-card-grid">{data?.rescue.map(r => <article key={r.id} className="ar-request-card">
      <RequestHeader title={r.service_type} status={r.status} type="rescue"/>
      <div className="ar-details"><Detail label="Vehicle">{[r.vehicle_brand,r.vehicle_model,r.vehicle_year].filter(Boolean).join(" ")}</Detail><Detail label="Reference" wide>{r.id}</Detail></div><RequestTimeline status={r.status} steps={RESCUE_STEPS}/>
      {r.status === "awaiting_otp" && <CompletionCode requestId={r.id} requestType="rescue"/>}
      <small className="ar-date"><Clock3 size={14}/> {new Date(r.created_at).toLocaleString()}</small>
    </article>)}</div>
    <SectionHeading type="spare_parts" title="Spare Parts Orders" count={data?.parts.length}/>
    {data?.partsError && <p role="alert">{data.partsError}</p>}
    {data && !data.partsError && !data.parts.length && <p className="ar-empty"><CheckCircle2 size={20}/> No spare parts requests yet.</p>}
    <div className="ar-card-grid">{data?.parts.map(r => <article key={r.id} className="ar-request-card">
      <RequestHeader title={r.part_name} status={r.status} type="spare_parts"/>
      <div className="ar-details"><Detail label="Vehicle">{[r.vehicle_make,r.vehicle_model,r.vehicle_year].filter(Boolean).join(" ")}</Detail><Detail label="Reference" wide>{r.id}</Detail></div>
      <RequestTimeline status={r.status} steps={PART_STEPS}/>
      <QuotationBreakdown request={r}/>
      <CustomerQuoteApproval key={r.autorelief_quote_id||r.id} request={r} onRefresh={refresh}/>
      {r.status === "dispatched" && <CompletionCode requestId={r.id} requestType="spare_parts"/>}
      <small className="ar-date"><Clock3 size={14}/> {new Date(r.created_at).toLocaleString()}</small>
    </article>)}</div>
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
  return <article className="ar-request-card ar-job">
    <RequestHeader title={rescue ? request.service_type : request.part_name} status={request.status} type={type}/>
    <div className="ar-details"><Detail label="Vehicle">{[rescue ? request.vehicle_brand : request.vehicle_make,request.vehicle_model,request.vehicle_year].filter(Boolean).join(" ")}</Detail><Detail label={rescue ? "Location":"Delivery location"}>{rescue ? request.location : request.delivery_location}</Detail><Detail label="Reference" wide>{request.id}</Detail></div>
    <RequestTimeline status={request.status} steps={rescue?RESCUE_STEPS:PART_STEPS}/>
    {next && <button type="button" className="btn btn-primary" disabled={busy} onClick={advance}>{busy ? "Updating…" : NEXT_LABEL[next]}</button>}
    {canConfirm && !verified && <form onSubmit={confirm} className="ar-otp-box ar-verify"><h4><ShieldCheck size={20}/> Verify completion</h4>
      <label className="field-label">Customer's 6-digit completion code
        <input value={otp} onChange={e=>setOtp(e.target.value.replace(/\D/g,"").slice(0,6))} inputMode="numeric" autoComplete="off" maxLength={6} pattern="[0-9]{6}" required placeholder="Enter code"/>
      </label>
      <button className="btn btn-primary" disabled={busy || otp.length !== 6} type="submit">{busy ? "Verifying…" : "Verify and complete"}</button>
    </form>}
    {notice && <p role="status">{notice}</p>}
  </article>;
}

function ProviderDashboard({onClose}) {
  const [completionNotice,setCompletionNotice]=useState("");
  const load = React.useCallback(async () => {
    const [r,p] = await Promise.all([supabase.rpc("get_my_rescue_requests"),supabase.rpc("get_my_assigned_part_orders")]);
    return {rescue:Array.isArray(r.data) ? r.data : [],parts:Array.isArray(p.data) ? p.data : [],rescueError:r.error?.message,partsError:p.error?.message};
  }, []);
  const {data,error,loading,refresh}=useDashboardData(load);
  return <div className="ar-dashboard ar-provider">
    <DashboardHeading title="Provider Dashboard" subtitle="Manage assigned jobs, update service progress and verify completed work." eyebrow="PROVIDER PORTAL" refresh={refresh} onClose={onClose}/>
    <DashboardStats data={data} kind="provider"/>
    {completionNotice && <div role="status" className="ar-alert ar-alert-success"><CheckCircle2 size={22}/>{completionNotice}</div>}
    {loading && <p>Loading assigned jobs…</p>}{error && <p role="alert">{error}</p>}
    <SectionHeading type="rescue" title="Assigned rescue jobs" count={data?.rescue.length}/>{data?.rescueError && <p role="alert">{data.rescueError}</p>}
    {data && !data.rescueError && !data.rescue.length && <p className="ar-empty"><CheckCircle2 size={20}/> No active rescue assignments.</p>}
    <div className="ar-card-grid">{data?.rescue.map(r=><ProviderJob key={r.id} request={r} type="rescue" onRefresh={refresh} onVerified={setCompletionNotice}/>)}</div>
    <SectionHeading type="spare_parts" title="Spare Parts Deliveries" count={data?.parts.length}/>{data?.partsError && <p role="alert">{data.partsError}</p>}
    {data && !data.partsError && !data.parts.length && <p className="ar-empty"><CheckCircle2 size={20}/> No active parts deliveries.</p>}
    <div className="ar-card-grid">{data?.parts.map(r=><ProviderJob key={r.id} request={r} type="spare_parts" onRefresh={refresh} onVerified={setCompletionNotice}/>)}</div>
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
  return <div className="ar-management">
    <Detail label="Assigned provider">{assigned?.business_name || (request.provider_id ? request.provider_id : "Not yet assigned")}</Detail>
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
      {terminal && (rescue || (request.status==="cancelled" && !request.paid_at && !request.payment_reference && !Number(request.amount_paid || 0))) && <button type="button" className="btn ar-danger" disabled={busy} onClick={()=>change("delete",null,"Permanently delete this request? This cannot be undone.")}>Delete request</button>}
    </div>
    {notice && <p role="status">{notice}</p>}
  </div>;
}

function ProviderApplicationForm({session,isProvider,onAccount}) {
  const uid=session?.user?.is_anonymous?null:session?.user?.id;
  const [application,setApplication]=useState(null);
  const [loading,setLoading]=useState(Boolean(uid));
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState("");
  const [loadError,setLoadError]=useState(false);
  const [reload,setReload]=useState(0);
  useEffect(()=>{
    if(!uid||!supabase){setLoading(false);return;}
    let active=true;setLoading(true);setLoadError(false);setNotice("");
    supabase.from("autorelief_provider_applications").select("status,provider_type,created_at").eq("user_id",uid).maybeSingle().then(({data,error})=>{
      if(!active)return;
      if(error){setLoadError(true);setNotice("We could not load your application. Try again.");}
      else setApplication(data);
      setLoading(false);
    }).catch(()=>{if(active){setLoading(false);setLoadError(true);setNotice("Connection failed. Please try again.");}});
    return()=>{active=false;};
  },[uid,reload]);
  async function submit(e){
    e.preventDefault();if(busy||!uid||!supabase||application||loadError||loading||isProvider)return;
    const form=new FormData(e.currentTarget);
    const fields={full_name:String(form.get("full_name")||"").trim(),business_name:String(form.get("business_name")||"").trim(),phone:String(form.get("phone")||"").trim(),provider_type:String(form.get("provider_type")||""),service_area:String(form.get("service_area")||"").trim()};
    if(!fields.full_name||!fields.business_name||!fields.service_area||!PROVIDER_CRAFTS.includes(fields.provider_type)||!/^\+?[0-9 ()-]{7,22}$/.test(fields.phone)||(fields.phone.replace(/\D/g,"").length<7||fields.phone.replace(/\D/g,"").length>15)){setNotice("Enter your name, business name, valid phone number, craft and service area.");return;}
    setBusy(true);setNotice("");
    try{
      const {data,error}=await supabase.from("autorelief_provider_applications").insert({...fields,user_id:uid}).select("status,provider_type,created_at").single();
      if(error){if(error.code==="23505"){setReload(v=>v+1);return;}throw error;}
      setApplication(data);setNotice("Application received. AutoRelief will review your details before you can accept jobs.");
    }catch(e){setNotice("Unable to submit your application. Refresh and try again.");}
    finally{setBusy(false);}
  }
  return <form className="provider-form ar-provider-application" id="provider-form" onSubmit={submit}>
    <div className="form-title"><span className="service-icon"><UserRound/></span><div><span className="ar-kicker">PROVIDER NETWORK</span><h3>Become a provider</h3><small>Mechanics, towing and spare parts suppliers</small></div></div>
    {!supabase?<p role="alert">Registration service is not configured.</p>:!uid?<><p>Create an account or sign in first. Your application will be linked to that account.</p><div className="ar-rescue-tools"><button type="button" onClick={()=>onAccount("register")}>Create account</button><button type="button" onClick={()=>onAccount("login")}>Log in</button></div></>:isProvider?<p className="ar-application-status"><CheckCircle2 size={18}/> Your account is already linked to a provider. Open your Provider Dashboard.</p>:loading?<p role="status">Checking application…</p>:loadError?<button className="btn btn-quiet" type="button" onClick={()=>setReload(v=>v+1)}>Retry</button>:application?<div className="ar-application-status"><ShieldCheck size={25}/><div><strong>{application.status==="pending"?"Application received":application.status.replaceAll("_"," ")}</strong><p>{application.provider_type} · {application.status==="pending"?"Pending verification. You cannot accept jobs until your provider account is linked and verified.":"Contact AutoRelief about your application status."}</p></div></div>:<>
      <label className="field-label">Full name<input name="full_name" required maxLength={120} autoComplete="name" placeholder="Your full name"/></label>
      <label className="field-label">Business name<input name="business_name" required maxLength={150} placeholder="Business or trading name"/></label>
      <label className="field-label">Phone number<input name="phone" required type="tel" autoComplete="tel" maxLength={22} placeholder="+234…"/></label>
      <label className="field-label">Your craft<select name="provider_type" required defaultValue=""><option value="" disabled>Select your speciality</option>{PROVIDER_CRAFTS.map(c=><option key={c}>{c}</option>)}</select></label>
      <label className="field-label">Area you serve<input name="service_area" required maxLength={160} placeholder="e.g. Gbagada, Lagos"/></label>
      <button className="btn btn-primary full-btn" disabled={busy} type="submit">{busy?"Submitting…":"Submit application"} <ArrowRight size={17}/></button>
    </>}
    {notice&&<p className="ar-rescue-feedback" role="status">{notice}</p>}
    <small className="form-foot">Applications are private. Identity and credentials must be verified by AutoRelief before assignment.</small>
  </form>;
}

function AdminDashboard({onClose}) {
  const load=React.useCallback(async()=>{
    const [r,p,v,a]=await Promise.all([
      supabase.from("rescue_requests").select("*").is("archived_at",null).order("created_at",{ascending:false}),
      supabase.from("spare_parts_requests").select("*").is("archived_at",null).order("created_at",{ascending:false}),
      supabase.from("providers").select("id,business_name,provider_type,user_id,is_verified,is_available"),
      supabase.from("autorelief_provider_applications").select("user_id,full_name,business_name,phone,provider_type,service_area,status,created_at").order("created_at",{ascending:false})
    ]);
    return {rescue:r.data || [],parts:p.data || [],providers:v.data || [],rescueError:r.error?.message,partsError:p.error?.message,providersError:v.error?.message,applications:a.data||[],applicationsError:a.error?.message};
  },[]);
  const {data,error,loading,refresh}=useDashboardData(load);
  async function viewPhoto(path) {
    const {data,error}=await supabase.storage.from("spare-parts-photos").createSignedUrl(path,60);
    if (error || !data?.signedUrl) {alert("Unable to open photo");return;}
    window.open(data.signedUrl,"_blank","noopener,noreferrer");
  }
  return <div className="ar-dashboard ar-admin">
    <DashboardHeading title="AutoRelief Admin Dashboard" subtitle="Assign verified providers, monitor jobs and manage requests. Completion requires customer confirmation." eyebrow="OPERATIONS CENTRE" refresh={refresh} onClose={onClose}/>
    <DashboardStats data={data} kind="admin"/>
    {loading && <p>Loading dashboard…</p>}{error && <p role="alert">{error}</p>}{data?.providersError && <p role="alert">Provider list: {data.providersError}</p>}
    <SectionHeading type="rescue" title="Provider applications" count={data?.applications?.length}/>
    {data?.applicationsError ? <p role="alert">Unable to load provider applications. Confirm the registration database is installed.</p> : data?.applications?.length===0?<p className="ar-empty">No provider applications yet.</p>:null}
    <div className="ar-card-grid">{data?.applications?.map(a=><article key={a.user_id} className="ar-request-card"><div className="ar-card-head"><span className="ar-card-icon"><UserRound size={23}/></span><div className="ar-card-title"><span className="ar-kicker">PROVIDER APPLICATION</span><h4>{a.business_name}</h4></div><StatusBadge status={a.status}/></div><div className="ar-details"><Detail label="Applicant">{a.full_name}</Detail><Detail label="Craft">{a.provider_type}</Detail><Detail label="Phone">{a.phone}</Detail><Detail label="Service area">{a.service_area}</Detail><Detail label="Account ID" wide>{a.user_id}</Detail></div><p>Review identity and credentials, then link and verify this account in the provider database. Application alone does not grant access to jobs.</p><small className="ar-date"><Clock3 size={14}/> {new Date(a.created_at).toLocaleString()}</small></article>)}</div>
    <SectionHeading type="rescue" title="Roadside rescue requests" count={data?.rescue.length}/>{data?.rescueError && <p role="alert">{data.rescueError}</p>}
    <div className="ar-card-grid">{data?.rescue.map(r=><article key={r.id} className="ar-request-card">
      <RequestHeader title={r.service_type} status={r.status} type="rescue"/>
      <div className="ar-details"><Detail label="Vehicle">{[r.vehicle_brand,r.vehicle_model,r.vehicle_year].filter(Boolean).join(" ")}</Detail><Detail label="Location">{r.location}</Detail><Detail label="Phone">{r.customer_phone}</Detail><Detail label="Reference" wide>{r.id}</Detail></div>
      <RequestTimeline status={r.status} steps={RESCUE_STEPS}/>
      <AdminControls request={r} type="rescue" providers={data.providers} onRefresh={refresh}/>
      <small className="ar-date"><Clock3 size={14}/> {new Date(r.created_at).toLocaleString()}</small>
    </article>)}</div>
    <SectionHeading type="spare_parts" title="Spare parts requests" count={data?.parts.length}/>{data?.partsError && <p role="alert">{data.partsError}</p>}
    <div className="ar-card-grid">{data?.parts.map(r=><article key={r.id} className="ar-request-card">
      <RequestHeader title={r.part_name} status={r.status} type="spare_parts"/>
      <div className="ar-details"><Detail label="Vehicle">{[r.vehicle_make,r.vehicle_model,r.vehicle_year].filter(Boolean).join(" ")}</Detail><Detail label="Delivery location">{r.delivery_location}</Detail><Detail label="Phone">{r.phone_number}</Detail><Detail label="Description">{r.description || "Not provided"}</Detail><Detail label="Reference" wide>{r.id}</Detail></div>
      <QuotationBreakdown request={r}/>
      <AdminQuoteEditor key={r.autorelief_quote_id||r.id} request={r} onRefresh={refresh}/>
      {r.photo_path && <button type="button" className="btn btn-quiet ar-photo-button" onClick={()=>viewPhoto(r.photo_path)}><PackageSearch size={20}/> View uploaded photo</button>}
      <RequestTimeline status={r.status} steps={PART_STEPS}/>
      <AdminControls request={r} type="spare_parts" providers={data.providers} onRefresh={refresh}/>
      <small className="ar-date"><Clock3 size={14}/> {new Date(r.created_at).toLocaleString()}</small>
    </article>)}</div>
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, setLocation] = useState(null);
  const [locationLabel, setLocationLabel] = useState("Location not captured yet");
  const [locating, setLocating] = useState(false);
  const [sosState, setSosState] = useState("idle");
  const [voiceState,setVoiceState] = useState("idle");
  const [voiceNotice,setVoiceNotice] = useState("");
  const voiceRef=useRef(null);
  const voiceTimer=useRef(null);
  const startSOSRef=useRef(null);
  const [smsPreview,setSmsPreview]=useState(false);
  const [smsFeedback,setSmsFeedback]=useState("");
  useEffect(()=>()=>{clearTimeout(voiceTimer.current);const r=voiceRef.current;voiceRef.current=null;if(r)try{r.abort();}catch{}},[]);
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
        const testReturn=import.meta.env.VITE_VERCEL_ENV==="preview"&&new URLSearchParams(window.location.search).has("ar_test_request");
        setDashboard(identity&&testReturn?"customer":"");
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
      setNotice("GPS is unavailable in this browser. Try another device or describe your location in the SMS preview.");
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
    if (sosState !== "idle") return;
    stopVoiceSOS();
    setSmsPreview(false);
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
      setNotice("We could not confirm submission online. Check My Requests before trying again. If you need urgent help, contact a trusted local emergency service.");
    }
  }

  const smsBody = `AUTORELIEF SOS. I need roadside assistance. Issue: ${issue === "Other" ? description || "Not provided" : issue}. Vehicle: ${vehicle || "Not provided"}. Location: ${location ? location.lat + ", " + location.lng : "GPS unavailable — please add location manually"}. Phone: ${phone || "Not provided"}.`;
  const copySMS = async () => {
    try { await navigator.clipboard.writeText(smsBody); setSmsFeedback("Message copied. Share it with a trusted contact or the configured dispatch number."); }
    catch { setSmsFeedback("Select and copy the message manually."); }
  };
  const stopVoiceSOS = (message = "") => {
    clearTimeout(voiceTimer.current);
    const r=voiceRef.current; voiceRef.current=null;
    if(r)try{r.abort();}catch{}
    setVoiceState("idle");
    if(message)setVoiceNotice(message);
    else setVoiceNotice("");
  };
  startSOSRef.current=startSOS;
  const startVoiceSOS = () => {
    if (voiceRef.current || sosState !== "idle") return;
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech) {setVoiceNotice("Voice activation is not supported in this browser. Use Request roadside help instead.");return;}
    setSmsPreview(false);
    let r;
    try{
      r=new Speech(); voiceRef.current=r;
      r.lang="en-NG";r.continuous=false;r.interimResults=false;r.maxAlternatives=1;
      setVoiceState("starting");setVoiceNotice("Allow microphone access if asked. Voice activation may require internet access.");
      r.onstart=()=>{if(voiceRef.current===r){setVoiceState("listening");setVoiceNotice("Listening… say Help or Emergency clearly.");}};
      r.onresult=e=>{
        if(voiceRef.current!==r)return;
        const spoken=(e.results?.[0]?.[0]?.transcript||"").toLowerCase().trim().replace(/[.!?]+$/g,"");
        if (["help","help me","emergency"].includes(spoken)) {
          stopVoiceSOS();
          startSOSRef.current?.();
        } else stopVoiceSOS("Command not recognized. Try again or use the request button.");
      };
      r.onerror=e=>{
        if(voiceRef.current!==r)return;
        const messages={
          "not-allowed":"Microphone permission denied. Allow microphone access in browser settings, or use the request button.",
          "service-not-allowed":"Voice recognition is unavailable. Use the request button.",
          "no-speech":"No speech detected. Try again or use the request button.",
          "audio-capture":"No accessible microphone. Use the request button.",
          "network":"Voice recognition needs a working connection. Use the request button."
        };
        stopVoiceSOS(messages[e.error]||"Voice recognition stopped. Use the request button.");
      };
      r.onend=()=>{if(voiceRef.current===r)stopVoiceSOS("Listening ended without a command. Try again or use the request button.");};
      voiceTimer.current=setTimeout(()=>{if(voiceRef.current===r)stopVoiceSOS("Voice activation timed out. Try again or use the request button.");},15000);
      r.start();
    }catch{stopVoiceSOS("Voice recognition could not start. Use the request button.");}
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
      <style>{PREMIUM_CSS + RESCUE_AND_APPLICATION_CSS + QUOTE_CSS}</style>
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><Zap size={21} fill="currentColor"/></span><span>Auto<span>Relief</span><small>ROAD SUPPORT, REIMAGINED</small></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#services" onClick={() => setMenuOpen(false)}>Our services</a>
          <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#providers" onClick={() => setMenuOpen(false)}>For providers</a>
          <a href="#safety" onClick={() => setMenuOpen(false)}>Safety</a>
        </nav>
        <div className="nav-actions"><a className="nav-call" href="#rescue"><Phone size={15}/> Get support</a><button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button></div>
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
        ? "Create AutoRelief account"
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
          <div className="rescue-copy"><div className="eyebrow light-eyebrow">NEED HELP RIGHT NOW?</div><h2>One tap to start.<br/><em>Help without the hassle.</em></h2><p>Share your location, tell us what happened and send a request. A real dispatcher should review and coordinate the response.</p><ul className="rescue-points"><li><CheckCircle2/> GPS location attached to your request</li><li><CheckCircle2/> Five-second cancellation window</li><li><CheckCircle2/> Prepare an SMS if mobile data fails</li></ul><div className="rescue-note"><AlertTriangle size={16}/> This prototype is not connected to a live dispatch centre. Do not rely on it for emergencies.</div></div>
          <div className="sos-panel ar-rescue-panel">
            <div className="panel-heading"><div><span className="panel-kicker">ROADSIDE ASSISTANCE</span><h3>Request roadside help</h3></div><span className="secure-pill"><ShieldCheck size={14}/> Secure flow</span></div>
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
             sosState === "sent" ? <div className="sent-state"><CheckCircle2 size={22}/><span><b>Request recorded</b><small>Reference: {requestId} · {supabase ? "Awaiting dispatcher confirmation" : "Local demo only; no help dispatched"}</small></span></div> :
             <button className="sos-button" onClick={startSOS} disabled={sosState==="sending"}><span className="sos-pulse"></span><span>{sosState==="sending" ? "Sending request…" : "Request roadside help"}</span><ArrowRight size={18}/></button>}
            <div className="ar-rescue-tools">
              <button type="button" onClick={()=>{stopVoiceSOS();setSmsFeedback("");setSmsPreview(v=>!v);}} aria-expanded={smsPreview} disabled={sosState!=="idle"}><Phone size={19}/><span><strong>SMS fallback</strong><small>Preview and copy</small></span></button>
              <button type="button" onClick={()=>voiceState==="idle"?startVoiceSOS():stopVoiceSOS("Voice activation cancelled.")} disabled={sosState!=="idle"}><Mic size={19}/><span><strong>{voiceState==="idle"?"Voice activation":"Stop listening"}</strong><small>{voiceState==="starting"?"Waiting for microphone":voiceState==="listening"?"Listening…":"Say “Help”"}</small></span></button>
            </div>
            {voiceNotice && <p className="ar-rescue-feedback" role="status">{voiceNotice}</p>}
            {smsPreview && <div className="ar-sms-preview">
              <h4>Prepare your SMS</h4>
              <p>{smsNumber ? "Dispatch number: "+smsNumber : "AutoRelief has not configured an SMS dispatch number yet. You can copy this message and share it with a trusted contact."}</p>
              <textarea aria-label="SMS message preview" readOnly value={smsBody} rows={5}/>
              <p>On a phone, your messaging app may open. Review the message and send it yourself. This does not confirm an AutoRelief request.</p>
              <div className="ar-rescue-tools"><button type="button" onClick={copySMS}>Copy message</button>{smsNumber && <a href={`sms:${smsNumber}?body=${encodeURIComponent(smsBody)}`}>Open SMS app</a>}</div>
              {smsFeedback && <p role="status">{smsFeedback}</p>}
            </div>}
            <p className="tiny-disclaimer">A voice command starts the same five-second countdown only when the required details are ready. No microphone access is needed for the normal request button.</p>
          </div>
        </section>

        <section className="section how-section" id="how"><div className="section-head"><div><div className="eyebrow dark-eyebrow">NO LONG FORMS. NO GUESSWORK.</div><h2>Help, in <em>three steps.</em></h2></div><p>Designed for stressful roadside moments, with clear actions and as little typing as possible.</p></div>
          <div className="steps"><div className="step"><span>01</span><div className="step-icon"><LocateFixed/></div><h3>Share your location</h3><p>Tap once to capture your GPS coordinates. You can also use the SMS fallback.</p></div><div className="step"><span>02</span><div className="step-icon"><AlertTriangle/></div><h3>Tell us what happened</h3><p>Choose the issue, add your vehicle details if you can, then send your request.</p></div><div className="step"><span>03</span><div className="step-icon"><Truck/></div><h3>Dispatcher coordinates help</h3><p>A human dispatcher reviews the request and assigns an available, suitable provider.</p></div></div>
        </section>

        <section className="provider-section" id="providers"><div className="provider-copy"><div className="eyebrow light-eyebrow">FOR THE PEOPLE WHO KEEP LAGOS MOVING</div><h2>Are you a mechanic,<br/>tow operator or parts<br/><em>specialist?</em></h2><p>Join the AutoRelief provider network. Register your craft, service area and availability so drivers can find the right help.</p><a className="btn btn-light" href="#provider-form">Become a provider <ArrowRight size={17}/></a></div>
          <ProviderApplicationForm key={accountId || "guest"} session={session} isProvider={isProvider} onAccount={mode=>{setAccountMode(mode);document.getElementById("account")?.scrollIntoView({behavior:"smooth"});}}/>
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
  <section className="section ar-parts-section">
    <form
      className="ar-parts-form"
    onSubmit={submitPartRequest}
    >
      <div className="ar-form-heading"><span className="ar-card-icon"><PackageSearch size={28}/></span><div><span className="ar-kicker">PART FINDER</span><h2>Request a Spare Part</h2><p>Tell us what you need. We'll track it down.</p></div></div>

      <label htmlFor="ar-part-brand">Vehicle Make</label>
      <input id="ar-part-brand" list="ar-part-makes"
        value={partBrand}
        onChange={(e) => setPartBrand(e.target.value)}
        placeholder="Select or enter make"
        required
      />
      <datalist id="ar-part-makes">{Object.keys(models).sort().map(make=><option key={make} value={make}/>)}</datalist>

      <label htmlFor="ar-part-model">Vehicle Model</label>
      <input id="ar-part-model"
        value={partModel}
        onChange={(e) => setPartModel(e.target.value)}
        placeholder="e.g. Camry"
        required
      />

      <label htmlFor="ar-part-year">Year of Manufacture</label>
      <select id="ar-part-year"
        value={partYear}
        onChange={(e) => setPartYear(e.target.value)}
        required
      >
        <option value="">Select year</option>
        {Array.from({length: 47}, (_, i) => 2026 - i).map(y => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>

      <label htmlFor="ar-part-name">Spare Part Needed</label>
      <input id="ar-part-name"
        value={partName}
        onChange={(e) => setPartName(e.target.value)}
        placeholder="e.g. Front brake pads"
        required
      />

      <label htmlFor="ar-part-description">Additional Description (Optional)</label>
<textarea id="ar-part-description"
  value={partDescription}
  onChange={(e) => setPartDescription(e.target.value)}
  placeholder="Tell us more about the part"
  rows={4}

/>

<label className="ar-upload" htmlFor="ar-part-photo">
  <PackageSearch size={31}/><strong>Upload part photo (optional)</strong><span>Choose an image · maximum 5 MB</span>
  <input id="ar-part-photo" type="file" accept="image/*" onChange={(e) => setPartPhoto(e.target.files[0] || null)}/>
</label>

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

      <label htmlFor="ar-part-location">Delivery Location</label>
      <input id="ar-part-location"
        value={partLocation}
        onChange={(e) => setPartLocation(e.target.value)}
        placeholder="Enter your location"
        required
      />

      <label htmlFor="ar-part-phone">Phone Number</label>
      <input id="ar-part-phone"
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
