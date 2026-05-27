import { useState, useEffect, useRef, useCallback } from "react";
import * as THREE from "three";
import {
  Github, Linkedin, Mail, Instagram, Download, Send, Menu, X,
  ChevronUp, Code, Server, ExternalLink, MapPin, Award,
  Briefcase, GraduationCap, Star, Globe, Terminal, ArrowRight,
  Monitor, Layers, Cpu, Smartphone, Zap, Sparkles, BookOpen, School
} from "lucide-react";

/* ═══════════════════════════════ STYLES ═══════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');

*,*::before,*::after { margin:0; padding:0; box-sizing:border-box; }

:root {
  --bg0: #020617;
  --bg1: #0a1628;
  --bg2: #0f1f3d;
  --cyan: #22d3ee;
  --cyan2: #67e8f9;
  --purple: #a855f7;
  --purple2: #c084fc;
  --pink: #f0abfc;
  --text: #f8fafc;
  --muted: #94a3b8;
  --dim: #475569;
  --glass: rgba(255,255,255,0.04);
  --glass-b: rgba(255,255,255,0.08);
  --glow-c: rgba(34,211,238,0.35);
  --glow-p: rgba(168,85,247,0.35);
}

html { scroll-behavior: smooth; }

body {
  background: var(--bg0);
  color: var(--text);
  font-family: 'DM Sans', -apple-system, sans-serif;
  overflow-x: hidden;
  cursor: none;
  width: 100%;
}

/* ─── Custom cursor ─── */
.cur-dot {
  position: fixed; top:0; left:0; width:10px; height:10px;
  background: var(--cyan); border-radius:50%;
  pointer-events:none; z-index:99999;
  transform: translate(-50%,-50%);
  transition: width .2s, height .2s, background .2s;
  mix-blend-mode: screen;
}
.cur-ring {
  position: fixed; top:0; left:0; width:36px; height:36px;
  border:1.5px solid rgba(34,211,238,.5); border-radius:50%;
  pointer-events:none; z-index:99998;
  transform: translate(-50%,-50%);
  transition: all .12s ease-out;
}
.cur-dot.hover { width:18px; height:18px; background: var(--purple); }
.cur-ring.hover { width:52px; height:52px; border-color: rgba(168,85,247,.5); }

/* ─── Scroll progress ─── */
#scroll-bar {
  position:fixed; top:0; left:0; height:2px; z-index:9000;
  background: linear-gradient(90deg, var(--cyan), var(--purple), var(--pink));
  transition: width .08s;
}

/* ─── Glassmorphism ─── */
.glass {
  background: var(--glass);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--glass-b);
}

/* ─── Gradient text ─── */
.g-text {
  background: linear-gradient(135deg, var(--cyan), var(--purple));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.g-text2 {
  background: linear-gradient(135deg, var(--cyan2), var(--purple2), var(--pink));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ─── Background mesh ─── */
.mesh-bg {
  background:
    radial-gradient(ellipse 60% 40% at 15% 50%, rgba(34,211,238,.08) 0%, transparent 70%),
    radial-gradient(ellipse 50% 35% at 85% 25%, rgba(168,85,247,.1) 0%, transparent 60%),
    radial-gradient(ellipse 40% 50% at 55% 85%, rgba(240,171,252,.06) 0%, transparent 60%),
    var(--bg0);
}
.mesh-bg2 {
  background:
    radial-gradient(ellipse 50% 40% at 80% 60%, rgba(34,211,238,.06) 0%, transparent 65%),
    radial-gradient(ellipse 45% 35% at 20% 30%, rgba(168,85,247,.08) 0%, transparent 60%),
    var(--bg1);
}

/* ─── Grid overlay ─── */
.grid-overlay::before {
  content:'';
  position:absolute; inset:0; pointer-events:none; z-index:0;
  background-image:
    linear-gradient(rgba(34,211,238,.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(34,211,238,.03) 1px, transparent 1px);
  background-size: 60px 60px;
}

/* ─── Section header ─── */
.sec-badge {
  display:inline-flex; align-items:center; gap:8px;
  padding:5px 16px; border-radius:100px;
  font-size:11px; font-weight:600; letter-spacing:.15em;
  text-transform:uppercase;
}

/* ─── Animations ─── */
@keyframes fadeUp   { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
@keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
@keyframes floatY   { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-14px); } }
@keyframes floatY2  { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-20px); } }
@keyframes spin     { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
@keyframes spin-rev { from { transform:rotate(0deg); } to { transform:rotate(-360deg); } }
@keyframes pulseGlow{ 0%,100%{box-shadow:0 0 20px var(--glow-c),0 0 50px rgba(34,211,238,.12);}
                      50%{box-shadow:0 0 35px var(--glow-c),0 0 80px rgba(34,211,238,.2);} }
@keyframes pulseGlowP{0%,100%{box-shadow:0 0 20px var(--glow-p),0 0 50px rgba(168,85,247,.12);}
                      50%{box-shadow:0 0 35px var(--glow-p),0 0 80px rgba(168,85,247,.2);} }
@keyframes blink    { 50% { border-color:transparent; } }
@keyframes slideMenu{ from{opacity:0;transform:translateY(-12px);} to{opacity:1;transform:translateY(0);} }
@keyframes scaleIn  { from{opacity:0;transform:scale(.92);} to{opacity:1;transform:scale(1);} }
@keyframes orbit1   { from{transform:rotate(0deg) translateX(90px) rotate(0deg);}
                      to{transform:rotate(360deg) translateX(90px) rotate(-360deg);} }
@keyframes orbit2   { from{transform:rotate(120deg) translateX(120px) rotate(-120deg);}
                      to{transform:rotate(480deg) translateX(120px) rotate(-480deg);} }
@keyframes orbit3   { from{transform:rotate(240deg) translateX(75px) rotate(-240deg);}
                      to{transform:rotate(600deg) translateX(75px) rotate(-600deg);} }
@keyframes bubblePop { 0%{transform:scale(0.7);opacity:0;} 60%{transform:scale(1.08);} 100%{transform:scale(1);opacity:1;} }
@keyframes shimmer  { 0%{background-position:-200% center;} 100%{background-position:200% center;} }
@keyframes footerGlow { 0%,100%{opacity:.4;} 50%{opacity:.9;} }
@keyframes particleDrift { 0%{transform:translateY(0) translateX(0);opacity:0;} 10%{opacity:1;} 90%{opacity:1;} 100%{transform:translateY(-80px) translateX(20px);opacity:0;} }

.anim-float  { animation: floatY 3.5s ease-in-out infinite; }
.anim-float2 { animation: floatY2 4.5s ease-in-out infinite; }
.anim-spin   { animation: spin 20s linear infinite; }
.anim-spinr  { animation: spin-rev 15s linear infinite; }
.anim-pulseC { animation: pulseGlow 2.5s ease-in-out infinite; }
.anim-pulseP { animation: pulseGlowP 2.5s ease-in-out infinite; }

/* ─── Scroll reveal ─── */
.reveal { opacity:0; transform:translateY(28px); transition:opacity .7s ease, transform .7s ease; }
.reveal.visible { opacity:1; transform:translateY(0); }
.reveal-l { opacity:0; transform:translateX(-32px); transition:opacity .7s ease, transform .7s ease; }
.reveal-l.visible { opacity:1; transform:translateX(0); }
.reveal-r { opacity:0; transform:translateX(32px); transition:opacity .7s ease, transform .7s ease; }
.reveal-r.visible { opacity:1; transform:translateX(0); }

/* ─── Navbar ─── */
.nav-link {
  position:relative; background:none; border:none; cursor:pointer;
  color:var(--muted); font-size:13px; font-weight:500;
  letter-spacing:.06em; text-transform:uppercase; padding:6px 0;
  font-family:'DM Sans',sans-serif;
  transition: color .3s;
}
.nav-link::after {
  content:''; position:absolute; bottom:-2px; left:0; width:0; height:1.5px;
  background:linear-gradient(90deg,var(--cyan),var(--purple));
  transition:width .3s;
}
.nav-link:hover,.nav-link.active { color:var(--text); }
.nav-link:hover::after,.nav-link.active::after { width:100%; }
.nav-link.active { color:var(--cyan); }

/* ─── Buttons ─── */
.btn-primary {
  position:relative; overflow:hidden;
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  border:none; border-radius:10px; cursor:pointer; color:white;
  font-family:'DM Sans',sans-serif; font-weight:600;
  transition:transform .25s, box-shadow .25s;
}
.btn-primary:hover {
  transform:translateY(-2px);
  box-shadow:0 12px 32px rgba(34,211,238,.3),0 4px 12px rgba(168,85,247,.2);
}
.btn-primary::before {
  content:''; position:absolute; inset:0;
  background:linear-gradient(135deg,var(--purple),var(--cyan));
  opacity:0; transition:opacity .35s;
}
.btn-primary:hover::before { opacity:1; }
.btn-primary span { position:relative; z-index:1; display:flex; align-items:center; gap:8px; }

.btn-outline {
  background:transparent;
  border:1.5px solid rgba(34,211,238,.4); border-radius:10px; cursor:pointer;
  color:var(--cyan); font-family:'DM Sans',sans-serif; font-weight:600;
  transition:all .25s;
}
.btn-outline:hover {
  background:rgba(34,211,238,.08);
  border-color:var(--cyan);
  transform:translateY(-2px);
  box-shadow:0 8px 24px rgba(34,211,238,.2);
}

/* ─── Skill Bubbles ─── */
.skill-bubble {
  display:inline-flex; align-items:center; gap:8px;
  padding:10px 18px; border-radius:50px;
  font-weight:600; font-size:13.5px;
  border:1.5px solid; cursor:default;
  transition:all .3s ease;
  animation: bubblePop .5s ease both;
  white-space:nowrap;
}
.skill-bubble:hover {
  transform:translateY(-5px) scale(1.06);
  box-shadow:0 12px 28px rgba(0,0,0,.4);
}

/* ─── Project cards ─── */
.proj-card {
  transition:transform .4s ease, box-shadow .4s ease;
  transform-style:preserve-3d;
}
.proj-card:hover {
  transform:translateY(-10px) rotateX(1.5deg) rotateY(1.5deg);
  box-shadow:0 24px 60px rgba(0,0,0,.5),0 0 30px rgba(34,211,238,.12),0 0 60px rgba(168,85,247,.08);
}

/* ─── Service cards ─── */
.svc-card {
  position:relative; overflow:hidden;
  transition:transform .35s, box-shadow .35s, border-color .35s;
}
.svc-card::before {
  content:''; position:absolute; inset:0;
  background:linear-gradient(135deg,rgba(34,211,238,.06),rgba(168,85,247,.06));
  opacity:0; transition:opacity .35s;
}
.svc-card:hover { transform:translateY(-8px); }
.svc-card:hover::before { opacity:1; }
.svc-card:hover { box-shadow:0 20px 50px rgba(0,0,0,.4),0 0 25px rgba(168,85,247,.1); }

/* ─── Timeline ─── */
.tl-line {
  position:absolute; left:20px; top:0; bottom:0; width:1.5px;
  background:linear-gradient(180deg,var(--cyan),var(--purple),rgba(168,85,247,.1));
}

/* ─── Form inputs ─── */
.form-field {
  width:100%;
  background:rgba(255,255,255,.04);
  border:1.5px solid rgba(255,255,255,.08);
  border-radius:10px;
  color:var(--text);
  font-family:'DM Sans',sans-serif;
  font-size:15px;
  transition:all .25s;
  outline:none;
}
.form-field:focus {
  border-color:var(--cyan);
  background:rgba(34,211,238,.04);
  box-shadow:0 0 0 4px rgba(34,211,238,.1);
}
.form-field::placeholder { color:var(--dim); }

/* ─── Back to top ─── */
#back-top {
  position:fixed; bottom:28px; right:28px; z-index:999;
  width:44px; height:44px; border-radius:12px; border:none; cursor:pointer;
  background:linear-gradient(135deg,var(--cyan),var(--purple));
  color:white; display:flex; align-items:center; justify-content:center;
  transition:all .3s; opacity:0; pointer-events:none;
}
#back-top.visible { opacity:1; pointer-events:all; }
#back-top:hover { transform:translateY(-3px) scale(1.08); box-shadow:0 8px 24px var(--glow-c); }

