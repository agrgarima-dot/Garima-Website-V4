import { useState, useEffect } from "react";

// ─── DESIGN TOKENS ─────────────────────────────────────────────────────────
const C = {
  bg:     "#060B18",
  bg2:    "#0A1128",
  bg3:    "#0F1A38",
  card:   "rgba(255,255,255,0.04)",
  border: "rgba(255,255,255,0.08)",
  text:   "#EEF2FF",
  muted:  "#6B7DB3",
  dim:    "#2D3F6B",
  blue:   "#4F8EF7",
  purple: "#A78BFA",
  teal:   "#2DD4BF",
  pink:   "#F472B6",
  amber:  "#FBBF24",
  indigo: "#818CF8",
  green:  "#10B981",
  grad1:  "linear-gradient(135deg, #4F8EF7, #A78BFA)",
  grad2:  "linear-gradient(135deg, #2DD4BF, #4F8EF7)",
  grad3:  "linear-gradient(135deg, #F472B6, #A78BFA)",
  grad4:  "linear-gradient(135deg, #FBBF24, #F472B6)",
};

const FD = "'Plus Jakarta Sans', 'DM Sans', sans-serif";
const FB = "'DM Sans', 'Plus Jakarta Sans', sans-serif";
const FM = "'DM Mono', monospace";

// ─── CALCULATOR DATA ────────────────────────────────────────────────────────
const INDUSTRIES = {
  "SaaS / Tech":           { rev:[6,12],    ebitda:[18,35], gp:1.4 },
  "Fintech":               { rev:[5,10],    ebitda:[15,28], gp:1.3 },
  "E-commerce":            { rev:[1.5,3.5], ebitda:[10,18], gp:1.2 },
  "Manufacturing":         { rev:[0.8,1.8], ebitda:[6,12],  gp:1.0 },
  "Healthcare":            { rev:[2,5],     ebitda:[12,22], gp:1.2 },
  "Real Estate":           { rev:[1.2,2.5], ebitda:[8,14],  gp:1.0 },
  "FMCG / Retail":         { rev:[1,2.5],   ebitda:[8,15],  gp:1.1 },
  "Professional Services": { rev:[1.5,3],   ebitda:[8,14],  gp:1.1 },
  "Media / Content":       { rev:[2,5],     ebitda:[10,20], gp:1.2 },
  "Infra / Logistics":     { rev:[1,2.2],   ebitda:[7,13],  gp:1.0 },
};
const STAGES = {
  "Pre-revenue / Idea":       0.3,
  "Early Revenue (<₹1 Cr)":  0.6,
  "Growth Stage (₹1–10 Cr)": 1.0,
  "Scale Stage (₹10–50 Cr)": 1.2,
  "Established (₹50 Cr+)":   1.1,
};
const GROWTH = {
  "Declining (<0%)":   0.6,
  "Flat (0–10%)":      0.85,
  "Moderate (10–30%)": 1.0,
  "Strong (30–60%)":   1.25,
  "Hyper (60%+)":      1.5,
};

const fmtCr = v => v >= 100 ? `₹${(v/100).toFixed(1)} Cr` : v >= 1 ? `₹${v.toFixed(1)} Cr` : `₹${(v*100).toFixed(0)} L`;

// ─── SHARED UI ──────────────────────────────────────────────────────────────
const Tag = ({ children, color = C.blue }) => (
  <span style={{ display:"inline-block", padding:"4px 14px", borderRadius:100, background:`${color}18`, border:`1px solid ${color}35`, fontSize:11, fontWeight:700, color, letterSpacing:"0.07em", textTransform:"uppercase", fontFamily:FB }}>
    {children}
  </span>
);

const Input = ({ value, onChange, placeholder, type = "text" }) => (
  <input value={value} onChange={onChange} placeholder={placeholder} type={type}
    style={{ width:"100%", padding:"11px 15px", borderRadius:10, border:`1.5px solid ${C.border}`, background:"rgba(79,142,247,0.04)", color:C.text, fontSize:14, fontFamily:FB, outline:"none", boxSizing:"border-box", transition:"border-color 0.2s" }}
    onFocus={e => e.target.style.borderColor = C.blue}
    onBlur={e  => e.target.style.borderColor = C.border}
  />
);

const Label = ({ children }) => (
  <div style={{ fontSize:10, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:"0.09em", marginBottom:8, fontFamily:FB }}>{children}</div>
);

const Chip = ({ active, onClick, children, color = C.blue }) => (
  <button onClick={onClick} style={{ padding:"8px 13px", borderRadius:8, border:"none", cursor:"pointer", fontFamily:FB, fontSize:12, fontWeight:600, textAlign:"left", transition:"all 0.15s", background:active?`${color}20`:C.card, color:active?color:C.muted, outline:`1.5px solid ${active?color:C.border}` }}>
    {children}
  </button>
);

const Pill = ({ active, onClick, children, color = C.blue }) => (
  <button onClick={onClick} style={{ padding:"7px 14px", borderRadius:100, border:"none", cursor:"pointer", fontFamily:FB, fontSize:12, fontWeight:700, transition:"all 0.15s", background:active?`${color}20`:"transparent", color:active?color:C.muted, outline:`1.5px solid ${active?color:C.border}` }}>
    {children}
  </button>
);

