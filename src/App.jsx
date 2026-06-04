import { useState, useEffect } from "react";
import umich from './assets/umich.png';
import bmw from './assets/bmw.png';
import politics from './assets/politics.png';
import booth from './assets/booth.png';
import datapeople from './assets/datapeople.png';
import bain from './assets/bain.png';
import cs from './assets/cs.png';

const IMAGES = { umich, bmw, politics, booth, datapeople, bain, cs };

const CHARACTERS = [
  {
    num: 1, id: "umich", era: "Graduated 2019", name: "College Shadae", location: "Ann Arbor, MI",
    color: "#00274C", accent: "#FFCB05", tag: "STUDENT",
    story: "Go BLUE! MechE major; minor in German Studies and Computer Science. Obvious overachiever! Attended one of the biggest sports schools in the nation — never went to a football game....",
    skills: [{ label: "Curiosity", value: 99 }, { label: "Hustle", value: 85 }, { label: "Coffee Dependency", value: 70 }, { label: "Class Attendance", value: 88 }],
  },
  {
    num: 2, id: "bmw", era: "2020–2023", name: "Manufacturing Shadae", location: "Spartanburg, SC",
    color: "#1C2833", accent: "#FF6B00", tag: "ENGINEER",
    story: "BMW Manufacturing in Spartanburg, SC. Rotated through Vehicle Electronics, Quality Engineering and Continuous Improvement. Saved $480K in annual costs. Reduced downtime 20%. Wore the safety vest like a fashion statement.",
    skills: [{ label: "Process Optimization", value: 95 }, { label: "Continuous Improvement", value: 93 }, { label: "KPI Tracking", value: 88 }, { label: "Safety Vest Swag", value: 97 }],
  },
  {
    num: 3, id: "politics", era: "Side Quest 1", name: "Political Era Shadae", location: "Greenville, SC",
    color: "#5B2C6F", accent: "#E91E8C", tag: "ORGANIZER",
    story: "Political volunteering & community organizing. The side quest that became a core skill. Turns out stakeholder management is just a consulting word for something politicians have always known. The enamel pin era begins here.",
    skills: [{ label: "Networking", value: 99 }, { label: "Relationship Building", value: 98 }, { label: "Room Reading", value: 95 }, { label: "Managing Egos", value: 92 }],
  },
  {
    num: 4, id: "booth", era: "2023–2025", name: "Grad School Shadae", location: "Chicago, IL",
    color: "#800000", accent: "#FFD700", tag: "MBA",
    story: "UChicago Booth School of Business, MBA 2025. Brought a reality TV star to campus, took my first finance class and expanded my network. Met incredible people doing incredible things.",
    skills: [{ label: "Finance", value: 88 }, { label: "Networking", value: 99 }, { label: "Competitive Strategy", value: 94 }, { label: "Event Planning", value: 91 }],
  },
  {
    num: 5, id: "datapeople", era: "Side Quest 2", name: "Startup Shadae", location: "Remote",
    color: "#1B4332", accent: "#52B788", tag: "STARTUP",
    story: "MBA intern at Datapeople — an AI-powered talent acquisition platform. Worked directly with the Chief of Staff. Built databases of 200+ decision makers, helped shape conference strategy and company messaging campaigns.",
    skills: [{ label: "Lead Generation", value: 93 }, { label: "Business Development", value: 91 }, { label: "Product Marketing", value: 89 }, { label: "Scrappiness", value: 97 }],
  },
  {
    num: 6, id: "bain", era: "Summer 2024", name: "Consulting Intern Shadae", location: "Atlanta",
    color: "#154360", accent: "#76D7C4", tag: "CONSULTANT",
    story: "Bain & Company Summer Associate. Competitive benchmarking for healthcare staffing agencies, market entry analysis, stakeholder interviews, census-data market sizing models. Made some nice slides.",
    skills: [{ label: "Deck Building", value: 94 }, { label: "Market Sizing", value: 97 }, { label: "Client Comms", value: 95 }, { label: "Blazer Game", value: 99 }],
  },
  {
    num: 7, id: "cs", era: "2026 →", name: "C&S Shadae", location: "New York City",
    color: "#0D5C63", accent: "#F4A261", tag: "NOW",
    story: "Business Transformation Consultant @ Campana & Schott US, New York City. Looking forward to working with everyone!",
    skills: [{ label: "Pending Claravine Expert?", value: null }, { label: "Pending Change Mgmt Guru?", value: null }, { label: "Pending Scrum Product Owner?", value: null }, { label: "Flexibility & Excitement to Dive In", value: null }],
  },
];