/* ─── Loading ─── */
.load-ring {
  width:64px; height:64px; border-radius:50%;
  border:2.5px solid rgba(34,211,238,.15);
  border-top-color:var(--cyan);
  border-right-color:var(--purple);
  animation:spin 1s linear infinite;
}

/* ─── Social icons ─── */
.soc-icon {
  width:40px; height:40px; border-radius:10px;
  background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.09);
  display:flex; align-items:center; justify-content:center;
  color:var(--muted); text-decoration:none;
  transition:all .3s;
}
.soc-icon:hover {
  background:rgba(34,211,238,.12); color:var(--cyan);
  border-color:rgba(34,211,238,.3);
  transform:translateY(-4px);
  box-shadow:0 8px 20px rgba(34,211,238,.15);
}

/* ─── Typing cursor ─── */
.type-cursor {
  border-right:2.5px solid var(--cyan);
  animation:blink .75s step-end infinite;
  padding-right:3px;
}

/* ─── Full-width sections ─── */
.sec { padding:88px 0; width:100%; }
@media(max-width:768px){ .sec { padding:64px 0; } }
.container { width:100%; max-width:100%; margin:0 auto; padding:0 40px; }
@media(max-width:768px){ .container { padding:0 20px; } }

/* ─── Responsive nav hide/show ─── */
@media(min-width:769px){
  .mob-menu-btn { display:none !important; }
  .desk-nav { display:flex !important; }
}
@media(max-width:768px){
  .desk-nav { display:none !important; }
  .mob-menu-btn { display:flex !important; }
}

a,button { cursor:none; }

/* ─── Education card ─── */
.edu-card {
  transition: all .35s ease;
}
.edu-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 50px rgba(0,0,0,.4), 0 0 20px rgba(34,211,238,.12);
}

/* ─── Footer particles ─── */
.footer-particle {
  position:absolute; border-radius:50%; pointer-events:none;
  animation: particleDrift linear infinite;
}