// ─── LOGO ───────────────────────────────────────────────────────────────────
const Logo = ({ size = 32 }) => (
  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#4F8EF7"/><stop offset="1" stopColor="#A78BFA"/>
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#lg)"/>
      <rect x="8"  y="24" width="5" height="10" rx="2" fill="white" opacity="0.5"/>
      <rect x="15" y="18" width="5" height="16" rx="2" fill="white" opacity="0.75"/>
      <rect x="22" y="11" width="5" height="23" rx="2" fill="white"/>
      <polyline points="29,8 35,8 35,14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <line x1="22" y1="17" x2="35" y2="8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    </svg>
    <div style={{ lineHeight:1 }}>
      <div style={{ fontFamily:FD, fontWeight:800, fontSize:size * 0.65, color:C.text, letterSpacing:"-0.025em" }}>Finzzup</div>
      {size > 26 && <div style={{ fontFamily:FB, fontSize:9, color:C.muted, letterSpacing:"0.07em", marginTop:2 }}>KNOW WHAT'S UP</div>}
    </div>
  </div>
);

// ─── NAV ────────────────────────────────────────────────────────────────────
function Nav({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { id:"calculator", label:"Calculator" },
    { id:"cases",      label:"Case Studies" },
    { id:"blog",       label:"Insights" },
    { id:"contact",    label:"Contact" },
  ];

  return (
    <>
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:200, background:scrolled?"rgba(6,11,24,0.94)":"transparent", backdropFilter:scrolled?"blur(24px)":"none", borderBottom:scrolled?`1px solid ${C.border}`:"none", transition:"all 0.3s" }}>
        <div style={{ maxWidth:1140, margin:"0 auto", padding:"0 28px", height:66, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <button onClick={()=>setPage("home")} style={{ background:"none", border:"none", cursor:"pointer", padding:0 }}>
            <Logo size={30}/>
          </button>
          <div className="desk-nav" style={{ display:"flex", alignItems:"center", gap:2 }}>
            {links.map(l => (
              <button key={l.id} onClick={()=>setPage(l.id)} style={{ background:"none", border:"none", cursor:"pointer", padding:"8px 15px", borderRadius:8, fontSize:14, fontWeight:500, fontFamily:FB, color:page===l.id?C.blue:C.muted, borderBottom:`2px solid ${page===l.id?C.blue:"transparent"}`, transition:"all 0.2s" }}>
                {l.label}
              </button>
            ))}
            <button onClick={()=>window.open("https://garima-portal.vercel.app","_blank")} style={{ marginLeft:14, padding:"9px 22px", borderRadius:100, background:C.grad1, border:"none", cursor:"pointer", fontSize:13, fontWeight:700, color:"white", fontFamily:FB, boxShadow:"0 4px 20px rgba(79,142,247,0.3)" }}>
              Client Portal →
            </button>
          </div>
          <button className="hamb" onClick={()=>setOpen(o=>!o)} style={{ background:"none", border:"none", cursor:"pointer", display:"none", padding:4 }}>
            {[0,1,2].map(i => <div key={i} style={{ width:22, height:2, background:C.muted, borderRadius:2, marginBottom:i<2?5:0 }}/>)}
          </button>
        </div>
      </nav>

      {open && (
        <div style={{ position:"fixed", top:66, left:0, right:0, zIndex:199, background:"rgba(6,11,24,0.98)", backdropFilter:"blur(20px)", borderBottom:`1px solid ${C.border}`, padding:"16px 28px 24px" }}>
          {links.map(l => (
            <button key={l.id} onClick={()=>{setPage(l.id);setOpen(false);}} style={{ display:"block", width:"100%", textAlign:"left", background:"none", border:"none", cursor:"pointer", padding:"13px 0", fontSize:15, fontWeight:500, fontFamily:FB, color:C.muted, borderBottom:`1px solid ${C.border}` }}>
              {l.label}
            </button>
          ))}
          <button onClick={()=>window.open("https://garima-portal.vercel.app","_blank")} style={{ marginTop:16, width:"100%", padding:13, borderRadius:12, background:C.grad1, border:"none", cursor:"pointer", fontSize:14, fontWeight:700, color:"white", fontFamily:FB }}>
            Client Portal →
          </button>
        </div>
      )}

      <style>{`
        @media(max-width:640px){.desk-nav{display:none!important}.hamb{display:block!important}}
        @media(min-width:641px){.hamb{display:none!important}}
        *{box-sizing:border-box;margin:0;padding:0}
        body{background:${C.bg};color:${C.text};font-family:${FB};}
        ::selection{background:${C.blue}40;color:${C.text}}
        input[type=number]::-webkit-inner-spin-button{opacity:0.3}
        a{text-decoration:none;color:inherit}
        button{cursor:pointer}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .fu{animation:fadeUp 0.7s ease both}
        .fu1{animation-delay:0.08s}.fu2{animation-delay:0.18s}.fu3{animation-delay:0.3s}.fu4{animation-delay:0.44s}
      `}</style>
    </>
  );
}

// ─── HOME ────────────────────────────────────────────────────────────────────
function Home({ setPage }) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick(n => (n + 1) % 3), 2600);
    return () => clearInterval(t);
  }, []);

  const rotating = [
    { text: "Know your valuation.",    color: C.blue   },
    { text: "Know your cash runway.",  color: C.purple },
    { text: "Know your next move.",    color: C.teal   },
  ];

  const services = [
    { icon:"📊", grad:C.grad1, tag:"Valuation",      title:"IBBI-Certified Valuations",    desc:"DCF and NAV reports for Section 56, FEMA, ESOP, NCLT, Ind AS 36. Legally defensible. Delivered in 5–7 days." },
    { icon:"🧠", grad:C.grad2, tag:"Fractional CFO", title:"Fractional CFO",               desc:"Monthly financial clarity for SMEs — MIS, cash flow forecasts, board packs, and strategic advisory without the full-time cost." },
    { icon:"⚖️", grad:C.grad3, tag:"Ind AS",         title:"Ind AS Advisory",              desc:"Impairment testing (Ind AS 36), purchase price allocation, and financial instrument valuations for listed entities." },
    { icon:"🌍", grad:C.grad4, tag:"Gulf & FEMA",    title:"Gulf & FEMA Compliance",       desc:"Cross-border investment valuations for NRI founders and India-Gulf structures. RBI-compliant from the start." },
  ];

  const stats = [
    { n:"₹2,100 Cr+", l:"Largest valuation",  c:C.blue   },
    { n:"150+",        l:"Reports delivered",  c:C.purple },
    { n:"5–7 days",    l:"Avg turnaround",     c:C.teal   },
    { n:"Big 4",       l:"Pedigree",           c:C.pink   },
  ];

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{ minHeight:"100vh", display:"flex", alignItems:"center", position:"relative", overflow:"hidden", padding:"130px 28px 100px" }}>
        {/* Bg atmosphere */}
        <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse 70% 80% at 10% 50%, rgba(79,142,247,0.13) 0%, transparent 65%)`, pointerEvents:"none" }}/>
        <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse 55% 60% at 90% 20%, rgba(167,139,250,0.1) 0%, transparent 65%)`, pointerEvents:"none" }}/>
        <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse 45% 45% at 55% 85%, rgba(45,212,191,0.06) 0%, transparent 60%)`, pointerEvents:"none" }}/>
        {/* Subtle grid */}
        <div style={{ position:"absolute", inset:0, backgroundImage:`linear-gradient(rgba(79,142,247,0.035) 1px, transparent 1px),linear-gradient(90deg,rgba(79,142,247,0.035) 1px,transparent 1px)`, backgroundSize:"64px 64px", pointerEvents:"none" }}/>

        <div style={{ maxWidth:1140, margin:"0 auto", width:"100%" }}>
          {/* Eyebrow pill */}
          <div className="fu" style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"6px 16px", borderRadius:100, background:`${C.blue}12`, border:`1px solid ${C.blue}28`, marginBottom:30 }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:C.teal, boxShadow:`0 0 8px ${C.teal}`, display:"inline-block" }}/>
            <span style={{ fontSize:12, fontWeight:600, color:C.blue, fontFamily:FB, letterSpacing:"0.05em" }}>GARIMA AGARWAL · CA · IBBI REGISTERED VALUER</span>
          </div>

          {/* Brand name large */}
          <div className="fu fu1">
            <h1 style={{ fontFamily:FD, fontWeight:800, fontSize:"clamp(52px,9vw,110px)", lineHeight:0.95, letterSpacing:"-0.03em", color:C.text, marginBottom:10 }}>
              Finzzup<span style={{ background:C.grad1, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>.</span>
            </h1>
          </div>

          {/* Tagline */}
          <div className="fu fu2" style={{ marginBottom:10 }}>
            <p style={{ fontFamily:FD, fontWeight:700, fontSize:"clamp(18px,3.5vw,38px)", color:C.muted, letterSpacing:"-0.01em", lineHeight:1.2 }}>
              Know what's up with your finances.
            </p>
          </div>

          {/* Rotating line */}
          <div className="fu fu2" style={{ marginBottom:36 }}>
            <div style={{ fontSize:"clamp(14px,2vw,22px)", fontWeight:500, fontFamily:FB, color:C.dim, display:"flex", alignItems:"center", gap:10, flexWrap:"wrap" }}>
              <span>Right now:</span>
              <span key={tick} style={{ color:rotating[tick].color, fontWeight:700, animation:"fadeUp 0.4s ease both" }}>
                {rotating[tick].text}
              </span>
            </div>
          </div>

          <p className="fu fu3" style={{ fontSize:17, color:C.muted, lineHeight:1.8, maxWidth:520, marginBottom:40, fontFamily:FB }}>
            IBBI-certified business valuations and Fractional CFO services for startups, SMEs, and corporates. Fast. Clear. Legally defensible.
          </p>

          {/* CTAs */}
          <div className="fu fu3" style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:84 }}>
            <button onClick={()=>setPage("calculator")} style={{ padding:"14px 30px", borderRadius:12, border:"none", background:C.grad1, fontFamily:FB, fontWeight:700, fontSize:15, color:"white", boxShadow:"0 8px 28px rgba(79,142,247,0.32)" }}>
              Try Free Calculator →
            </button>
            <button onClick={()=>setPage("contact")} style={{ padding:"14px 28px", borderRadius:12, background:"transparent", border:`1.5px solid ${C.border}`, fontFamily:FB, fontWeight:600, fontSize:15, color:C.muted }}>
              Book a Discovery Call
            </button>
          </div>

          {/* Stats strip */}
          <div className="fu fu4" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", borderRadius:18, overflow:"hidden", border:`1px solid ${C.border}` }} className2="stats-g">
            {stats.map((s,i) => (
              <div key={i} style={{ padding:"22px 18px", background:C.bg2, textAlign:"center", borderRight:i<3?`1px solid ${C.border}`:"none" }}>
                <div style={{ fontFamily:FD, fontWeight:800, fontSize:26, letterSpacing:"-0.02em", color:s.c }}>{s.n}</div>
                <div style={{ fontSize:12, color:C.muted, marginTop:4, fontWeight:500, fontFamily:FB }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT GARIMA ── */}
      <section style={{ background:C.bg2, borderTop:`1px solid ${C.border}`, borderBottom:`1px solid ${C.border}`, padding:"90px 28px" }}>
        <div style={{ maxWidth:1140, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1.3fr", gap:72, alignItems:"center" }} className="about-g">
          {/* Photo */}
          <div style={{ position:"relative", display:"flex", justifyContent:"center" }}>
            <div style={{ width:280, height:320, borderRadius:24, overflow:"hidden", position:"relative", border:`2px solid transparent`, background:`linear-gradient(${C.bg2},${C.bg2}) padding-box, ${C.grad1} border-box` }}>
              <img src="/garima.jpg" alt="Garima Agarwal" style={{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" }} onError={e=>e.target.style.display="none"}/>
              <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:80, background:`linear-gradient(160deg,${C.bg3},${C.bg2})` }}>👩‍💼</div>
            </div>
            <div style={{ position:"absolute", top:14, right:"4%", padding:"7px 14px", borderRadius:100, background:C.grad1, fontSize:11, fontWeight:800, color:"white", boxShadow:"0 4px 18px rgba(79,142,247,0.4)" }}>CA</div>
            <div style={{ position:"absolute", bottom:18, left:"4%", padding:"7px 13px", borderRadius:100, background:C.bg, border:`1px solid ${C.purple}40`, fontSize:10, fontWeight:700, color:C.purple, whiteSpace:"nowrap" }}>IBBI/RV/14/2022/15038</div>
          </div>

          {/* Bio */}
          <div>
            <div style={{ fontSize:11, fontWeight:700, color:C.blue, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:12, fontFamily:FB }}>The Person Behind Finzzup</div>
            <h2 style={{ fontFamily:FD, fontWeight:800, fontSize:"clamp(28px,3.5vw,42px)", color:C.text, marginBottom:6, lineHeight:1.1 }}>Garima Agarwal</h2>
            <p style={{ fontSize:15, color:C.blue, fontWeight:600, marginBottom:20, fontFamily:FB }}>CA · IBBI Registered Valuer</p>
            <p style={{ fontSize:15, color:C.muted, lineHeight:1.85, marginBottom:16, fontFamily:FB }}>
              Former Credit Suisse. Big 4 experience. I built Finzzup to bring institutional-grade financial intelligence to the companies that need it — without the institutional price tag.
            </p>
            <p style={{ fontSize:15, color:C.muted, lineHeight:1.85, marginBottom:28, fontFamily:FB }}>
              I've done valuations from ₹2 Cr seed-stage startups to ₹2,100 Cr real estate projects. Every report I sign carries my IBBI registration and UDIN — because your valuation needs to hold up under scrutiny, not just look good on a slide.
            </p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
              {["Chartered Accountant","IBBI Registered Valuer","Former Credit Suisse","Big 4 Background"].map((c,i) => (
                <span key={i} style={{ padding:"7px 13px", borderRadius:8, background:C.card, border:`1px solid ${C.border}`, fontSize:12, fontWeight:600, color:C.muted, fontFamily:FB }}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section style={{ padding:"100px 28px", maxWidth:1140, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <div style={{ fontSize:11, fontWeight:700, color:C.purple, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:12, fontFamily:FB }}>What We Do</div>
          <h2 style={{ fontFamily:FD, fontWeight:800, fontSize:"clamp(28px,4vw,44px)", color:C.text, marginBottom:14, lineHeight:1.1 }}>Finance, actually explained.</h2>
          <p style={{ fontSize:16, color:C.muted, lineHeight:1.7, maxWidth:500, margin:"0 auto", fontFamily:FB }}>No jargon. No over-billing. Just the clarity your business needs to grow, raise, and stay compliant.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18 }} className="svc-g">
          {services.map((s,i) => (
            <div key={i} style={{ padding:30, borderRadius:22, background:C.card, border:`1px solid ${C.border}`, position:"relative", overflow:"hidden", transition:"border-color 0.25s, transform 0.25s" }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(79,142,247,0.38)";e.currentTarget.style.transform="translateY(-3px)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.transform="translateY(0)";}}>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:s.grad }}/>
              <div style={{ width:48, height:48, borderRadius:14, background:s.grad, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, marginBottom:18, boxShadow:"0 8px 20px rgba(79,142,247,0.18)" }}>{s.icon}</div>
              <div style={{ fontSize:10, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:"0.09em", marginBottom:6, fontFamily:FB }}>{s.tag}</div>
              <h3 style={{ fontFamily:FD, fontWeight:700, fontSize:20, color:C.text, marginBottom:10, lineHeight:1.2 }}>{s.title}</h3>
              <p style={{ fontSize:14, color:C.muted, lineHeight:1.75, fontFamily:FB }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CALCULATOR BANNER ── */}
      <section style={{ padding:"0 28px 100px" }}>
        <div style={{ maxWidth:1140, margin:"0 auto", padding:"52px 48px", borderRadius:24, background:`linear-gradient(135deg,${C.bg3},${C.bg2})`, border:`1px solid ${C.blue}22`, position:"relative", overflow:"hidden", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:28 }}>
          <div style={{ position:"absolute", right:0, top:0, bottom:0, width:"45%", background:`radial-gradient(ellipse at right,rgba(167,139,250,0.08),transparent 70%)`, pointerEvents:"none" }}/>
          <div>
            <h3 style={{ fontFamily:FD, fontWeight:800, fontSize:"clamp(22px,3vw,32px)", color:C.text, marginBottom:8, lineHeight:1.15 }}>What's your business worth?</h3>
            <p style={{ fontSize:15, color:C.muted, fontFamily:FB }}>Free indicative DCF range in 2 minutes. No signup required.</p>
          </div>
          <button onClick={()=>setPage("calculator")} style={{ padding:"14px 32px", borderRadius:12, border:"none", background:C.grad1, fontFamily:FB, fontWeight:700, fontSize:15, color:"white", flexShrink:0, boxShadow:"0 8px 28px rgba(79,142,247,0.28)" }}>
            Try Free Calculator →
          </button>
        </div>
      </section>

      <style>{`
        @media(max-width:768px){.about-g{grid-template-columns:1fr!important}.svc-g{grid-template-columns:1fr!important}}
        @media(max-width:600px){.stats-g{grid-template-columns:1fr 1fr!important}}
      `}</style>
    </div>
  );
}

// ─── CALCULATOR ──────────────────────────────────────────────────────────────
function Calculator() {
  const [step, setStep]     = useState(1);
  const [f, setF]           = useState({ industry:"", stage:"", revenue:"", ebitda:"", growth:"", purpose:"", name:"", email:"", phone:"" });
  const [result, setResult] = useState(null);
  const [done, setDone]     = useState(false);
  const set = (k, v) => setF(p => ({...p, [k]:v}));

  const calc = () => {
    const ind = INDUSTRIES[f.industry], sm = STAGES[f.stage]||1, ga = GROWTH[f.growth]||1;
    const rev = parseFloat(f.revenue)||0, eb = parseFloat(f.ebitda)||0;
    const rL = rev*ind.rev[0]*sm*ga, rH = rev*ind.rev[1]*sm*ga*ind.gp;
    let lo, hi;
    if(eb>0){ lo=Math.min(rL,eb*ind.ebitda[0]*sm*ga)*0.9; hi=Math.max(rH,eb*ind.ebitda[1]*sm*ga)*1.1; }
    else    { lo=rL*0.85; hi=rH*1.15; }
    setResult({ lo, hi, ind, confidence:eb>0?"Moderate":"Indicative" });
  };

  const ok = { 1:f.industry&&f.stage, 2:f.revenue&&f.growth, 3:f.purpose&&f.name&&f.email };
  const go = () => { if(step===3){calc();setStep(4);}else setStep(s=>s+1); };
  const STEPS = ["Business","Financials","Purpose","Result"];

  if(done) return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", padding:"120px 24px" }}>
      <div style={{ textAlign:"center", maxWidth:400 }}>
        <div style={{ width:72, height:72, borderRadius:20, background:C.grad1, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, margin:"0 auto 24px", boxShadow:"0 8px 28px rgba(79,142,247,0.35)" }}>✓</div>
        <h2 style={{ fontFamily:FD, fontWeight:800, fontSize:28, color:C.text, marginBottom:12 }}>Got it, {f.name.split(" ")[0]}!</h2>
        <p style={{ fontSize:15, color:C.muted, lineHeight:1.7, marginBottom:24, fontFamily:FB }}>Garima will reach out within 24 hours with a scoped proposal for your IBBI-certified report.</p>
        <div style={{ padding:"10px 20px", borderRadius:100, background:`${C.blue}15`, border:`1px solid ${C.blue}30`, fontSize:12, fontWeight:700, color:C.blue, display:"inline-block", fontFamily:FB }}>Ref: VAL-{Date.now().toString().slice(-6)}</div>
      </div>
    </div>
  );

  return (
    <div style={{ padding:"120px 24px 80px", minHeight:"100vh" }}>
      <div style={{ maxWidth:560, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:36 }}>
          <Tag color={C.purple}>Free Indicative Tool</Tag>
          <h1 style={{ fontFamily:FD, fontWeight:800, fontSize:"clamp(28px,5vw,42px)", color:C.text, lineHeight:1.1, margin:"14px 0 10px" }}>What's your business worth?</h1>
          <p style={{ fontSize:14, color:C.muted, fontFamily:FB }}>Indicative DCF range in 2 minutes. Based on industry multiples and peer data.</p>
        </div>

        {/* Stepper */}
        <div style={{ display:"flex", alignItems:"center", marginBottom:28 }}>
          {STEPS.map((s,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", flex:i<3?1:"auto" }}>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                <div style={{ width:30, height:30, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, fontFamily:FB, transition:"all 0.3s", background:step>=i+1?C.grad1:C.card, color:step>=i+1?"white":C.muted, outline:step<i+1?`1.5px solid ${C.border}`:"none", boxShadow:step===i+1?"0 4px 16px rgba(79,142,247,0.4)":"none" }}>
                  {step>i+1?"✓":i+1}
                </div>
                <span style={{ fontSize:10, color:step>=i+1?C.blue:C.dim, fontWeight:600, fontFamily:FB, letterSpacing:"0.04em" }}>{s}</span>
              </div>
              {i<3 && <div style={{ flex:1, height:2, background:step>i+1?C.grad1:C.border, margin:"0 6px 16px", transition:"all 0.4s", borderRadius:2 }}/>}
            </div>
          ))}
        </div>

        {/* Card */}
        <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:24, padding:"28px 24px" }}>

          {step===1 && (
            <div>
              <h3 style={{ fontFamily:FD, fontWeight:700, fontSize:20, color:C.text, marginBottom:20 }}>About your business</h3>
              <Label>Industry</Label>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:7, marginBottom:22 }}>
                {Object.keys(INDUSTRIES).map(k => <Chip key={k} active={f.industry===k} onClick={()=>set("industry",k)} color={C.blue}>{k}</Chip>)}
              </div>
              <Label>Company Stage</Label>
              <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                {Object.keys(STAGES).map(k => (
                  <button key={k} onClick={()=>set("stage",k)} style={{ display:"flex", alignItems:"center", gap:10, padding:"11px 14px", borderRadius:10, border:"none", cursor:"pointer", fontFamily:FB, fontSize:13, fontWeight:600, textAlign:"left", transition:"all 0.15s", background:f.stage===k?`${C.purple}15`:C.card, color:f.stage===k?C.text:C.muted, outline:`1.5px solid ${f.stage===k?C.purple:C.border}` }}>
                    <span style={{ width:8, height:8, borderRadius:"50%", background:f.stage===k?C.purple:C.dim, flexShrink:0 }}/>
                    {k}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step===2 && (
            <div>
              <h3 style={{ fontFamily:FD, fontWeight:700, fontSize:20, color:C.text, marginBottom:6 }}>Financial snapshot</h3>
              <p style={{ fontSize:13, color:C.muted, marginBottom:22, fontFamily:FB }}>Ballpark is fine — this is indicative only.</p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:20 }}>
                <div><Label>Revenue (₹ Cr, last 12 months)</Label><Input value={f.revenue} onChange={e=>set("revenue",e.target.value)} placeholder="e.g. 4.2" type="number"/></div>
                <div><Label>EBITDA (₹ Cr) — optional</Label><Input value={f.ebitda} onChange={e=>set("ebitda",e.target.value)} placeholder="e.g. 0.8" type="number"/></div>
              </div>
              <Label>Revenue Growth Rate (YoY)</Label>
              <div style={{ display:"flex", gap:7, flexWrap:"wrap", marginBottom:20 }}>
                {Object.keys(GROWTH).map(k => <Pill key={k} active={f.growth===k} onClick={()=>set("growth",k)} color={C.teal}>{k}</Pill>)}
              </div>
              <div style={{ padding:"13px 15px", borderRadius:12, background:`${C.blue}08`, border:`1px solid ${C.blue}20`, fontSize:12, color:C.muted, lineHeight:1.7, fontFamily:FB }}>
                ℹ️ Uses indicative <span style={{ color:C.blue, fontWeight:600 }}>EV/Revenue and EV/EBITDA multiples</span> from comparable listed peers. A formal IBBI report uses a full DCF with 5-year projections, WACC, and terminal value.
              </div>
            </div>
          )}

          {step===3 && (
            <div>
              <h3 style={{ fontFamily:FD, fontWeight:700, fontSize:20, color:C.text, marginBottom:6 }}>Almost there 🎯</h3>
              <p style={{ fontSize:13, color:C.muted, marginBottom:20, fontFamily:FB }}>Your result is ready — tell me why you need a valuation.</p>
              <Label>Purpose</Label>
              <div style={{ display:"flex", gap:7, flexWrap:"wrap", marginBottom:20 }}>
                {["Fundraising","Angel / Pre-seed","FEMA / FDI","Section 56 (IT Act)","ESOP Grant","M&A","NCLT / IBC","Ind AS 36","General Curiosity"].map(p => (
                  <Pill key={p} active={f.purpose===p} onClick={()=>set("purpose",p)} color={C.indigo}>{p}</Pill>
                ))}
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
                <div><Label>Your Name</Label><Input value={f.name} onChange={e=>set("name",e.target.value)} placeholder="Arjun Sharma"/></div>
                <div><Label>Email</Label><Input value={f.email} onChange={e=>set("email",e.target.value)} placeholder="arjun@company.com" type="email"/></div>
              </div>
              <Label>Phone / WhatsApp — optional</Label>
              <Input value={f.phone} onChange={e=>set("phone",e.target.value)} placeholder="+91 98765 43210"/>
              <p style={{ fontSize:12, color:C.dim, marginTop:12, fontFamily:FB }}>🔒 Only shared with Garima. Never sold.</p>
            </div>
          )}

          {step===4 && result && (
            <div>
              <div style={{ textAlign:"center", marginBottom:22 }}>
                <div style={{ fontSize:11, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:8, fontFamily:FB }}>Indicative Enterprise Value</div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:12 }}>
                  <span style={{ fontFamily:FD, fontSize:38, fontWeight:800, color:C.blue }}>{fmtCr(result.lo)}</span>
                  <span style={{ fontSize:22, color:C.dim }}>—</span>
                  <span style={{ fontFamily:FD, fontSize:38, fontWeight:800, color:C.purple }}>{fmtCr(result.hi)}</span>
                </div>
                <div style={{ fontSize:12, color:C.muted, marginTop:6, fontFamily:FB }}>Confidence: <span style={{ color:C.amber, fontWeight:700 }}>{result.confidence}</span> · {f.industry}</div>
              </div>
              <div style={{ height:8, borderRadius:4, background:C.grad1, margin:"0 0 28px", boxShadow:`0 0 20px rgba(79,142,247,0.28)` }}/>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:20 }}>
                {[["Rev Multiple",`${result.ind.rev[0]}x – ${result.ind.rev[1]}x`],["EBITDA Multiple",`${result.ind.ebitda[0]}x – ${result.ind.ebitda[1]}x`],["Stage Factor",`${STAGES[f.stage]}x`],["Growth Factor",`${GROWTH[f.growth]}x`]].map(([l,v],i) => (
                  <div key={i} style={{ padding:"12px 14px", borderRadius:10, background:C.bg2, border:`1px solid ${C.border}` }}>
                    <div style={{ fontSize:10, color:C.dim, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.06em", marginBottom:4, fontFamily:FB }}>{l}</div>
                    <div style={{ fontFamily:FM, fontSize:17, fontWeight:600, color:C.text }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding:"13px 15px", borderRadius:12, background:`${C.amber}08`, border:`1px solid ${C.amber}25`, marginBottom:20, fontSize:12, color:C.muted, lineHeight:1.7, fontFamily:FB }}>
                <span style={{ color:C.amber, fontWeight:700 }}>⚠️ Indicative only.</span> For Section 56, FEMA, or any regulatory filing you need a full DCF signed by an <strong style={{ color:C.amber }}>IBBI Registered Valuer.</strong>
              </div>
              <div style={{ padding:20, borderRadius:16, background:`linear-gradient(135deg,${C.bg3},${C.bg2})`, border:`1px solid ${C.blue}22`, marginBottom:12 }}>
                <h4 style={{ fontFamily:FD, fontWeight:700, fontSize:16, color:C.text, marginBottom:6 }}>Want the real report?</h4>
                <p style={{ fontSize:13, color:C.muted, marginBottom:14, fontFamily:FB }}>From ₹30,000 · 5–7 working days · Holds up to IT and FEMA scrutiny.</p>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  <button onClick={()=>setDone(true)} style={{ flex:1, minWidth:140, padding:12, borderRadius:10, border:"none", background:C.grad1, color:"white", fontWeight:700, fontSize:13, fontFamily:FB }}>Get Formal Valuation →</button>
                  <a href="https://wa.me/919999999999" target="_blank" rel="noopener" style={{ flex:1, minWidth:110, padding:12, borderRadius:10, background:`${C.green}12`, border:`1.5px solid ${C.green}30`, color:C.green, fontWeight:700, fontSize:13, fontFamily:FB, display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>💬 WhatsApp</a>
                </div>
              </div>
              <button onClick={()=>{setStep(1);setResult(null);setF({industry:"",stage:"",revenue:"",ebitda:"",growth:"",purpose:"",name:"",email:"",phone:""});}} style={{ width:"100%", padding:9, borderRadius:10, border:`1.5px solid ${C.border}`, background:"transparent", color:C.dim, fontSize:12, fontFamily:FB }}>← Start over</button>
            </div>
          )}

          {step<4 && (
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:24 }}>
              {step>1
                ? <button onClick={()=>setStep(s=>s-1)} style={{ padding:"10px 20px", borderRadius:10, border:`1.5px solid ${C.border}`, background:"transparent", color:C.muted, fontSize:13, fontWeight:600, fontFamily:FB }}>← Back</button>
                : <div/>}
              <button onClick={go} disabled={!ok[step]} style={{ padding:"12px 28px", borderRadius:12, border:"none", fontFamily:FB, fontWeight:700, fontSize:14, transition:"all 0.2s", background:ok[step]?C.grad1:C.card, color:ok[step]?"white":C.dim, outline:ok[step]?"none":`1.5px solid ${C.border}`, boxShadow:ok[step]?"0 6px 20px rgba(79,142,247,0.3)":"none", cursor:ok[step]?"pointer":"not-allowed" }}>
                {step===3?"Calculate →":"Continue →"}
              </button>
            </div>
          )}
        </div>
        <p style={{ textAlign:"center", marginTop:18, fontSize:12, color:C.dim, lineHeight:1.8, fontFamily:FB }}>
          <strong style={{ color:C.muted }}>Garima Agarwal</strong> · CA · IBBI Registered Valuer · IBBI/RV/14/2022/15038
        </p>
      </div>
    </div>
  );
}

// ─── CASE STUDIES ────────────────────────────────────────────────────────────
function Cases() {
  const cases = [
    { tag:"Real Estate · Ind AS 36", title:"₹2,100 Cr township valuation for impairment testing", client:"Large real estate developer, 2,800+ units, 9 lenders", challenge:"Ind AS 36 testing across two townships with complex multi-lender structures and project vs company-level cashflows.", method:"DCF at project and company level. WACC computed across 9 lenders. Sensitivity on absorption rates and collection efficiency.", result:"Delivered in 6 days. Zero auditor queries. Accepted without revision.", metrics:[["₹2,100 Cr+","Enterprise Value"],["6 days","Turnaround"],["Zero","Auditor Queries"]], color:C.blue },
    { tag:"Fintech · Section 56", title:"Series A — ₹65 Cr fundraise, IT compliance", client:"B2B payments startup, pre-profit, 300% YoY growth", challenge:"Prior valuation used revenue multiples. IT had queried methodology. New report needed to be Rule 11UA compliant.", method:"DCF using 5-year milestone-based projections. WACC built from scratch. Listed fintech comps for terminal value cross-check.", result:"IT scrutiny passed. Investors accepted. Funding closed successfully.", metrics:[["₹65 Cr","Round Size"],["DCF 11UA","Method"],["Passed","IT Result"]], color:C.purple },
    { tag:"Fractional CFO · SME", title:"Burn rate cut 18% through MIS restructuring", client:"D2C brand, ₹8 Cr ARR, 6 revenue streams, no finance team", challenge:"Founder making pricing decisions on gut feel. No live MIS. P&L delivered 3 weeks late each month.", method:"Built live MIS with revenue by stream, unit economics, 90-day cash flow forecast. Identified two negative-margin streams.", result:"Two streams shut in month 2. Gross margin up from 34% to 41% in 90 days.", metrics:[["18%","Burn Reduction"],["+7pp","Margin Lift"],["90 days","Timeline"]], color:C.teal },
    { tag:"FEMA · NRI Investment", title:"FEMA-compliant valuation — Gulf NRI into Indian startup", client:"NRI founder, Saudi Arabia, investing ₹3.2 Cr into Indian entity", challenge:"FDI filing required IBBI-compliant valuation. Previous CA used book value — invalid under FEMA. RBI rejected first filing.", method:"Fair market value DCF per FEMA regulations. Board resolution reviewed. FDI form cross-checked before submission.", result:"RBI filing accepted. Investment successfully structured.", metrics:[["₹3.2 Cr","Investment"],["Accepted","RBI Filing"],["2nd Attempt","Our Report"]], color:C.pink },
  ];

  const [active, setActive] = useState(0);
  const c = cases[active];

  return (
    <div style={{ padding:"120px 28px 80px", minHeight:"100vh" }}>
      <div style={{ maxWidth:1140, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <Tag color={C.blue}>Case Studies</Tag>
          <h1 style={{ fontFamily:FD, fontWeight:800, fontSize:"clamp(28px,4vw,44px)", color:C.text, margin:"14px 0 12px", lineHeight:1.1 }}>Real work. Real results.</h1>
          <p style={{ fontSize:16, color:C.muted, maxWidth:480, margin:"0 auto", fontFamily:FB }}>Specific numbers. Actual outcomes. Because "we do valuations" doesn't tell you anything.</p>
        </div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:36 }}>
          {cases.map((c,i) => (
            <button key={i} onClick={()=>setActive(i)} style={{ padding:"9px 18px", borderRadius:100, border:"none", cursor:"pointer", fontFamily:FB, fontSize:13, fontWeight:600, transition:"all 0.2s", background:active===i?`${c.color}20`:C.card, color:active===i?c.color:C.muted, outline:`1.5px solid ${active===i?c.color:C.border}` }}>
              {c.tag.split(" · ")[0]}
            </button>
          ))}
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }} className="case-g">
          <div>
            <div style={{ fontSize:11, fontWeight:700, color:c.color, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:10, fontFamily:FB }}>{c.tag}</div>
            <h2 style={{ fontFamily:FD, fontWeight:800, fontSize:"clamp(20px,3vw,28px)", color:C.text, marginBottom:16, lineHeight:1.2 }}>{c.title}</h2>
            <div style={{ padding:"12px 14px", borderRadius:10, background:C.bg2, border:`1px solid ${C.border}`, marginBottom:20, fontSize:13, color:C.muted, fontFamily:FB }}>
              <strong style={{ color:C.text }}>Client: </strong>{c.client}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
              {c.metrics.map(([v,l],i) => (
                <div key={i} style={{ padding:"14px 10px", borderRadius:12, background:C.card, border:`1px solid ${c.color}25`, textAlign:"center" }}>
                  <div style={{ fontFamily:FD, fontSize:18, fontWeight:800, color:c.color, lineHeight:1.2 }}>{v}</div>
                  <div style={{ fontSize:10, color:C.muted, marginTop:4, fontWeight:600, fontFamily:FB }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {[["The Challenge",c.challenge,false],["Our Approach",c.method,false],["The Result",c.result,true]].map(([label,text,hi],i) => (
              <div key={i} style={{ padding:"16px 18px", borderRadius:14, background:hi?`${c.color}10`:C.card, border:`1px solid ${hi?c.color+"30":C.border}` }}>
                <div style={{ fontSize:10, fontWeight:700, color:hi?c.color:C.muted, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:6, fontFamily:FB }}>{label}</div>
                <p style={{ fontSize:14, color:C.muted, lineHeight:1.75, fontFamily:FB }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.case-g{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}

// ─── BLOG ────────────────────────────────────────────────────────────────────
function Blog() {
  const posts = [
    { tag:"Regulation", color:C.blue,   mins:4, title:"SEBI's IPEV circular: what it means for AIF-backed startups",    excerpt:"SEBI mandated IPEV guidelines for all AIF valuations in September 2024. Here's what it means for your next funding round and whether your existing valuation report is still valid." },
    { tag:"Founders",   color:C.purple, mins:5, title:"The Section 56 trap that costs founders ₹10–40L in tax",           excerpt:"Revenue multiples look great in a pitch deck. They are not valid under Rule 11UA of the Income Tax Act. Here's exactly what holds up under IT scrutiny — and what doesn't." },
    { tag:"SME / CFO",  color:C.teal,   mins:6, title:"When does your SME actually need a Fractional CFO?",              excerpt:"Most founders hire a CFO either too early or too late. Here's the five-signal checklist for the exact inflection point — and what a Fractional CFO actually costs vs saves." },
    { tag:"Gulf / FEMA",color:C.pink,   mins:4, title:"NRI investing in India? 3 FEMA mistakes that get your filing rejected", excerpt:"RBI has specific requirements for inbound FDI valuations. Most rejected filings come down to three avoidable mistakes — and most happen before the valuer is even engaged." },
  ];

  const [active, setActive] = useState(null);

  if(active !== null) {
    const p = posts[active];
    return (
      <div style={{ padding:"120px 28px 80px", minHeight:"100vh" }}>
        <div style={{ maxWidth:680, margin:"0 auto" }}>
          <button onClick={()=>setActive(null)} style={{ background:"none", border:`1px solid ${C.border}`, borderRadius:8, padding:"8px 14px", color:C.muted, fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:FB, marginBottom:32 }}>← Back to Insights</button>
          <Tag color={p.color}>{p.tag} · {p.mins} min read</Tag>
          <h1 style={{ fontFamily:FD, fontWeight:800, fontSize:"clamp(24px,4vw,36px)", color:C.text, lineHeight:1.15, margin:"16px 0 20px" }}>{p.title}</h1>
          <div style={{ fontSize:13, color:C.muted, marginBottom:32, padding:"12px 16px", borderRadius:10, background:C.card, border:`1px solid ${C.border}`, fontFamily:FB }}>
            By <strong style={{ color:C.text }}>Garima Agarwal</strong> · CA · IBBI Registered Valuer
          </div>
          <p style={{ fontSize:16, color:C.muted, lineHeight:1.85, marginBottom:28, fontFamily:FB }}>{p.excerpt}</p>
          <div style={{ padding:24, borderRadius:16, background:`${p.color}10`, border:`1px solid ${p.color}25`, textAlign:"center" }}>
            <p style={{ fontSize:14, color:C.muted, marginBottom:16, fontFamily:FB }}>Full article coming soon. Have a question about this topic?</p>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener" style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"10px 20px", borderRadius:10, background:`${C.green}12`, border:`1.5px solid ${C.green}30`, color:C.green, fontSize:13, fontWeight:700, fontFamily:FB }}>💬 WhatsApp Garima</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding:"120px 28px 80px", minHeight:"100vh" }}>
      <div style={{ maxWidth:1140, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:52 }}>
          <Tag color={C.teal}>Insights</Tag>
          <h1 style={{ fontFamily:FD, fontWeight:800, fontSize:"clamp(28px,4vw,44px)", color:C.text, margin:"14px 0 12px", lineHeight:1.1 }}>Finance, demystified.</h1>
          <p style={{ fontSize:16, color:C.muted, maxWidth:480, margin:"0 auto", fontFamily:FB }}>No jargon. No filler. Real guidance on valuations, compliance, and financial strategy.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:20 }} className="blog-g">
          {posts.map((p,i) => (
            <button key={i} onClick={()=>setActive(i)} style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:20, padding:26, textAlign:"left", cursor:"pointer", fontFamily:"inherit", transition:"border-color 0.2s, transform 0.2s", position:"relative", overflow:"hidden" }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=`${p.color}40`;e.currentTarget.style.transform="translateY(-3px)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.transform="translateY(0)";}}>
              <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:`linear-gradient(90deg,${p.color},${p.color}00)` }}/>
              <div style={{ fontSize:11, fontWeight:700, color:p.color, textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:10, fontFamily:FB }}>{p.tag} · {p.mins} min read</div>
              <h3 style={{ fontFamily:FD, fontWeight:700, fontSize:18, color:C.text, lineHeight:1.25, marginBottom:10 }}>{p.title}</h3>
              <p style={{ fontSize:14, color:C.muted, lineHeight:1.7, fontFamily:FB }}>{p.excerpt}</p>
              <div style={{ marginTop:16, fontSize:13, fontWeight:700, color:p.color, fontFamily:FB }}>Read →</div>
            </button>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:640px){.blog-g{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────
function Contact() {
  const [f, setF]       = useState({ name:"", email:"", company:"", service:"", message:"" });
  const [sent, setSent] = useState(false);
  const set = (k,v) => setF(p=>({...p,[k]:v}));
  const ok = f.name && f.email && f.service && f.message;

  if(sent) return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", padding:"120px 24px" }}>
      <div style={{ textAlign:"center", maxWidth:380 }}>
        <div style={{ width:72, height:72, borderRadius:20, background:C.grad1, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, margin:"0 auto 24px", boxShadow:"0 8px 28px rgba(79,142,247,0.35)" }}>✓</div>
        <h2 style={{ fontFamily:FD, fontWeight:800, fontSize:28, color:C.text, marginBottom:12 }}>Message sent!</h2>
        <p style={{ fontSize:15, color:C.muted, lineHeight:1.7, fontFamily:FB }}>Garima responds within 24 hours. WhatsApp is faster for urgent queries.</p>
        <a href="https://wa.me/919999999999" target="_blank" rel="noopener" style={{ display:"inline-flex", alignItems:"center", gap:8, marginTop:20, padding:"10px 20px", borderRadius:10, background:`${C.green}12`, border:`1.5px solid ${C.green}30`, color:C.green, fontSize:13, fontWeight:700, fontFamily:FB }}>💬 WhatsApp Garima</a>
      </div>
    </div>
  );

  return (
    <div style={{ padding:"120px 28px 80px", minHeight:"100vh" }}>
      <div style={{ maxWidth:900, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:52 }}>
          <Tag color={C.indigo}>Contact</Tag>
          <h1 style={{ fontFamily:FD, fontWeight:800, fontSize:"clamp(28px,4vw,44px)", color:C.text, margin:"14px 0 12px", lineHeight:1.1 }}>Let's talk numbers.</h1>
          <p style={{ fontSize:16, color:C.muted, fontFamily:FB }}>For a scoped proposal, a quick question, or to book a discovery call.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1.4fr", gap:40, alignItems:"start" }} className="contact-g">
          <div>
            <div style={{ marginBottom:28 }}>
              <div style={{ fontFamily:FD, fontWeight:700, fontSize:20, color:C.text, marginBottom:4 }}>Garima Agarwal</div>
              <div style={{ fontSize:14, color:C.blue, fontWeight:600, marginBottom:12, fontFamily:FB }}>CA · IBBI Registered Valuer</div>
              <p style={{ fontSize:13, color:C.muted, lineHeight:1.7, fontFamily:FB }}>IBBI/RV/14/2022/15038<br/>agrgarima@gmail.com</p>
            </div>
            {[
              { icon:"📊", c:C.blue,   l:"Valuations",     d:"Section 56, FEMA, ESOP, NCLT, Ind AS 36. From ₹30,000." },
              { icon:"🧠", c:C.purple, l:"Fractional CFO", d:"Monthly retainer for SMEs. From ₹50,000/month." },
              { icon:"⚡", c:C.teal,   l:"Turnaround",     d:"Valuations 5–7 days. CFO onboarding 2 weeks." },
            ].map((item,i) => (
              <div key={i} style={{ display:"flex", gap:12, marginBottom:20 }}>
                <div style={{ width:38, height:38, borderRadius:10, background:`${item.c}15`, border:`1px solid ${item.c}25`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontWeight:700, color:C.text, fontSize:13, marginBottom:3, fontFamily:FB }}>{item.l}</div>
                  <div style={{ fontSize:13, color:C.muted, lineHeight:1.6, fontFamily:FB }}>{item.d}</div>
                </div>
              </div>
            ))}
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener" style={{ display:"flex", alignItems:"center", gap:8, marginTop:8, padding:"11px 18px", borderRadius:12, background:`${C.green}10`, border:`1.5px solid ${C.green}25`, color:C.green, fontSize:14, fontWeight:700, fontFamily:FB, width:"fit-content" }}>💬 WhatsApp Garima</a>
          </div>
          <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:24, padding:"28px 24px" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:14 }}>
              <div><Label>Name</Label><Input value={f.name} onChange={e=>set("name",e.target.value)} placeholder="Arjun Sharma"/></div>
              <div><Label>Email</Label><Input value={f.email} onChange={e=>set("email",e.target.value)} placeholder="arjun@startup.com" type="email"/></div>
            </div>
            <div style={{ marginBottom:14 }}><Label>Company</Label><Input value={f.company} onChange={e=>set("company",e.target.value)} placeholder="NexPay Technologies"/></div>
            <div style={{ marginBottom:16 }}>
              <Label>I need help with</Label>
              <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
                {["Valuation","Fractional CFO","FEMA / FDI","Ind AS 36","ESOP","Other"].map(s => (
                  <Pill key={s} active={f.service===s} onClick={()=>set("service",s)} color={C.indigo}>{s}</Pill>
                ))}
              </div>
            </div>
            <div style={{ marginBottom:20 }}>
              <Label>Message</Label>
              <textarea value={f.message} onChange={e=>set("message",e.target.value)} placeholder="Tell me about your situation — rough numbers and timeline help..." rows={4}
                style={{ width:"100%", padding:"11px 14px", borderRadius:10, border:`1.5px solid ${C.border}`, background:"rgba(79,142,247,0.04)", color:C.text, fontSize:14, fontFamily:FB, resize:"vertical", boxSizing:"border-box", transition:"border-color 0.2s" }}
                onFocus={e=>e.target.style.borderColor=C.blue}
                onBlur={e=>e.target.style.borderColor=C.border}
              />
            </div>
            <button onClick={()=>setSent(true)} disabled={!ok} style={{ width:"100%", padding:13, borderRadius:12, border:"none", fontFamily:FB, fontWeight:700, fontSize:14, transition:"all 0.2s", background:ok?C.grad1:C.card, color:ok?"white":C.dim, outline:ok?"none":`1.5px solid ${C.border}`, boxShadow:ok?"0 6px 20px rgba(79,142,247,0.28)":"none", cursor:ok?"pointer":"not-allowed" }}>
              Send Message →
            </button>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:640px){.contact-g{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({ setPage }) {
  return (
    <footer style={{ borderTop:`1px solid ${C.border}`, padding:"52px 28px 32px", background:C.bg2 }}>
      <div style={{ maxWidth:1140, margin:"0 auto", display:"grid", gridTemplateColumns:"1.6fr 1fr 1fr 1fr", gap:40 }} className="footer-g">
        <div>
          <Logo size={30}/>
          <p style={{ fontSize:13, color:C.muted, lineHeight:1.8, marginTop:16, maxWidth:260, fontFamily:FB }}>
            Know what's up with your finances.<br/>IBBI-certified valuations and Fractional CFO for the companies that need institutional quality — without the institutional price tag.
          </p>
        </div>
        {[
          { head:"Services", items:[["Calculator","calculator"],["Fractional CFO","contact"],["Ind AS Advisory","contact"],["FEMA / Gulf","contact"]] },
          { head:"Company",  items:[["Case Studies","cases"],["Insights","blog"],["Contact","contact"]] },
          { head:"Legal",    items:[["IBBI/RV/14/2022/15038",null],["CA Membership",null],["agrgarima@gmail.com",null]] },
        ].map((col,i) => (
          <div key={i}>
            <div style={{ fontSize:10, fontWeight:700, color:C.muted, textTransform:"uppercase", letterSpacing:"0.09em", marginBottom:16, fontFamily:FB }}>{col.head}</div>
            {col.items.map(([l,p],j) => (
              <div key={j} style={{ marginBottom:9 }}>
                {p
                  ? <button onClick={()=>setPage(p)} style={{ background:"none", border:"none", cursor:"pointer", fontSize:13, color:C.dim, fontFamily:FB, padding:0 }}>{l}</button>
                  : <span style={{ fontSize:12, color:C.dim, fontFamily:FB }}>{l}</span>}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ maxWidth:1140, margin:"28px auto 0", paddingTop:20, borderTop:`1px solid ${C.border}`, display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
        <span style={{ fontSize:12, color:C.dim, fontFamily:FB }}>© 2026 Finzzup · Garima Agarwal</span>
        <span style={{ fontSize:12, color:C.dim, fontFamily:FB }}>Know what's up with your finances.</span>
      </div>
      <style>{`@media(max-width:640px){.footer-g{grid-template-columns:1fr 1fr!important}}`}</style>
    </footer>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  useEffect(() => { window.scrollTo({ top:0, behavior:"smooth" }); }, [page]);

  const pages = { home:<Home setPage={setPage}/>, calculator:<Calculator/>, cases:<Cases/>, blog:<Blog/>, contact:<Contact/> };
  return (
    <div style={{ background:C.bg, minHeight:"100vh", color:C.text }}>
      <Nav page={page} setPage={setPage}/>
      {pages[page] || pages.home}
      <Footer setPage={setPage}/>
    </div>
  );
}