const MBTI_TRAITS = [
  { label: "Extraverted", opposite: "Introverted", value: 86, color: "#4EADCE", side: "left" },
  { label: "Intuitive", opposite: "Observant", value: 61, color: "#E4A02A", side: "left" },
  { label: "Feeling", opposite: "Thinking", value: 65, color: "#33A474", side: "right" },
  { label: "Judging", opposite: "Prospecting", value: 63, color: "#9B6FC9", side: "left" },
  { label: "Turbulent", opposite: "Assertive", value: 82, color: "#E8677A", side: "right" },
];

const INFO_FACTS = [
  { icon: "📍", text: "Avid enamel pin collector" },
  { icon: "🍜", text: "Food courts > Restaurants" },
  { icon: "📚", text: "I love reading biographies, autobiographies & memoirs" },
  { icon: "🇪🇸", text: "Interested in getting serious and learning Spanish" },
];

function CSLogo({ scale = 1 }) {
  const w = 130 * scale, h = 130 * scale;
  return (
    <svg width={w} height={h} viewBox="0 0 130 130" xmlns="http://www.w3.org/2000/svg">
      <rect width="130" height="130" rx="22" fill="rgba(255,255,255,0.18)" />
      <rect width="130" height="130" rx="22" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
      <path d="M 68,28 A 28,28 0 1 0 68,62 L 58,62 A 18,18 0 1 1 58,28 Z" fill="white" />
      <path d="M 95,28 C 115,28 115,48 95,50 L 78,52 C 58,54 58,74 78,74 L 95,74 C 100,74 100,68 95,68 L 78,68 C 72,68 72,58 78,57 L 95,55 C 118,53 118,28 95,28 Z" fill="white" />
      <text x="65" y="96" textAnchor="middle" fill="white" fontFamily="'Nunito', Arial, sans-serif" fontWeight="800" fontSize="12" letterSpacing="0.3">Campana</text>
      <text x="65" y="112" textAnchor="middle" fill="white" fontFamily="'Nunito', Arial, sans-serif" fontWeight="800" fontSize="12" letterSpacing="0.3">Schott</text>
    </svg>
  );
}

function MbtiBar({ trait }) {
  const [filled, setFilled] = useState(false);
  useEffect(() => { const t = setTimeout(() => setFilled(true), 200); return () => clearTimeout(t); }, []);
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 4, alignItems: "baseline" }}>
        <span style={{ fontSize: 15, fontWeight: 900, color: trait.color, fontFamily: "Nunito,sans-serif" }}>{trait.value}%</span>
        <span style={{ fontSize: 13, fontWeight: 800, color: "#222", fontFamily: "Nunito,sans-serif" }}>{trait.label}</span>
      </div>
      <div style={{ height: 10, background: "#00000010", borderRadius: 99, overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", [trait.side === "left" ? "left" : "right"]: 0, width: filled ? `${trait.value}%` : "0%", height: "100%", background: trait.color, borderRadius: 99, transition: "width 1s ease 200ms" }} />
        <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 2, background: "#00000015", transform: "translateX(-50%)" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 3, fontSize: 9, color: "#999", fontFamily: "Nunito,sans-serif", fontWeight: 700 }}>
        <span>{trait.label}</span><span>{trait.opposite}</span>
      </div>
    </div>
  );
}