/* ─── Footer gradient border ─── */
.footer-grad-border {
  position:relative;
}
.footer-grad-border::before {
  content:'';
  position:absolute; top:0; left:0; right:0; height:1px;
  background: linear-gradient(90deg, transparent, var(--cyan), var(--purple), var(--pink), transparent);
  animation: footerGlow 3s ease-in-out infinite;
}
`;

/* ═══════════════════════════════ DATA ═══════════════════════════════ */
const NAV = ["Home","About","Skills","Projects","Experience","Education","Services","Contact"];

const SKILL_CATEGORIES = [
  {
    label: "Frontend",
    color: "#22d3ee",
    bg: "rgba(34,211,238,.1)",
    border: "rgba(34,211,238,.3)",
    skills: [
      { name:"HTML5", icon:"🌐" },
      { name:"CSS3", icon:"🎨" },
      { name:"JavaScript", icon:"⚡" },
      { name:"React.js", icon:"⚛️" },
      { name:"Tailwind CSS", icon:"💨" },
      { name:"TypeScript", icon:"🔷" },
    ]
  },
  {
    label: "Backend",
    color: "#a855f7",
    bg: "rgba(168,85,247,.1)",
    border: "rgba(168,85,247,.3)",
    skills: [
      { name:"Node.js", icon:"🟢" },
      { name:"Express.js", icon:"🚀" },
      { name:"REST APIs", icon:"🔗" },
      { name:"JWT Auth", icon:"🔐" },
      { name:"Socket.io", icon:"🔌" },
    ]
  },
  {
    label: "Database",
    color: "#34d399",
    bg: "rgba(52,211,153,.1)",
    border: "rgba(52,211,153,.3)",
    skills: [
      { name:"MongoDB", icon:"🍃" },
      { name:"MySQL", icon:"🐬" },
      { name:"Firebase", icon:"🔥" },
      { name:"Redis", icon:"🟥" },
    ]
  },
  {
    label: "AI / ML",
    color: "#fb923c",
    bg: "rgba(251,146,60,.1)",
    border: "rgba(251,146,60,.3)",
    skills: [
      { name:"Python", icon:"🐍" },
      { name:"TensorFlow", icon:"🧠" },
      { name:"Scikit-learn", icon:"📊" },
      { name:"Pandas", icon:"🐼" },
      { name:"NumPy", icon:"🔢" },
      { name:"OpenCV", icon:"👁️" },
    ]
  },
  {
    label: "Languages",
    color: "#f472b6",
    bg: "rgba(244,114,182,.1)",
    border: "rgba(244,114,182,.3)",
    skills: [
      { name:"Java", icon:"☕" },
      { name:"C++", icon:"⚙️" },
      { name:"C", icon:"💻" },
      { name:"Python", icon:"🐍" },
    ]
  },
  {
    label: "Tools & DevOps",
    color: "#60a5fa",
    bg: "rgba(96,165,250,.1)",
    border: "rgba(96,165,250,.3)",
    skills: [
      { name:"Git", icon:"📁" },
      { name:"GitHub", icon:"🐙" },
      { name:"VS Code", icon:"🖥️" },
      { name:"Postman", icon:"📮" },
      { name:"Docker", icon:"🐳" },
      { name:"Vercel", icon:"▲" },
    ]
  },
];

const PROJECTS = [
  { title:"Online Movie Ticket Booking", emoji:"🎬", color:"#22d3ee",
    desc:"Full-stack ticket booking platform with real-time seat selection, secure payment gateway integration, and instant e-ticket generation.",
    tech:["React.js","Node.js","MongoDB","Express.js","Stripe API"] },
  { title:"Blood Donation Management", emoji:"🩸", color:"#f87171",
    desc:"Comprehensive system connecting donors and recipients, managing blood bank inventory with emergency alerts and geo-location features.",
    tech:["React.js","Node.js","MongoDB","JWT","Leaflet.js"] },
  { title:"Calendar Communication Tracker", emoji:"📅", color:"#818cf8",
    desc:"AI-assisted smart calendar that tracks communications, auto-schedules follow-ups, and generates analytics on interaction patterns.",
    tech:["React.js","Firebase","Google Calendar API","Node.js"] },
  { title:"NO₂ Prediction CNN+Transformer", emoji:"🌍", color:"#34d399",
    desc:"Hybrid deep learning architecture fusing CNN feature extraction with Transformer attention for high-accuracy air quality forecasting.",
    tech:["Python","TensorFlow","CNN","Transformer","NumPy","Pandas"] },
  { title:"Crop Recommendation System", emoji:"🌾", color:"#fbbf24",
    desc:"Ensemble ML model analyzing soil pH, temperature, rainfall, and crop history to recommend optimal crops with 94% accuracy.",
    tech:["Python","Scikit-learn","Flask","React.js","Pandas"] },
  { title:"A Glimpse Life App", emoji:"✨", color:"#c084fc",
    desc:"Wellness and lifestyle app delivering personalized daily insights, guided habit streaks, and motivational journaling with beautiful UX.",
    tech:["React Native","Node.js","MongoDB","Firebase","Expo"] },
];

const SERVICES = [
  { title:"Frontend Development", icon:<Monitor size={26}/>, color:"#22d3ee",
    desc:"Pixel-perfect, performant UIs with React.js, responsive design systems, and delightful micro-interactions." },
  { title:"Backend Development",  icon:<Server size={26}/>,  color:"#a855f7",
    desc:"Scalable REST APIs and server-side logic using Node.js, Express.js with JWT auth and optimized database queries." },
  { title:"MERN Stack Apps",      icon:<Layers size={26}/>,  color:"#f472b6",
    desc:"End-to-end full-stack applications from database architecture to polished UI, production-ready and cloud-deployed." },
  { title:"Web Development",      icon:<Globe size={26}/>,   color:"#34d399",
    desc:"Complete web solutions — from concept and wireframe to deployment on Vercel/Netlify with SEO optimization." },
  { title:"AI/ML Projects",       icon:<Cpu size={26}/>,     color:"#fb923c",
    desc:"Intelligent applications using TensorFlow, PyTorch, and scikit-learn — from data pipelines to model deployment." },
  { title:"Mobile Development",   icon:<Smartphone size={26}/>, color:"#60a5fa",
    desc:"Cross-platform mobile apps with React Native, smooth animations, and native-feel UX for iOS and Android." },
];

const EXP = [
  { role:"Placement Coordinator", org:"Sir Padampat Singhania University",
    period:"2023 – Present", icon:<Briefcase size={16}/>,
    desc:"Orchestrating campus recruitment drives, liaising with 40+ companies, and mentoring 200+ students for career readiness and mock interviews." },
  { role:"Industrial Intern", org:"UltraTech Cement Ltd.",
    period:"Summer 2023", icon:<Award size={16}/>,
    desc:"Worked on industrial automation data pipelines, SAP system integration, and process efficiency analysis using Python and Excel dashboards." },
  { role:"Full Stack Developer", org:"Freelance & Academic Projects",
    period:"2022 – Present", icon:<Code size={16}/>,
    desc:"Delivered 6+ production-grade web applications using MERN stack, integrated AI/ML models, and maintained clean Git workflows across all projects." },
];

const EDUCATION = [
  {
    level: "B.Tech — Computer Science Engineering",
    institution: "Sir Padampat Singhania University",
    location: "Udaipur, Rajasthan",
    period: "2021 – 2025",
    grade: "CGPA: 8.4 / 10",
    icon: "🎓",
    color: "#22d3ee",
    highlights: ["Data Structures & Algorithms","AI/ML","Database Management","Full Stack Development","Cloud Computing"],
    badge: "Graduate",
  },
  {
    level: "12th — Science (PCM + CS)",
    institution: "Delhi Public School",
    location: "Patna, Bihar",
    period: "2019 – 2021",
    grade: "Percentage: 88.4%",
    icon: "🏫",
    color: "#a855f7",
    highlights: ["Physics","Chemistry","Mathematics","Computer Science","English"],
    badge: "Senior Secondary",
  },
  {
    level: "10th — Secondary Education",
    institution: "St. Michael's High School",
    location: "Patna, Bihar",
    period: "2018 – 2019",
    grade: "Percentage: 91.2%",
    icon: "🏆",
    color: "#34d399",
    highlights: ["Science","Mathematics","Social Studies","English","Hindi"],
    badge: "Secondary",
  },
];

const STATS = [
  { val:15, suf:"+", label:"Projects Built" },
  { val:12, suf:"+", label:"Technologies" },
  { val:20, suf:"+", label:"GitHub Repos" },
  { val:3,  suf:"+", label:"Years Coding" },
];

/* ═══════════════════════════════ HOOKS ═══════════════════════════════ */
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal,.reveal-l,.reveal-r").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function useTyper(words) {
  const [text, setText] = useState("");
  const [wi, setWi]     = useState(0);
  const [ci, setCi]     = useState(0);
  const [del, setDel]   = useState(false);
  useEffect(() => {
    const word = words[wi];
    const speed = del ? 45 : 85;
    const t = setTimeout(() => {
      if (!del) {
        setText(word.slice(0, ci + 1));
        if (ci + 1 === word.length) { setTimeout(() => setDel(true), 1600); }
        else setCi(c => c + 1);
      } else {
        setText(word.slice(0, ci - 1));
        if (ci - 1 === 0) { setDel(false); setWi(w => (w + 1) % words.length); setCi(0); }
        else setCi(c => c - 1);
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, wi, ci, words]);
  return text;
}

/* ═══════════════════════════════ COMPONENTS ═══════════════════════════════ */

function Loading({ done }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setP(v => { if (v >= 100) { clearInterval(t); setTimeout(done, 300); return 100; } return v + 2; }), 40);
    return () => clearInterval(t);
  }, [done]);
  return (
    <div style={{ position:"fixed", inset:0, background:"#020617",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      zIndex:999999, gap:24 }}>
      <div className="load-ring" />
      <span className="g-text" style={{ fontFamily:"Outfit,sans-serif", fontSize:26, fontWeight:800 }}>
        Bittu Kumar
      </span>
      <div style={{ width:180, height:2, background:"rgba(255,255,255,.06)", borderRadius:1, overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${p}%`, background:"linear-gradient(90deg,#22d3ee,#a855f7)", borderRadius:1, transition:"width .08s" }} />
      </div>
      <span style={{ color:"#475569", fontSize:12, letterSpacing:".18em" }}>LOADING — {p}%</span>
    </div>
  );
}

function Cursor() {
  const dotRef  = useRef(null);
  const ringRef = useRef(null);
  useEffect(() => {
    const onMove = e => {
      const x = e.clientX, y = e.clientY;
      if (dotRef.current)  { dotRef.current.style.left  = x+"px"; dotRef.current.style.top  = y+"px"; }
      if (ringRef.current) { setTimeout(() => { if(ringRef.current){ ringRef.current.style.left = x+"px"; ringRef.current.style.top = y+"px"; }},80); }
    };
    const onEnter = () => { dotRef.current?.classList.add("hover"); ringRef.current?.classList.add("hover"); };
    const onLeave = () => { dotRef.current?.classList.remove("hover"); ringRef.current?.classList.remove("hover"); };
    window.addEventListener("mousemove", onMove);
    document.querySelectorAll("a,button").forEach(el => { el.addEventListener("mouseenter", onEnter); el.addEventListener("mouseleave", onLeave); });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (<><div ref={dotRef} className="cur-dot"/><div ref={ringRef} className="cur-ring"/></>);
}

function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const W = el.clientWidth, H = el.clientHeight;
    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(70, W / H, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: el, alpha: true, antialias: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.position.z = 6;

    const N = 2200;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const r = 2 + Math.random() * 8;
      pos[i*3]   = r * Math.sin(phi) * Math.cos(theta);
      pos[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i*3+2] = r * Math.cos(phi);
      const t = Math.random();
      col[i*3]   = t < .5 ? 0.133 : 0.659;
      col[i*3+1] = t < .5 ? 0.827 : 0.333;
      col[i*3+2] = t < .5 ? 0.933 : 0.969;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size:.05, vertexColors:true, transparent:true, opacity:.85, sizeAttenuation:true }));
    scene.add(pts);

    const icoG = new THREE.IcosahedronGeometry(1.6, 1);
    const icoM = new THREE.MeshBasicMaterial({ color:0x22d3ee, wireframe:true, transparent:true, opacity:.07 });
    const ico  = new THREE.Mesh(icoG, icoM);
    scene.add(ico);

    const torG = new THREE.TorusGeometry(2.6, .012, 16, 120);
    const torM = new THREE.MeshBasicMaterial({ color:0xa855f7, transparent:true, opacity:.25 });
    const tor  = new THREE.Mesh(torG, torM);
    tor.rotation.x = Math.PI / 5;
    scene.add(tor);

    const tor2G = new THREE.TorusGeometry(3.4, .008, 16, 120);
    const tor2M = new THREE.MeshBasicMaterial({ color:0x22d3ee, transparent:true, opacity:.14 });
    const tor2  = new THREE.Mesh(tor2G, tor2M);
    tor2.rotation.x = -Math.PI / 4;
    tor2.rotation.z = Math.PI / 6;
    scene.add(tor2);

    let mx = 0, my = 0;
    const onMouse = e => { mx = (e.clientX/window.innerWidth - .5) * .6; my = (e.clientY/window.innerHeight - .5) * .6; };
    window.addEventListener("mousemove", onMouse);

    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      pts.rotation.y += .0008; pts.rotation.x += .0005;
      ico.rotation.y += .002;  ico.rotation.x += .001;
      tor.rotation.z += .003;  tor2.rotation.y += .004;
      camera.position.x += (mx - camera.position.x) * .04;
      camera.position.y += (-my - camera.position.y) * .04;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!el) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);
  return <canvas ref={ref} style={{ position:"absolute", inset:0, width:"100%", height:"100%", zIndex:0 }} />;
}