function SkillBar({ label, value, color }) {
  const [filled, setFilled] = useState(false);
  useEffect(() => { const t = setTimeout(() => setFilled(true), 100); return () => clearTimeout(t); }, [label]);
  const isQ = value === null;
  return (
    <div style={{ flex: 1, minWidth: 90, maxWidth: 140 }}>
      <div style={{ fontSize: 8, color: "#888", letterSpacing: 1, textTransform: "uppercase", fontFamily: "Nunito,sans-serif", fontWeight: 800, marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</div>
      <div style={{ height: 5, background: "#e5e5e5", borderRadius: 99, overflow: "hidden" }}>
        {isQ
          ? <div style={{ height: "100%", background: "repeating-linear-gradient(90deg,#ddd 0,#ddd 6px,transparent 6px,transparent 12px)" }} />
          : <div style={{ height: "100%", width: filled ? `${value}%` : "0%", background: `linear-gradient(90deg,${color}88,${color})`, borderRadius: 99, transition: "width 0.7s ease" }} />
        }
      </div>
      <div style={{ fontSize: 10, color: isQ ? "#bbb" : color, fontFamily: "Nunito,sans-serif", fontWeight: 900, marginTop: 2 }}>{isQ ? "?" : value}</div>
    </div>
  );
}

export default function App() {
  const [activeIdx, setActiveIdx] = useState(null);
  const [flipped, setFlipped] = useState(new Set());
  const [inputVal, setInputVal] = useState("");
  const [inputError, setInputError] = useState(false);
  const [overlay, setOverlay] = useState(null);
  const N = CHARACTERS.length;
  const char = activeIdx !== null ? CHARACTERS[activeIdx] : null;

  const getCardStyle = (i) => {
    if (activeIdx === null) {
      const spread = (i - (N - 1) / 2) * 56;
      const tilt = (i - (N - 1) / 2) * 3;
      return { position: "absolute", transform: `translateX(${spread}px) rotate(${tilt}deg)`, zIndex: i, transition: "all 0.55s cubic-bezier(.4,0,.2,1)", cursor: "pointer" };
    }
    const diff = i - activeIdx, abs = Math.abs(diff);
    if (abs > 2) return { display: "none" };
    const tx = diff * 310, tz = abs === 0 ? 0 : abs === 1 ? -160 : -300;
    const ry = diff * -46, scale = abs === 0 ? 1 : abs === 1 ? 0.76 : 0.58;
    const opacity = abs === 0 ? 1 : abs === 1 ? 0.65 : 0.3;
    return {
      position: "absolute",
      transform: `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`,
      opacity, zIndex: abs === 0 ? 20 : abs === 1 ? 10 : 2,
      transition: "all 0.55s cubic-bezier(.4,0,.2,1)",
      cursor: abs === 0 ? "default" : "pointer",
      transformOrigin: diff < 0 ? "right center" : diff > 0 ? "left center" : "center center",
    };
  };

  const goTo = (idx) => { setActiveIdx(idx); setFlipped(p => new Set([...p, idx])); setOverlay(null); setInputVal(""); setInputError(false); };

  const handleInput = (e) => {
    const v = e.target.value; setInputVal(v); setInputError(false);
    const n = parseInt(v);
    if (v === "") return;
    if (!isNaN(n) && n >= 1 && n <= N) goTo(n - 1);
    else if (v.length > 0) setInputError(true);
  };

  useEffect(() => {
    const hk = (e) => {
      if (activeIdx === null) return;
      if (e.key === "ArrowLeft") goTo(Math.max(0, activeIdx - 1));
      if (e.key === "ArrowRight") goTo(Math.min(N - 1, activeIdx + 1));
    };
    window.addEventListener("keydown", hk);
    return () => window.removeEventListener("keydown", hk);
  }, [activeIdx]);

  return (
    <div style={{ height: "100vh", background: "#F4F4F0", display: "flex", flexDirection: "column", overflow: "hidden", fontFamily: "Fredoka One, cursive", userSelect: "none" }}>
      <link href="https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700;800;900&family=Lora:ital,wght@1,600&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes fadeIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        .nav-btn { transition:all 0.2s; cursor:pointer; border:none; }
        .nav-btn:hover { transform:scale(1.12); }
        .nav-btn:active { transform:scale(0.92); }
        .top-btn { transition:all 0.2s; cursor:pointer; border:none; }
        .top-btn:hover { opacity:0.8; }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button { -webkit-appearance:none; margin:0; }
        ::-webkit-scrollbar { width:4px; }
        ::-webkit-scrollbar-thumb { background:#ccc; border-radius:99px; }
      `}</style>

      {/* TOP BAR */}
      <div style={{ background: "#fff", borderBottom: "1.5px solid #e8e8e8", padding: "8px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, gap: 12 }}>
        <div style={{ lineHeight: 1.15, minWidth: 180 }}>
          <div style={{ fontSize: 17, color: "#111", letterSpacing: 1.5 }}>SHADAE</div>
          <div style={{ fontSize: 17, color: "#111", letterSpacing: 1.5 }}>BOAKYE-YIADOM</div>
        </div>
        <div style={{ display: "flex", gap: 8, flex: 1, justifyContent: "center" }}>
          <button className="top-btn" onClick={() => setOverlay(v => v === "info" ? null : "info")}
            style={{ fontSize: 10, letterSpacing: 2, color: overlay === "info" ? "#fff" : "#555", background: overlay === "info" ? (char?.accent || "#F4A261") : "#f0f0f0", border: "1.5px solid #e0e0e0", borderRadius: 99, padding: "6px 16px", fontFamily: "Fredoka One,cursive" }}>
            ℹ️ INFO
          </button>
          <button className="top-btn" onClick={() => setOverlay(v => v === "mbti" ? null : "mbti")}
            style={{ fontSize: 10, letterSpacing: 2, color: overlay === "mbti" ? "#fff" : "#555", background: overlay === "mbti" ? (char?.accent || "#F4A261") : "#f0f0f0", border: "1.5px solid #e0e0e0", borderRadius: 99, padding: "6px 16px", fontFamily: "Fredoka One,cursive" }}>
            🧠 MYERS-BRIGGS
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 180, justifyContent: "flex-end" }}>
          <div style={{ fontSize: 11, color: "#888", fontFamily: "Nunito,sans-serif", fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", whiteSpace: "nowrap" }}>🎤 Pick 1–7:</div>
          <input type="number" min="1" max="7" value={inputVal} onChange={handleInput} placeholder="?"
            style={{ width: 52, height: 38, borderRadius: 10, textAlign: "center", fontSize: 20, fontFamily: "Fredoka One,cursive", background: inputError ? "#fff0f0" : "#f5f5f5", border: `2px solid ${inputError ? "#ff6b6b" : (char?.accent || "#ddd")}`, color: "#111", outline: "none", transition: "all 0.2s" }} />
          {inputError && <div style={{ fontSize: 10, color: "#e53935", fontFamily: "Nunito,sans-serif", fontWeight: 800 }}>1–7!</div>}
        </div>
      </div>

      {/* MAIN STAGE */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", perspective: "1200px" }}>
        <div style={{ position: "absolute", inset: 0, background: char ? `radial-gradient(ellipse at center,${char.accent}22 0%,transparent 65%)` : "radial-gradient(ellipse at center,#e0e0e022 0%,transparent 65%)", transition: "background 0.6s", pointerEvents: "none" }} />

        {activeIdx === null && (
          <div style={{ position: "absolute", top: 22, fontSize: 12, color: "#aaa", letterSpacing: 3, textTransform: "uppercase", fontFamily: "Nunito,sans-serif", fontWeight: 800, animation: "fadeIn 1s ease" }}>
            🎤 Pick a number 1–7 to reveal an era
          </div>
        )}

        {/* CARDS */}
        <div style={{ position: "relative", width: 420, height: 520, transformStyle: "preserve-3d" }}>
          {CHARACTERS.map((c, i) => {
            const isFlippedCard = flipped.has(i);
            const isCenter = activeIdx === i;
            return (
              <div key={c.id} onClick={() => !isCenter && activeIdx !== null && goTo(i)} style={getCardStyle(i)}>
                <div style={{ width: 420, height: 520, position: "relative", transformStyle: "preserve-3d", transition: "transform 0.7s cubic-bezier(.4,0,.2,1)", transform: isFlippedCard ? "rotateY(180deg)" : "rotateY(0deg)" }}>

                  {/* CARD BACK */}
                  <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", borderRadius: 24, overflow: "hidden" }}>
                    <div style={{ width: "100%", height: "100%", background: `linear-gradient(160deg, ${c.color} 0%, ${c.color}ee 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
                      <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(45deg,rgba(255,255,255,0.03) 0,rgba(255,255,255,0.03) 1px,transparent 0,transparent 50%)", backgroundSize: "20px 20px" }} />
                      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 5, background: c.accent }} />
                      <div style={{ position: "relative", zIndex: 1, fontSize: 160, lineHeight: 1, color: "rgba(255,255,255,0.18)", fontFamily: "Fredoka One,cursive", marginBottom: 0, userSelect: "none" }}>?</div>
                      <div style={{ width: 52, height: 52, borderRadius: "50%", background: c.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: c.color, fontWeight: 900, boxShadow: `0 4px 20px ${c.accent}55`, position: "relative", zIndex: 1, marginTop: 8 }}>
                        {c.num === 7 ? "★" : c.num}
                      </div>
                      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 5, background: c.accent }} />
                    </div>
                  </div>

                  {/* CARD FRONT */}
                  <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)", borderRadius: 24, overflow: "hidden", background: `linear-gradient(160deg,${c.color} 0%,${c.color}cc 100%)`, boxShadow: isCenter ? `0 24px 60px #00000033, 0 0 0 2px ${c.accent}88` : "0 8px 30px #00000022", display: "flex", flexDirection: "column" }}>
                    <div style={{ padding: "18px 20px 0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontSize: 9, letterSpacing: 3, color: c.accent, textTransform: "uppercase", marginBottom: 3 }}>{c.tag} · {c.era}</div>
                        <div style={{ fontSize: 22, color: "#fff", lineHeight: 1 }}>{c.name}</div>
                        <div style={{ fontSize: 11, color: "#ffffff88", fontFamily: "Nunito,sans-serif", marginTop: 3 }}>📍 {c.location}</div>
                      </div>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", background: c.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: c.color, fontWeight: 900, flexShrink: 0, boxShadow: `0 0 14px ${c.accent}66` }}>
                        {c.num}
                      </div>
                    </div>
                    <div style={{ flex: 1, display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden", position: "relative" }}>
                      <img src={IMAGES[c.id]} alt={c.name} style={{ height: "92%", width: "100%", objectFit: "contain", objectPosition: "bottom center" }} />
                      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, background: `linear-gradient(to top,${c.color} 0%,transparent 100%)` }} />
                    </div>
                    <div style={{ height: 4, background: c.accent, flexShrink: 0 }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* INFO OVERLAY */}
        {overlay === "info" && (
          <div style={{ position: "absolute", width: 420, height: 520, borderRadius: 24, overflow: "hidden", background: "#fff", border: "1.5px solid #eee", display: "flex", flexDirection: "column", zIndex: 30, animation: "fadeIn 0.35s cubic-bezier(.3,1.4,.5,1)", boxShadow: "0 24px 60px #00000022" }}>
            <div style={{ background: "linear-gradient(90deg,#F4A261,#E91E8C)", height: 5, flexShrink: 0 }} />
            <div style={{ padding: "14px 20px 10px", borderBottom: "1.5px solid #f0f0f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 20, color: "#111" }}>About Me</div>
              <button onClick={() => setOverlay(null)} style={{ background: "#f0f0f0", border: "none", color: "#555", borderRadius: "50%", width: 30, height: 30, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "14px 20px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                {[["📅 Birthday","July 5"],["📍 Hometown","Brooklyn, NY"],["🏙️ Based In","New York City"],["🧠 Myers-Briggs","ENFJ-T"]].map(([l,v]) => (
                  <div key={l} style={{ background: "#fafaf8", borderRadius: 10, padding: "10px 12px", border: "1.5px solid #eee" }}>
                    <div style={{ fontSize: 9, color: "#aaa", letterSpacing: 2, textTransform: "uppercase", fontFamily: "Nunito,sans-serif", fontWeight: 800, marginBottom: 3 }}>{l}</div>
                    <div style={{ fontSize: 13, color: "#111", fontFamily: "Nunito,sans-serif", fontWeight: 800 }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: "#fafaf8", borderRadius: 12, padding: "12px 14px", marginBottom: 14, border: "1.5px solid #eee" }}>
                <div style={{ fontSize: 9, color: "#aaa", letterSpacing: 2, textTransform: "uppercase", fontFamily: "Nunito,sans-serif", fontWeight: 800, marginBottom: 6 }}>⭐ Favourite Quote</div>
                <div style={{ fontSize: 13, color: "#333", fontFamily: "Lora,serif", fontStyle: "italic", lineHeight: 1.65 }}>"If you're not failing, you're not trying."</div>
              </div>
              <div style={{ fontSize: 9, color: "#aaa", letterSpacing: 2, textTransform: "uppercase", fontFamily: "Nunito,sans-serif", fontWeight: 800, marginBottom: 10 }}>🎲 Fun Facts</div>
              {INFO_FACTS.map((f, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, background: "#fafaf8", borderRadius: 9, padding: "9px 12px", border: "1.5px solid #eee" }}>
                  <span style={{ fontSize: 16, flexShrink: 0 }}>{f.icon}</span>
                  <span style={{ fontSize: 12, color: "#444", fontFamily: "Nunito,sans-serif", fontWeight: 600, lineHeight: 1.5 }}>{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MBTI OVERLAY */}
        {overlay === "mbti" && (
          <div style={{ position: "absolute", width: 420, height: 520, borderRadius: 24, overflow: "hidden", background: "#fff", border: "1.5px solid #eee", display: "flex", flexDirection: "column", zIndex: 30, animation: "fadeIn 0.35s cubic-bezier(.3,1.4,.5,1)", boxShadow: "0 24px 60px #00000022" }}>
            <div style={{ background: "linear-gradient(90deg,#4EADCE,#9B6FC9,#E8677A)", height: 5, flexShrink: 0 }} />
            <div style={{ padding: "14px 20px 10px", borderBottom: "1.5px solid #f0f0f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 11, color: "#4EADCE", letterSpacing: 3, textTransform: "uppercase", fontFamily: "Nunito,sans-serif", fontWeight: 800, marginBottom: 2 }}>Personality Type</div>
                <div style={{ fontSize: 20, color: "#111" }}>Protagonist — ENFJ-T</div>
              </div>
              <button onClick={() => setOverlay(null)} style={{ background: "#f0f0f0", border: "none", color: "#555", borderRadius: "50%", width: 30, height: 30, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
            </div>
            <div style={{ flex: 1, padding: "16px 20px", overflowY: "auto" }}>
              {MBTI_TRAITS.map((t, i) => <MbtiBar key={i} trait={t} />)}
            </div>
          </div>
        )}

        {/* Story */}
        {!overlay && char && (
          <div key={char.id + "s"} style={{ maxWidth: 480, textAlign: "center", padding: "14px 24px 0", animation: "fadeIn 0.4s ease" }}>
            <p style={{ fontSize: 13, color: "#555", lineHeight: 1.75, fontFamily: "Nunito,sans-serif", fontWeight: 600, margin: 0 }}>{char.story}</p>
          </div>
        )}

        {/* Nav arrows */}
        {activeIdx !== null && !overlay && (
          <>
            <button className="nav-btn" onClick={() => goTo(Math.max(0, activeIdx - 1))} disabled={activeIdx === 0}
              style={{ position: "absolute", left: 20, top: "42%", width: 50, height: 50, borderRadius: "50%", background: activeIdx === 0 ? "#f0f0f0" : "#fff", border: "1.5px solid #ddd", fontSize: 22, color: activeIdx === 0 ? "#ccc" : "#333", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 10px #00000010" }}>‹</button>
            <button className="nav-btn" onClick={() => goTo(Math.min(N - 1, activeIdx + 1))} disabled={activeIdx === N - 1}
              style={{ position: "absolute", right: 20, top: "42%", width: 50, height: 50, borderRadius: "50%", background: activeIdx === N - 1 ? "#f0f0f0" : "#fff", border: "1.5px solid #ddd", fontSize: 22, color: activeIdx === N - 1 ? "#ccc" : "#333", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 10px #00000010" }}>›</button>
          </>
        )}
      </div>

      {/* BOTTOM BAR */}
      <div style={{ background: "#fff", borderTop: "1.5px solid #eaeaea", padding: "10px 24px", display: "flex", alignItems: "center", gap: 16, flexShrink: 0, minHeight: 64, overflowX: "auto" }}>
        {char ? (
          char.id === "cs" ? (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ fontSize: 9, color: "#bbb", letterSpacing: 2, textTransform: "uppercase", fontFamily: "Nunito,sans-serif", fontWeight: 800 }}>Looking forward to building new skills</div>
              <div style={{ height: 10, background: "#f0f0f0", borderRadius: 99, overflow: "hidden", width: "100%", position: "relative" }}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #F4A26155, #F4A261cc, #F4A26155)", borderRadius: 99, backgroundSize: "200% 100%", animation: "shimmer 2s ease-in-out infinite" }} />
              </div>
            </div>
          ) : (
            <>
              <div style={{ fontSize: 9, color: "#bbb", letterSpacing: 2, textTransform: "uppercase", fontFamily: "Nunito,sans-serif", fontWeight: 800, whiteSpace: "nowrap", flexShrink: 0 }}>ERA SKILLS</div>
              <div style={{ display: "flex", gap: 20, flex: 1 }}>
                {char.skills.map((s, i) => (
                  <div key={s.label} style={{ animation: `fadeIn 0.3s ease ${i * 80}ms both` }}>
                    <SkillBar label={s.label} value={s.value} color={char.accent} />
                  </div>
                ))}
              </div>
            </>
          )
        ) : (
          <div style={{ margin: "0 auto", fontSize: 16, color: "#111", fontFamily: "Fredoka One,cursive", letterSpacing: 3, textTransform: "uppercase" }}>Campana &amp; Schott Intro</div>
        )}
      </div>
    </div>
  );
}