function Navbar({ active, prog }) {
  const [scrolled, setScrolled] = useState(false);
  const [mob, setMob]           = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const go = id => { document.getElementById(id)?.scrollIntoView({ behavior:"smooth" }); setMob(false); };
  return (
    <>
      <div id="scroll-bar" style={{ width:`${prog}%` }} />
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:1000, height:60,
        display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 40px",
        background: scrolled ? "rgba(2,6,23,.88)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(34,211,238,.07)" : "none",
        transition:"all .3s" }}>
        <button onClick={() => go("home")} style={{ background:"none", border:"none", cursor:"none" }}>
          <span className="g-text" style={{ fontFamily:"Outfit,sans-serif", fontSize:22, fontWeight:900 }}>BK
            <span style={{ color:"#22d3ee" }}>.</span>
          </span>
        </button>

        <div className="desk-nav" style={{ display:"flex", gap:28, alignItems:"center" }}>
          {NAV.map(n => (
            <button key={n} className={`nav-link${active===n.toLowerCase()?" active":""}`}
              onClick={() => go(n.toLowerCase())}>{n}</button>
          ))}
        </div>

        <button className="btn-primary desk-nav" style={{ padding:"8px 20px", fontSize:13, borderRadius:9, display:"flex" }}
          onClick={() => go("contact")}>
          <span>Hire Me</span>
        </button>

        <button className="mob-menu-btn" onClick={() => setMob(!mob)}
          style={{ background:"none", border:"none", color:"#f8fafc", cursor:"none", display:"flex" }}>
          {mob ? <X size={22}/> : <Menu size={22}/>}
        </button>
      </nav>

      {mob && (
        <div style={{ position:"fixed", top:60, left:0, right:0, zIndex:999,
          background:"rgba(2,6,23,.97)", backdropFilter:"blur(20px)",
          borderBottom:"1px solid rgba(34,211,238,.08)",
          padding:"16px 20px 24px", animation:"slideMenu .25s ease" }}>
          {NAV.map(n => (
            <button key={n} onClick={() => go(n.toLowerCase())}
              style={{ display:"block", background: active===n.toLowerCase() ? "rgba(34,211,238,.07)" : "none",
                border:"none", width:"100%", textAlign:"left", padding:"11px 14px",
                borderRadius:8, color: active===n.toLowerCase() ? "#22d3ee" : "#94a3b8",
                fontSize:15, fontWeight:500, marginBottom:2, cursor:"none",
                fontFamily:"'DM Sans',sans-serif" }}>
              {n}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function Hero() {
  const typed = useTyper(["Full Stack Developer","MERN Stack Developer","AI Enthusiast","Problem Solver"]);
  return (
    <section id="home" className="mesh-bg grid-overlay" style={{ minHeight:"100vh", display:"flex",
      alignItems:"center", position:"relative", overflow:"hidden", width:"100%" }}>
      <ParticleCanvas />
      <div style={{ position:"absolute", inset:0, zIndex:1, pointerEvents:"none",
        background:"radial-gradient(ellipse 50% 50% at 50% 50%,rgba(34,211,238,.06) 0%,transparent 70%)" }} />

      <div className="container" style={{ position:"relative", zIndex:2, paddingTop:100, paddingBottom:80,
        display:"flex", gap:40, alignItems:"center", flexWrap:"wrap" }}>
        <div style={{ flex:"1 1 460px", minWidth:280 }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"6px 14px",
            borderRadius:100, background:"rgba(34,211,238,.08)", border:"1px solid rgba(34,211,238,.2)",
            marginBottom:24, animation:"fadeUp .5s ease both" }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:"#22c55e",
              boxShadow:"0 0 6px #22c55e", display:"inline-block" }} />
            <span style={{ color:"#22d3ee", fontSize:12, fontWeight:600, letterSpacing:".1em" }}>
              OPEN TO OPPORTUNITIES
            </span>
          </div>

          <h1 style={{ fontFamily:"Outfit,sans-serif", fontSize:"clamp(36px,5.5vw,68px)",
            fontWeight:900, lineHeight:1.08, marginBottom:16, letterSpacing:"-1px",
            animation:"fadeUp .5s .15s ease both", opacity:0 }}>
            Hi, I'm <span className="g-text2">Bittu Kumar</span>
          </h1>

          <div style={{ fontSize:"clamp(16px,2.2vw,24px)", fontWeight:500, marginBottom:18,
            display:"flex", alignItems:"center", gap:6, flexWrap:"wrap",
            animation:"fadeUp .5s .3s ease both", opacity:0 }}>
            <span style={{ color:"#64748b" }}>I build as a </span>
            <span className="type-cursor g-text" style={{ fontWeight:700 }}>{typed}</span>
          </div>

          <p style={{ color:"#94a3b8", fontSize:15, lineHeight:1.85, maxWidth:580, marginBottom:36,
            animation:"fadeUp .5s .45s ease both", opacity:0 }}>
            B.Tech CSE student at <strong style={{ color:"#e2e8f0", fontWeight:500 }}>Sir Padampat Singhania University</strong>,
            Bihar, India. I craft scalable web applications and AI-powered solutions
            that bridge the gap between technology and real-world impact.
          </p>

          <div style={{ display:"flex", gap:14, flexWrap:"wrap", marginBottom:40,
            animation:"fadeUp .5s .6s ease both", opacity:0 }}>
            <button className="btn-primary" style={{ padding:"14px 30px", fontSize:15, borderRadius:11 }}>
              <span><Download size={17}/> Resume</span>
            </button>
            <button className="btn-outline" style={{ padding:"13px 28px", fontSize:15,
              display:"flex", alignItems:"center", gap:8 }}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior:"smooth" })}>
              <Mail size={17}/> Contact Me
            </button>
          </div>

          <div style={{ display:"flex", gap:12, animation:"fadeUp .5s .75s ease both", opacity:0 }}>
            {[
              { icon:<Github size={18}/>,    href:"https://github.com",    label:"GitHub" },
              { icon:<Linkedin size={18}/>,  href:"https://linkedin.com",  label:"LinkedIn" },
              { icon:<Mail size={18}/>,      href:"mailto:bittu@email.com",label:"Email" },
              { icon:<Instagram size={18}/>, href:"https://instagram.com", label:"Instagram" },
            ].map(({ icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="soc-icon" aria-label={label}>{icon}</a>
            ))}
          </div>
        </div>

        <div style={{ flex:"1 1 300px", display:"flex", justifyContent:"center",
          animation:"fadeIn .8s .4s ease both", opacity:0 }}>
          <div style={{ position:"relative", width:280, height:280 }}>
            <div className="anim-pulseC" style={{ position:"absolute", inset:-24, borderRadius:"50%",
              background:"radial-gradient(circle,rgba(34,211,238,.18) 0%,rgba(168,85,247,.1) 50%,transparent 70%)" }} />
            <div className="anim-float2" style={{ width:240, height:240, borderRadius:"50%", margin:"20px auto",
              background:"linear-gradient(135deg,rgba(34,211,238,.12),rgba(168,85,247,.12))",
              border:"1.5px solid rgba(34,211,238,.25)",
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:90,
              position:"relative",
              boxShadow:"0 0 40px rgba(34,211,238,.2),0 0 80px rgba(168,85,247,.1)" }}>
              👨‍💻
              {["⚛️","🐍","🟢"].map((e,i)=>(
                <div key={i} style={{ position:"absolute", width:36, height:36, borderRadius:"50%",
                  background:"rgba(10,22,40,.8)", border:"1px solid rgba(34,211,238,.3)",
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:16,
                  animation:`orbit${i+1} ${4+i*1.5}s linear infinite` }}>{e}</div>
              ))}
            </div>
            {[
              { t:"React", x:-28, y:28,  c:"#61dafb" },
              { t:"Node",  x:248, y:36,  c:"#68a063" },
              { t:"AI/ML", x:230, y:198, c:"#fb923c" },
              { t:"MongoDB",x:-40,y:196, c:"#47a248" },
            ].map(({t,x,y,c})=>(
              <div key={t} className="glass" style={{ position:"absolute", left:x, top:y,
                padding:"4px 11px", borderRadius:8, fontSize:11, fontWeight:600,
                color:c, border:`1px solid ${c}40`, whiteSpace:"nowrap",
                animation:`floatY ${2.5+Math.random()}s ease-in-out infinite` }}>{t}</div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ position:"absolute", bottom:28, left:"50%", transform:"translateX(-50%)",
        display:"flex", flexDirection:"column", alignItems:"center", gap:6, zIndex:2 }}>
        <span style={{ color:"#475569", fontSize:10, letterSpacing:".2em" }}>SCROLL</span>
        <div style={{ width:22, height:36, border:"1.5px solid rgba(34,211,238,.2)", borderRadius:11,
          display:"flex", justifyContent:"center", paddingTop:7 }}>
          <div className="anim-float" style={{ width:3, height:7, borderRadius:2, background:"#22d3ee" }} />
        </div>
      </div>
    </section>
  );
}

function Counter({ to, suf }) {
  const [v, setV] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let cur = 0;
        const step = () => { cur++; setV(cur); if (cur < to) setTimeout(step, 60); };
        step();
      }
    }, { threshold:.7 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref} className="g-text" style={{ fontFamily:"Outfit,sans-serif", fontSize:44, fontWeight:900 }}>{v}{suf}</span>;
}

function About() {
  useReveal();
  return (
    <section id="about" className="sec mesh-bg2">
      <div className="container">
        <div className="reveal" style={{ textAlign:"center", marginBottom:60 }}>
          <div className="sec-badge" style={{ background:"rgba(34,211,238,.07)", border:"1px solid rgba(34,211,238,.18)", color:"#22d3ee", marginBottom:16 }}>
            <Zap size={12}/> About Me
          </div>
          <h2 style={{ fontFamily:"Outfit,sans-serif", fontSize:"clamp(28px,4vw,46px)", fontWeight:800, letterSpacing:"-.5px" }}>
            Who I <span className="g-text">Am</span>
          </h2>
        </div>

        <div style={{ display:"flex", gap:48, flexWrap:"wrap", alignItems:"flex-start" }}>
          <div className="reveal-l" style={{ flex:"1 1 380px", minWidth:260 }}>
            <div className="glass" style={{ padding:32, borderRadius:20, border:"1px solid rgba(34,211,238,.08)", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", top:-30, right:-30, width:100, height:100,
                background:"radial-gradient(circle,rgba(34,211,238,.15),transparent)", borderRadius:"50%" }} />
              <div style={{ fontSize:52, marginBottom:16 }}>👨‍💻</div>
              <h3 style={{ fontFamily:"Outfit,sans-serif", fontSize:22, fontWeight:700, marginBottom:6 }}>Bittu Kumar</h3>
              <div className="g-text" style={{ fontSize:14, fontWeight:600, marginBottom:16 }}>
                B.Tech CSE • MERN Stack • AI Enthusiast
              </div>
              <p style={{ color:"#94a3b8", lineHeight:1.85, fontSize:14.5, marginBottom:14 }}>
                A driven Computer Science Engineering student at <strong style={{ color:"#e2e8f0", fontWeight:500 }}>Sir Padampat Singhania University, Udaipur</strong>.
                Specialized in building full-stack web applications with the MERN stack and developing AI/ML models that solve real-world problems.
              </p>
              <p style={{ color:"#94a3b8", lineHeight:1.85, fontSize:14.5 }}>
                Hailing from Bihar, India 🇮🇳 — I blend creative vision with technical depth to craft digital experiences that are both beautiful and impactful.
              </p>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginTop:20 }}>
                {[
                  { icon:<MapPin size={13}/>, t:"Bihar, India" },
                  { icon:<GraduationCap size={13}/>, t:"SPSU Udaipur" },
                  { icon:<Terminal size={13}/>, t:"MERN Stack" },
                  { icon:<Cpu size={13}/>, t:"AI / ML" },
                ].map(({icon,t})=>(
                  <span key={t} style={{ display:"inline-flex", alignItems:"center", gap:5, padding:"5px 12px",
                    borderRadius:8, background:"rgba(168,85,247,.1)", border:"1px solid rgba(168,85,247,.2)",
                    color:"#c084fc", fontSize:12, fontWeight:500 }}>{icon}{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal-r" style={{ flex:"1 1 340px", minWidth:260 }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:28 }}>
              {STATS.map(({val,suf,label})=>(
                <div key={label} className="glass" style={{ padding:"22px 20px", borderRadius:16,
                  border:"1px solid rgba(168,85,247,.12)", textAlign:"center" }}>
                  <Counter to={val} suf={suf}/>
                  <div style={{ color:"#64748b", fontSize:12, marginTop:4 }}>{label}</div>
                </div>
              ))}
            </div>

            {[
              { icon:<Code size={19}/>, title:"Full Stack Expertise", desc:"MERN stack, REST APIs, responsive systems" },
              { icon:<Cpu size={19}/>, title:"AI/ML Research",       desc:"Deep learning models, TensorFlow, PyTorch" },
              { icon:<Star size={19}/>, title:"Leadership & Growth", desc:"Placement coordinator, team mentor" },
            ].map(({icon,title,desc})=>(
              <div key={title} style={{ display:"flex", gap:14, padding:"14px 16px", borderRadius:12, marginBottom:12,
                background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.05)",
                transition:"all .3s", cursor:"default" }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor="rgba(34,211,238,.2)";e.currentTarget.style.background="rgba(34,211,238,.04)";}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,.05)";e.currentTarget.style.background="rgba(255,255,255,.02)";}}>
                <div style={{ width:42, height:42, borderRadius:10, minWidth:42,
                  background:"rgba(34,211,238,.1)", color:"#22d3ee",
                  display:"flex", alignItems:"center", justifyContent:"center" }}>{icon}</div>
                <div>
                  <div style={{ fontWeight:600, fontSize:14, marginBottom:2 }}>{title}</div>
                  <div style={{ color:"#64748b", fontSize:12.5 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Skills as Bubbles ── */
function Skills() {
  useReveal();
  return (
    <section id="skills" className="sec mesh-bg">
      <div className="container">
        <div className="reveal" style={{ textAlign:"center", marginBottom:64 }}>
          <div className="sec-badge" style={{ background:"rgba(168,85,247,.07)", border:"1px solid rgba(168,85,247,.2)", color:"#c084fc", marginBottom:16 }}>
            <Zap size={12}/> Technical Skills
          </div>
          <h2 style={{ fontFamily:"Outfit,sans-serif", fontSize:"clamp(28px,4vw,46px)", fontWeight:800, letterSpacing:"-.5px" }}>
            My <span className="g-text">Expertise</span>
          </h2>
          <p style={{ color:"#64748b", marginTop:12, fontSize:15 }}>
            A curated stack of technologies I work with to build exceptional products
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(340px, 1fr))", gap:24 }}>
          {SKILL_CATEGORIES.map((cat, ci) => (
            <div key={cat.label} className="reveal glass" style={{ padding:"28px 24px", borderRadius:20,
              border:`1px solid ${cat.color}18`, transitionDelay:`${ci*80}ms`,
              background:`linear-gradient(135deg,${cat.color}06,rgba(10,22,40,.4))` }}>
              {/* Category Header */}
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
                <div style={{ width:10, height:10, borderRadius:"50%", background:cat.color,
                  boxShadow:`0 0 10px ${cat.color}` }} />
                <h3 style={{ fontFamily:"Outfit,sans-serif", fontWeight:700, fontSize:16, color:cat.color }}>
                  {cat.label}
                </h3>
                <div style={{ flex:1, height:1, background:`linear-gradient(90deg,${cat.color}40,transparent)` }} />
              </div>
              {/* Bubbles */}
              <div style={{ display:"flex", flexWrap:"wrap", gap:10 }}>
                {cat.skills.map((sk, si) => (
                  <div key={sk.name} className="skill-bubble"
                    style={{ background:cat.bg, border:`1.5px solid ${cat.border}`,
                      color:cat.color, animationDelay:`${ci*100 + si*60}ms` }}>
                    <span style={{ fontSize:16, lineHeight:1 }}>{sk.icon}</span>
                    <span>{sk.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="sec mesh-bg2">
      <div className="container">
        <div className="reveal" style={{ textAlign:"center", marginBottom:60 }}>
          <div className="sec-badge" style={{ background:"rgba(240,171,252,.07)", border:"1px solid rgba(240,171,252,.2)", color:"#f0abfc", marginBottom:16 }}>
            <Globe size={12}/> Projects
          </div>
          <h2 style={{ fontFamily:"Outfit,sans-serif", fontSize:"clamp(28px,4vw,46px)", fontWeight:800, letterSpacing:"-.5px" }}>
            Featured <span className="g-text">Work</span>
          </h2>
          <p style={{ color:"#64748b", marginTop:12, fontSize:15 }}>
            Projects that reflect real-world impact and technical depth
          </p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(315px,1fr))", gap:20 }}>
          {PROJECTS.map((p,i)=><ProjectCard key={p.title} p={p} i={i}/>)}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ p, i }) {
  const [hov, setHov] = useState(false);
  return (
    <div className={`proj-card glass reveal`} style={{ borderRadius:18, overflow:"hidden",
      border:"1px solid rgba(255,255,255,.07)", transitionDelay:`${i*80}ms` }}
      onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}>
      <div style={{ height:148, background:`linear-gradient(135deg,${p.color}22,${p.color}08)`,
        borderBottom:`1px solid ${p.color}25`,
        display:"flex", alignItems:"center", justifyContent:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ fontSize:60, filter:hov?"drop-shadow(0 0 18px rgba(255,255,255,.25))":"none",
          transform:hov?"scale(1.12)":"scale(1)", transition:"all .4s" }}>{p.emoji}</div>
        <div style={{ position:"absolute", inset:0,
          background:`radial-gradient(ellipse at center,${p.color}18,transparent)`,
          opacity:hov?1:0, transition:"opacity .4s" }} />
      </div>
      <div style={{ padding:"22px 22px 20px" }}>
        <h3 style={{ fontFamily:"Outfit,sans-serif", fontWeight:700, fontSize:16.5, marginBottom:8, lineHeight:1.3 }}>{p.title}</h3>
        <p style={{ color:"#94a3b8", fontSize:13.5, lineHeight:1.7, marginBottom:14 }}>{p.desc}</p>
        <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:18 }}>
          {p.tech.map(t=>(
            <span key={t} style={{ padding:"3px 10px", borderRadius:6, fontSize:11.5, fontWeight:500,
              background:`${p.color}14`, border:`1px solid ${p.color}28`, color:p.color }}>{t}</span>
          ))}
        </div>
        <div style={{ display:"flex", gap:10 }}>
          <button style={{ flex:1, padding:10, borderRadius:9, cursor:"none", fontSize:13, fontWeight:600,
            background:`${p.color}14`, border:`1px solid ${p.color}35`, color:p.color,
            display:"flex", alignItems:"center", justifyContent:"center", gap:6,
            transition:"all .25s", fontFamily:"'DM Sans',sans-serif" }}
            onMouseEnter={e=>{e.currentTarget.style.background=`${p.color}28`;}}
            onMouseLeave={e=>{e.currentTarget.style.background=`${p.color}14`;}} >
            <Github size={14}/> GitHub
          </button>
          <button className="btn-primary" style={{ flex:1, padding:10, fontSize:13, borderRadius:9 }}>
            <span><ExternalLink size={14}/> Live</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Experience() {
  useReveal();
  return (
    <section id="experience" className="sec mesh-bg">
      <div className="container">
        <div className="reveal" style={{ textAlign:"center", marginBottom:60 }}>
          <div className="sec-badge" style={{ background:"rgba(52,211,153,.07)", border:"1px solid rgba(52,211,153,.2)", color:"#34d399", marginBottom:16 }}>
            <Briefcase size={12}/> Experience
          </div>
          <h2 style={{ fontFamily:"Outfit,sans-serif", fontSize:"clamp(28px,4vw,46px)", fontWeight:800, letterSpacing:"-.5px" }}>
            My <span className="g-text">Journey</span>
          </h2>
        </div>
        <div style={{ maxWidth:860, margin:"0 auto", position:"relative", paddingLeft:52 }}>
          <div className="tl-line"/>
          {EXP.map((e,i)=>(
            <div key={e.role} className="reveal" style={{ position:"relative", marginBottom:32, transitionDelay:`${i*130}ms` }}>
              <div style={{ position:"absolute", left:-42, top:14, width:30, height:30, borderRadius:"50%",
                background:"linear-gradient(135deg,#22d3ee,#a855f7)", zIndex:1,
                display:"flex", alignItems:"center", justifyContent:"center", color:"white",
                boxShadow:"0 0 14px rgba(34,211,238,.45)" }}>{e.icon}</div>
              <div className="glass" style={{ padding:"22px 24px", borderRadius:16,
                border:"1px solid rgba(255,255,255,.07)", transition:"all .3s" }}
                onMouseEnter={el=>{el.currentTarget.style.borderColor="rgba(34,211,238,.25)";el.currentTarget.style.background="rgba(34,211,238,.03)";el.currentTarget.style.transform="translateX(6px)";}}
                onMouseLeave={el=>{el.currentTarget.style.borderColor="rgba(255,255,255,.07)";el.currentTarget.style.background="rgba(255,255,255,.04)";el.currentTarget.style.transform="translateX(0)";}}>
                <div style={{ display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8, marginBottom:6 }}>
                  <h3 style={{ fontFamily:"Outfit,sans-serif", fontWeight:700, fontSize:17 }}>{e.role}</h3>
                  <span style={{ padding:"3px 12px", borderRadius:100, fontSize:11.5, fontWeight:600,
                    background:"rgba(34,211,238,.1)", border:"1px solid rgba(34,211,238,.2)", color:"#22d3ee",
                    whiteSpace:"nowrap" }}>{e.period}</span>
                </div>
                <div className="g-text" style={{ fontWeight:600, fontSize:13.5, marginBottom:8 }}>{e.org}</div>
                <p style={{ color:"#94a3b8", fontSize:13.5, lineHeight:1.75 }}>{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Education Section ── */
function Education() {
  useReveal();
  return (
    <section id="education" className="sec mesh-bg2">
      <div className="container">
        <div className="reveal" style={{ textAlign:"center", marginBottom:64 }}>
          <div className="sec-badge" style={{ background:"rgba(96,165,250,.07)", border:"1px solid rgba(96,165,250,.2)", color:"#60a5fa", marginBottom:16 }}>
            <GraduationCap size={12}/> Education
          </div>
          <h2 style={{ fontFamily:"Outfit,sans-serif", fontSize:"clamp(28px,4vw,46px)", fontWeight:800, letterSpacing:"-.5px" }}>
            Academic <span className="g-text">Background</span>
          </h2>
          <p style={{ color:"#64748b", marginTop:12, fontSize:15 }}>
            My educational journey — from school to university
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))", gap:24 }}>
          {EDUCATION.map((edu, i) => (
            <div key={edu.level} className="edu-card glass reveal" style={{
              borderRadius:20, overflow:"hidden",
              border:`1px solid ${edu.color}20`,
              transitionDelay:`${i*120}ms`,
            }}>
              {/* Card top banner */}
              <div style={{ height:8, background:`linear-gradient(90deg,${edu.color},${edu.color}66,transparent)` }} />

              <div style={{ padding:"28px 26px" }}>
                {/* Icon + Badge row */}
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20 }}>
                  <div style={{ width:62, height:62, borderRadius:16,
                    background:`linear-gradient(135deg,${edu.color}22,${edu.color}08)`,
                    border:`1.5px solid ${edu.color}35`,
                    display:"flex", alignItems:"center", justifyContent:"center", fontSize:30 }}>
                    {edu.icon}
                  </div>
                  <span style={{ padding:"4px 14px", borderRadius:100, fontSize:11, fontWeight:700,
                    letterSpacing:".08em", textTransform:"uppercase",
                    background:`${edu.color}15`, border:`1px solid ${edu.color}35`, color:edu.color }}>
                    {edu.badge}
                  </span>
                </div>

                {/* Level */}
                <h3 style={{ fontFamily:"Outfit,sans-serif", fontWeight:800, fontSize:17, lineHeight:1.3,
                  marginBottom:8, color:"#f1f5f9" }}>
                  {edu.level}
                </h3>

                {/* Institution */}
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:4 }}>
                  <School size={14} color={edu.color}/>
                  <span style={{ color:edu.color, fontWeight:600, fontSize:14 }}>{edu.institution}</span>
                </div>

                {/* Location */}
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:16 }}>
                  <MapPin size={13} color="#475569"/>
                  <span style={{ color:"#64748b", fontSize:13 }}>{edu.location}</span>
                </div>

                {/* Period + Grade */}
                <div style={{ display:"flex", gap:10, marginBottom:20, flexWrap:"wrap" }}>
                  <span style={{ display:"inline-flex", alignItems:"center", gap:5, padding:"5px 12px",
                    borderRadius:8, background:"rgba(255,255,255,.05)", border:"1px solid rgba(255,255,255,.09)",
                    color:"#94a3b8", fontSize:12.5, fontWeight:500 }}>
                    📅 {edu.period}
                  </span>
                  <span style={{ display:"inline-flex", alignItems:"center", gap:5, padding:"5px 12px",
                    borderRadius:8, background:`${edu.color}14`, border:`1px solid ${edu.color}30`,
                    color:edu.color, fontSize:12.5, fontWeight:600 }}>
                    ⭐ {edu.grade}
                  </span>
                </div>

                {/* Subjects/Highlights */}
                <div>
                  <div style={{ fontSize:11, fontWeight:600, letterSpacing:".12em", textTransform:"uppercase",
                    color:"#475569", marginBottom:10 }}>Key Subjects</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                    {edu.highlights.map(h => (
                      <span key={h} style={{ padding:"4px 11px", borderRadius:6, fontSize:12, fontWeight:500,
                        background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.08)",
                        color:"#94a3b8" }}>{h}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Serv() {
  return (
    <section id="services" className="sec mesh-bg">
      <div className="container">
        <div className="reveal" style={{ textAlign:"center", marginBottom:60 }}>
          <div className="sec-badge" style={{ background:"rgba(251,146,60,.07)", border:"1px solid rgba(251,146,60,.2)", color:"#fb923c", marginBottom:16 }}>
            <Star size={12}/> Services
          </div>
          <h2 style={{ fontFamily:"Outfit,sans-serif", fontSize:"clamp(28px,4vw,46px)", fontWeight:800, letterSpacing:"-.5px" }}>
            What I <span className="g-text">Offer</span>
          </h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:20 }}>
          {SERVICES.map((s,i)=>(
            <div key={s.title} className={`svc-card glass reveal`} style={{ padding:"30px 28px", borderRadius:18,
              border:"1px solid rgba(255,255,255,.07)", transitionDelay:`${i*70}ms` }}>
              <div style={{ width:58, height:58, borderRadius:14, background:`${s.color}14`,
                border:`1px solid ${s.color}30`, display:"flex", alignItems:"center", justifyContent:"center",
                color:s.color, marginBottom:18, transition:"all .4s", position:"relative" }}>{s.icon}</div>
              <h3 style={{ fontFamily:"Outfit,sans-serif", fontWeight:700, fontSize:18, marginBottom:10 }}>{s.title}</h3>
              <p style={{ color:"#94a3b8", lineHeight:1.75, fontSize:14 }}>{s.desc}</p>
              <div style={{ display:"flex", alignItems:"center", gap:6, marginTop:20, color:s.color,
                fontSize:13.5, fontWeight:600, cursor:"default" }}>
                Learn More <ArrowRight size={15}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name:"", email:"", msg:"" });
  const [st, setSt]     = useState("idle");
  const go = () => { setSt("sending"); setTimeout(()=>setSt("done"), 2000); };
  return (
    <section id="contact" className="sec mesh-bg2">
      <div className="container">
        <div className="reveal" style={{ textAlign:"center", marginBottom:60 }}>
          <div className="sec-badge" style={{ background:"rgba(168,85,247,.07)", border:"1px solid rgba(168,85,247,.2)", color:"#c084fc", marginBottom:16 }}>
            <Mail size={12}/> Contact
          </div>
          <h2 style={{ fontFamily:"Outfit,sans-serif", fontSize:"clamp(28px,4vw,46px)", fontWeight:800, letterSpacing:"-.5px" }}>
            Let's <span className="g-text">Connect</span>
          </h2>
          <p style={{ color:"#64748b", marginTop:12, fontSize:15 }}>
            Open to opportunities, collaborations, and interesting conversations
          </p>
        </div>
        <div style={{ display:"flex", gap:48, flexWrap:"wrap" }}>
          <div className="reveal-l" style={{ flex:"1 1 280px", minWidth:240 }}>
            <h3 style={{ fontFamily:"Outfit,sans-serif", fontSize:20, fontWeight:700, marginBottom:16 }}>
              Ready to build something amazing?
            </h3>
            <p style={{ color:"#94a3b8", lineHeight:1.85, fontSize:14.5, marginBottom:28 }}>
              Whether it's a new project, collaboration, internship, or just a hi — 
              my inbox is always open. I'll get back to you within 24 hours.
            </p>
            {[
              { icon:<Mail size={19}/>,     label:"Email",    val:"bittukumar@email.com",      href:"mailto:bittukumar@email.com", c:"#22d3ee" },
              { icon:<Linkedin size={19}/>, label:"LinkedIn", val:"linkedin.com/in/bittukumar", href:"https://linkedin.com",       c:"#60a5fa" },
              { icon:<Github size={19}/>,   label:"GitHub",   val:"github.com/bittukumar",      href:"https://github.com",         c:"#c084fc" },
            ].map(({icon,label,val,href,c})=>(
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 16px",
                  borderRadius:12, marginBottom:12, textDecoration:"none",
                  background:"rgba(255,255,255,.03)", border:"1px solid rgba(255,255,255,.07)", transition:"all .3s" }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=`${c}40`;e.currentTarget.style.background=`${c}08`;e.currentTarget.style.transform="translateX(6px)";}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,.07)";e.currentTarget.style.background="rgba(255,255,255,.03)";e.currentTarget.style.transform="translateX(0)";}}>
                <div style={{ width:42, height:42, borderRadius:10, background:`${c}16`,
                  color:c, display:"flex", alignItems:"center", justifyContent:"center", minWidth:42 }}>{icon}</div>
                <div>
                  <div style={{ color:"#64748b", fontSize:11.5, fontWeight:500 }}>{label}</div>
                  <div style={{ color:"#e2e8f0", fontWeight:500, fontSize:13.5 }}>{val}</div>
                </div>
              </a>
            ))}
          </div>

          <div className="reveal-r" style={{ flex:"1 1 360px", minWidth:260 }}>
            {st==="done" ? (
              <div className="glass" style={{ padding:44, borderRadius:20, textAlign:"center",
                border:"1px solid rgba(34,211,153,.2)", animation:"scaleIn .4s ease" }}>
                <div style={{ fontSize:56, marginBottom:16 }}>✅</div>
                <h3 style={{ fontFamily:"Outfit,sans-serif", fontSize:22, fontWeight:700, marginBottom:8 }}>Message Sent!</h3>
                <p style={{ color:"#94a3b8", fontSize:14 }}>Thanks for reaching out. I'll reply within 24 hours!</p>
                <button className="btn-primary" style={{ marginTop:24, padding:"10px 24px", fontSize:14 }}
                  onClick={()=>{setSt("idle");setForm({name:"",email:"",msg:""});}}>
                  <span>Send Another</span>
                </button>
              </div>
            ) : (
              <div className="glass" style={{ padding:"28px 30px", borderRadius:20, border:"1px solid rgba(255,255,255,.07)" }}>
                <div style={{ marginBottom:18 }}>
                  <label style={{ display:"block", fontSize:13, fontWeight:600, color:"#94a3b8", marginBottom:7 }}>Full Name</label>
                  <input className="form-field" placeholder="Your name" value={form.name}
                    onChange={e=>setForm(p=>({...p,name:e.target.value}))} style={{ padding:"11px 14px" }}/>
                </div>
                <div style={{ marginBottom:18 }}>
                  <label style={{ display:"block", fontSize:13, fontWeight:600, color:"#94a3b8", marginBottom:7 }}>Email Address</label>
                  <input className="form-field" type="email" placeholder="you@example.com" value={form.email}
                    onChange={e=>setForm(p=>({...p,email:e.target.value}))} style={{ padding:"11px 14px" }}/>
                </div>
                <div style={{ marginBottom:24 }}>
                  <label style={{ display:"block", fontSize:13, fontWeight:600, color:"#94a3b8", marginBottom:7 }}>Message</label>
                  <textarea className="form-field" placeholder="Tell me about your project or just say hi…"
                    value={form.msg} onChange={e=>setForm(p=>({...p,msg:e.target.value}))}
                    rows={5} style={{ padding:"11px 14px", resize:"vertical" }}/>
                </div>
                <button className="btn-primary" disabled={st==="sending"}
                  style={{ width:"100%", padding:"13px", fontSize:15, borderRadius:11, opacity:st==="sending"?.65:1 }}
                  onClick={go}>
                  <span style={{ display:"flex", alignItems:"center", gap:8, justifyContent:"center" }}>
                    {st==="sending" ? "Sending…" : <><Send size={17}/> Send Message</>}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Attractive Footer ── */
function Footer() {
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });

  const techStack = ["React.js","Node.js","MongoDB","Python","TensorFlow","Express.js","Firebase","Docker"];
  const quickLinks = ["Home","About","Skills","Projects","Experience","Education","Services","Contact"];

  return (
    <footer className="footer-grad-border" style={{ position:"relative", overflow:"hidden",
      background:"linear-gradient(180deg,#010c1e 0%,#020617 100%)" }}>

      {/* Decorative background glows */}
      <div style={{ position:"absolute", top:-100, left:"10%", width:300, height:300, borderRadius:"50%",
        background:"radial-gradient(circle,rgba(34,211,238,.06),transparent)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:-80, right:"15%", width:250, height:250, borderRadius:"50%",
        background:"radial-gradient(circle,rgba(168,85,247,.07),transparent)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:0, left:"50%", transform:"translateX(-50%)", width:600, height:1,
        background:"linear-gradient(90deg,transparent,rgba(34,211,238,.2),rgba(168,85,247,.2),transparent)" }} />

      {/* Main footer content */}
      <div style={{ padding:"70px 40px 40px", position:"relative", zIndex:1 }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1.5fr", gap:48, marginBottom:56,
          flexWrap:"wrap" }}>

          {/* Brand column */}
          <div>
            <div style={{ marginBottom:20 }}>
              <span className="g-text" style={{ fontFamily:"Outfit,sans-serif", fontSize:36, fontWeight:900, letterSpacing:"-1px" }}>BK.</span>
              <div style={{ width:40, height:2, background:"linear-gradient(90deg,#22d3ee,#a855f7)", borderRadius:1, marginTop:6 }} />
            </div>
            <p style={{ color:"#475569", fontSize:14, lineHeight:1.9, marginBottom:24, maxWidth:280 }}>
              Full Stack Developer & AI Enthusiast crafting impactful digital solutions from Bihar, India 🇮🇳. 
              Turning ideas into elegant code, one commit at a time.
            </p>
            {/* Social links */}
            <div style={{ display:"flex", gap:10, marginBottom:24 }}>
              {[
                {icon:<Github size={16}/>,    href:"https://github.com",    c:"#c084fc", label:"GitHub"},
                {icon:<Linkedin size={16}/>,  href:"https://linkedin.com",  c:"#60a5fa", label:"LinkedIn"},
                {icon:<Mail size={16}/>,      href:"mailto:bittu@email.com",c:"#22d3ee", label:"Email"},
                {icon:<Instagram size={16}/>, href:"https://instagram.com", c:"#f472b6", label:"Instagram"},
              ].map(({icon,href,c,label})=>(
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ width:38, height:38, borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center",
                    background:"rgba(255,255,255,.04)", border:"1px solid rgba(255,255,255,.08)",
                    color:"#475569", textDecoration:"none", transition:"all .3s" }}
                  onMouseEnter={e=>{e.currentTarget.style.background=`${c}18`;e.currentTarget.style.borderColor=`${c}50`;e.currentTarget.style.color=c;e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow=`0 8px 20px ${c}30`;}}
                  onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,.04)";e.currentTarget.style.borderColor="rgba(255,255,255,.08)";e.currentTarget.style.color="#475569";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
                  {icon}
                </a>
              ))}
            </div>
            {/* Availability badge */}
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"7px 14px",
              borderRadius:100, background:"rgba(34,197,94,.08)", border:"1px solid rgba(34,197,94,.2)" }}>
              <span style={{ width:7, height:7, borderRadius:"50%", background:"#22c55e",
                boxShadow:"0 0 6px #22c55e", display:"inline-block" }} />
              <span style={{ color:"#4ade80", fontSize:12, fontWeight:600 }}>Available for Hire</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily:"Outfit,sans-serif", fontWeight:700, fontSize:14, color:"#f1f5f9",
              marginBottom:20, letterSpacing:".06em", textTransform:"uppercase" }}>Navigation</h4>
            <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
              {quickLinks.map(n=>(
                <button key={n} onClick={()=>go(n.toLowerCase())}
                  style={{ background:"none", border:"none", textAlign:"left", padding:"6px 0",
                    color:"#475569", fontSize:14, fontFamily:"'DM Sans',sans-serif",
                    cursor:"none", transition:"all .25s", display:"flex", alignItems:"center", gap:6 }}
                  onMouseEnter={e=>{e.currentTarget.style.color="#22d3ee";e.currentTarget.style.paddingLeft="8px";}}
                  onMouseLeave={e=>{e.currentTarget.style.color="#475569";e.currentTarget.style.paddingLeft="0";}}>
                  <span style={{ color:"rgba(34,211,238,.4)", fontSize:10 }}>▶</span>{n}
                </button>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 style={{ fontFamily:"Outfit,sans-serif", fontWeight:700, fontSize:14, color:"#f1f5f9",
              marginBottom:20, letterSpacing:".06em", textTransform:"uppercase" }}>Tech Stack</h4>
            <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
              {techStack.map((t,i)=>(
                <div key={t} style={{ display:"flex", alignItems:"center", gap:8, padding:"6px 0",
                  color:"#475569", fontSize:14, transition:"color .2s",
                  borderBottom:"1px solid rgba(255,255,255,.03)" }}>
                  <div style={{ width:6, height:6, borderRadius:"50%",
                    background:`hsl(${(i*40)}deg,70%,60%)`, flexShrink:0 }} />
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Contact & CTA */}
          <div>
            <h4 style={{ fontFamily:"Outfit,sans-serif", fontWeight:700, fontSize:14, color:"#f1f5f9",
              marginBottom:20, letterSpacing:".06em", textTransform:"uppercase" }}>Get In Touch</h4>

            <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:28 }}>
              {[
                { icon:"📧", label:"bittukumar@email.com", href:"mailto:bittukumar@email.com" },
                { icon:"💼", label:"linkedin.com/in/bittukumar", href:"https://linkedin.com" },
                { icon:"📍", label:"Patna, Bihar, India", href:"#" },
              ].map(({icon,label,href})=>(
                <a key={label} href={href}
                  style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none",
                    padding:"10px 12px", borderRadius:10,
                    background:"rgba(255,255,255,.02)", border:"1px solid rgba(255,255,255,.05)",
                    transition:"all .25s" }}
                  onMouseEnter={e=>{e.currentTarget.style.background="rgba(34,211,238,.05)";e.currentTarget.style.borderColor="rgba(34,211,238,.2)";}}
                  onMouseLeave={e=>{e.currentTarget.style.background="rgba(255,255,255,.02)";e.currentTarget.style.borderColor="rgba(255,255,255,.05)";}}>
                  <span style={{ fontSize:16 }}>{icon}</span>
                  <span style={{ color:"#64748b", fontSize:12.5 }}>{label}</span>
                </a>
              ))}
            </div>

            <button className="btn-primary" style={{ width:"100%", padding:"13px", fontSize:14, borderRadius:12 }}
              onClick={()=>go("contact")}>
              <span style={{ justifyContent:"center" }}><Send size={15}/> Send Message</span>
            </button>
          </div>
        </div>

        {/* Divider with gradient */}
        <div style={{ height:1, background:"linear-gradient(90deg,transparent,rgba(34,211,238,.15),rgba(168,85,247,.15),transparent)",
          marginBottom:28 }} />

        {/* Bottom bar */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
          <div style={{ color:"#334155", fontSize:13 }}>
            © 2025 <span style={{ background:"linear-gradient(135deg,#22d3ee,#a855f7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", fontWeight:700 }}>Bittu Kumar</span>
            &nbsp;— Designed & Built with ❤️ &nbsp;·&nbsp; Bihar, India 🇮🇳
          </div>
          <div style={{ display:"flex", gap:20 }}>
            {["Privacy","Terms","Sitemap"].map(l=>(
              <span key={l} style={{ color:"#334155", fontSize:12, cursor:"default",
                transition:"color .2s" }}
                onMouseEnter={e=>e.currentTarget.style.color="#22d3ee"}
                onMouseLeave={e=>e.currentTarget.style.color="#334155"}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

function BackTop() {
  const ref = useRef(null);
  useEffect(()=>{
    const h = ()=>{ if(ref.current) ref.current.classList.toggle("visible", window.scrollY>500); };
    window.addEventListener("scroll",h);
    return ()=>window.removeEventListener("scroll",h);
  },[]);
  return (
    <button id="back-top" ref={ref} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>
      <ChevronUp size={20}/>
    </button>
  );
}

/* ═══════════════════════════════ MAIN ═══════════════════════════════ */
export default function Portfolio() {
  const [loading, setLoading] = useState(true);
  const [active,  setActive]  = useState("home");
  const [prog,    setProg]    = useState(0);

  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap";
    document.head.appendChild(l);
  }, []);

  useEffect(() => {
    const h = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProg((window.scrollY / total) * 100);
      for (const id of [...NAV].reverse().map(n=>n.toLowerCase())) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 220) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", h, { passive:true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  if (loading) return (
    <><style dangerouslySetInnerHTML={{__html:CSS}}/><Loading done={()=>setLoading(false)}/></>
  );

  return (
    <div style={{ background:"#020617", minHeight:"100vh", overflowX:"hidden", width:"100%" }}>
      <style dangerouslySetInnerHTML={{__html:CSS}}/>
      <Cursor/>
      <Navbar active={active} prog={prog}/>
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <Experience/>
      <Education/>
      <Serv/>
      <Contact/>
      <Footer/>
      <BackTop/>
    </div>
  );
}