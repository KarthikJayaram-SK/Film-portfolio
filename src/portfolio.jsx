import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";

const SOFTWARES = [
  { name: "Final Draft", icon: "📝", color: "#4fc3f7" },
  { name: "Celtx", icon: "🎞", color: "#ff7043" },
  { name: "DaVinci Resolve", icon: "🎬", color: "#e040fb" },
  { name: "Premiere Pro", icon: "🎥", color: "#9c6afe" },
  { name: "Excel", icon: "📊", color: "#21a366" },
  { name: "Gemini AI", icon: "✦", color: "#4285f4" },
  { name: "Hugging Face", icon: "🤗", color: "#ff9d00" },
];

const BOOKS = [
  "The Foundation of Screenwriting – Syd Field",
  "Save the Cat – Blake Snyder",
  "Thiraikathai Eluthuvathu Eppadi – Sujatha",
  "Jayaganthanin Sirukathaigal",
  "Anal Kaatru – Jeyamohan",
];

const LANGS = ["Tamil", "English", "Telugu"];

const POEM_TITLE = "எந்தன் பிழை";
const POEM_LINES = [
  "நிலவே, உன்னை தூண்டிலிட அடி எடுத்தேன்",
  "அதிலே, உன்னை நொரிக்கிடும் களம் பதித்தேன்",
  "மழையே, உன்னை நம்பிதானே விதை விதைத்தேன்",
  "மேகமோ நீயும் பெய்யவில்லையே",
  "",
  "எல்லாமே எந்தன் பிழை தானே",
  "உன்னை உதறியதோ எந்தன் கரம்தானே",
  "மனமே மன்னிப்பை மட்டும் கேட்டுகொள்கிறேன்",
  "உன்னையே கடலில்லுலே நீந்த விடுகிறேன்",
  "அழகே, உன்னை நெருங்க விழி ஏங்குதே",
  "இருந்தும், அதை மனம் மருக்குதே",
  ""];

const WORKS = [
  {
    id: "peace", title: "PEACE", color: "#ffe44d", emoji: "🎬",
    desc: "A quiet story about inner conflict and emotional silence. A deeply personal short film exploring the spaces between words.",
    ytId: "7gHWDeVqvro", tag: "Short Film · 2025",
  },
  {
    id: "promo", title: "PROMO EDIT", color: "#00f5ff", emoji: "📽",
    desc: "Rhythm-based editing where every cut is intentional. Fast-paced visual storytelling driven by sound and emotion.",
    igUrl: "https://www.instagram.com/", tag: "Edit · Instagram",
  },
];

const RAIN = Array.from({ length: 70 }, (_, i) => ({
  left: `${(i / 70) * 100}%`, h: 40 + ((i * 37) % 90),
  delay: `${((i * 0.11) % 3.5).toFixed(2)}s`,
  dur: `${(0.55 + (i * 0.015) % 1).toFixed(2)}s`,
  op: (0.12 + (i * 0.009) % 0.45).toFixed(2),
  w: i % 5 === 0 ? 2 : 1,
}));

const STARS_DATA = Array.from({ length: 100 }, (_, i) => ({
  cx: (i * 137.508) % 100, cy: (i * 79.37) % 72,
  r: i % 7 === 0 ? 2.2 : i % 3 === 0 ? 1.5 : 0.9,
  op: 0.3 + (i % 10) * 0.065,
  blink: i % 4 === 0,
  bd: `${((i * 0.17) % 3).toFixed(2)}s`,
  bd2: `${(2 + (i % 3)).toFixed(1)}s`,
}));

const FLOATS = [
  { icon: "🎬", lbl: "DIRECTOR", x: "7%", y: "18%", c: "#ff2d78", dur: "9s", del: "0s", anim: "fltA" },
  { icon: "📽", lbl: "CINEMA", x: "80%", y: "14%", c: "#00f5ff", dur: "11s", del: "1.5s", anim: "fltB" },
  { icon: "🎥", lbl: "CAMERA", x: "86%", y: "54%", c: "#ffe44d", dur: "8s", del: "3s", anim: "fltC" },
  { icon: "📝", lbl: "SCREENPLAY", x: "4%", y: "62%", c: "#39ff14", dur: "13s", del: "0.8s", anim: "fltA" },
  { icon: "🎞", lbl: "FILM", x: "70%", y: "70%", c: "#ff2d78", dur: "10s", del: "2.2s", anim: "fltB" },
  { icon: "🎭", lbl: "ACTING", x: "42%", y: "78%", c: "#00f5ff", dur: "12s", del: "4s", anim: "fltC" },
  { icon: "🎵", lbl: "LYRICIST", x: "22%", y: "36%", c: "#ffe44d", dur: "7s", del: "1s", anim: "fltA" },
  { icon: "✂️", lbl: "EDITING", x: "56%", y: "17%", c: "#9c6afe", dur: "9.5s", del: "2.5s", anim: "fltB" },
];



function useVisible(threshold = 0.15) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Crimson+Pro:ital,wght@0,300;0,400;1,300;1,400&family=Caveat:wght@400;700&family=Noto+Serif+Tamil:wght@300;400&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');
:root{--bg:#070709;--pk:#ff2d78;--cy:#00f5ff;--ye:#ffe44d;--gr:#39ff14;--wh:#f0ede8;}
*{margin:0;padding:0;box-sizing:border-box;}
html{scroll-behavior:smooth;}
body,#root{background:var(--bg);color:var(--wh);overflow-x:hidden;font-family:'Crimson Pro',Georgia,serif;}
::-webkit-scrollbar{width:3px;}::-webkit-scrollbar-thumb{background:var(--pk);}
.cur{position:fixed;width:10px;height:10px;background:var(--pk);border-radius:50%;pointer-events:none;z-index:9999;mix-blend-mode:difference;transform:translate(-50%,-50%);}
.cur2{position:fixed;width:38px;height:38px;border:1.5px solid rgba(0,245,255,.5);border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);transition:left .09s,top .09s;}
.nav{position:fixed;top:0;left:0;right:0;z-index:300;padding:20px 48px;display:flex;align-items:center;justify-content:space-between;background:linear-gradient(to bottom,rgba(7,7,9,.96),transparent);}
.nl{font-family:'Bebas Neue',serif;font-size:22px;letter-spacing:.25em;color:var(--cy);cursor:pointer;}
.nls{display:flex;gap:36px;list-style:none;}
.na{font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.3em;color:rgba(255,255,255,.6);text-transform:uppercase;cursor:pointer;border:none;background:none;transition:color .25s;}
.na:hover{color:var(--cy);}
.hero{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;padding:0 4vw;overflow:hidden;background:radial-gradient(ellipse at 50% 38%,#160b30 0%,#070709 65%);}
.stbg{position:absolute;inset:0;background-image:radial-gradient(1px 1px at 10% 15%,rgba(255,255,255,.28) 0%,transparent 100%),radial-gradient(1px 1px at 25% 65%,rgba(0,245,255,.2) 0%,transparent 100%),radial-gradient(1px 1px at 45% 10%,rgba(255,255,255,.22) 0%,transparent 100%),radial-gradient(1px 1px at 65% 80%,rgba(255,45,120,.18) 0%,transparent 100%),radial-gradient(1px 1px at 80% 30%,rgba(255,255,255,.24) 0%,transparent 100%),radial-gradient(1px 1px at 38% 42%,rgba(255,228,77,.13) 0%,transparent 100%);background-size:280px 280px;pointer-events:none;}
.hn{font-family:'Bebas Neue',serif;font-size:clamp(96px,18vw,230px);line-height:.87;background:linear-gradient(155deg,#fff 0%,var(--cy) 42%,var(--pk) 82%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;filter:drop-shadow(0 0 60px rgba(0,245,255,.18));}
.hr{font-family:'Space Mono',monospace;font-size:clamp(10px,1.5vw,16px);letter-spacing:.55em;color:var(--cy);opacity:.72;margin-top:22px;}
.ht{font-family:'Crimson Pro',serif;font-style:italic;font-size:clamp(17px,2vw,27px);color:rgba(240,237,232,.58);max-width:480px;margin:20px auto 0;line-height:1.65;}
.fi{position:absolute;display:flex;flex-direction:column;align-items:center;gap:5px;pointer-events:none;will-change:transform;opacity:.6;}
.abt{min-height:85vh;padding:90px 10vw;display:flex;align-items:center;background:linear-gradient(180deg,#070709 0%,#0d0b16 50%,#070709 100%);overflow:hidden;position:relative;}
.abt-bg{position:absolute;font-family:'Bebas Neue',serif;font-size:28vw;color:rgba(255,255,255,.015);top:50%;left:50%;transform:translate(-50%,-50%);white-space:nowrap;pointer-events:none;user-select:none;}
.swp{position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.04) 50%,transparent 60%);animation:sweep 8s ease-in-out infinite;pointer-events:none;}
.lbl{font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.45em;color:var(--pk);text-transform:uppercase;margin-bottom:24px;}
.ah{font-family:'Bebas Neue',serif;font-size:clamp(56px,7.5vw,110px);line-height:.92;margin-bottom:24px;}
.pjs{background:#040407;padding:72px 0 88px;display:flex;flex-direction:column;align-items:center;position:relative;overflow:hidden;}
.psc{width:82vw;max-width:940px;background:#080808;border:2px solid rgba(255,255,255,.08);border-radius:8px;position:relative;overflow:hidden;transform-origin:top center;}
.fg{position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E");opacity:.055;animation:grain .4s steps(1) infinite;pointer-events:none;z-index:8;}
.sv{position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 50%,rgba(0,0,0,.8) 100%);pointer-events:none;z-index:7;}
.scnl{position:absolute;width:100%;height:2px;background:linear-gradient(transparent,rgba(255,255,255,.03),transparent);animation:scan 3s linear infinite;pointer-events:none;z-index:6;}
.nftrack{display:flex;transition:transform .6s cubic-bezier(.4,0,.2,1);}
.nfslide{flex-shrink:0;width:100%;padding:36px 44px 28px;display:flex;gap:32px;align-items:flex-start;position:relative;z-index:9;}
.nfvid{flex:1;background:#000;border-radius:6px;overflow:hidden;border:1px solid rgba(255,255,255,.1);}
.nfinfo{width:240px;flex-shrink:0;}
.ndot{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.22);cursor:pointer;transition:all .3s;}
.ndot.on{background:var(--pk);box-shadow:0 0 10px var(--pk);width:22px;border-radius:4px;}
.pb{position:relative;width:240px;height:118px;background:linear-gradient(160deg,#262626,#181818);border-radius:16px;border:1px solid #3c3c3c;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 28px 80px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.05);transition:box-shadow .4s;}
.rl{width:64px;height:64px;border:3.5px solid #555;border-radius:50%;background:#242424;position:relative;}
.rl::before{content:'';position:absolute;inset:7px;background:radial-gradient(circle at 35% 30%,#666,#1e1e1e);border-radius:50%;}
.rl::after{content:'';position:absolute;inset:22px;background:#101010;border-radius:50%;border:2.5px solid #555;}
.wc{position:relative;overflow:hidden;height:100vh;}
.wt{display:flex;transition:transform .9s cubic-bezier(.77,0,.175,1);}
.wall{width:100vw;min-height:100vh;flex-shrink:0;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;}
.bk{position:absolute;inset:0;background-color:#0d0603;background-image:repeating-linear-gradient(0deg,transparent,transparent 24px,rgba(0,0,0,.6) 24px,rgba(0,0,0,.6) 26px),repeating-linear-gradient(90deg,transparent,transparent 47px,rgba(0,0,0,.42) 47px,rgba(0,0,0,.42) 49px);background-size:48px 26px;}
.bk::before{content:'';position:absolute;inset:0;background-image:repeating-linear-gradient(0deg,transparent,transparent 24px,rgba(0,0,0,.6) 24px,rgba(0,0,0,.6) 26px),repeating-linear-gradient(90deg,transparent,transparent 47px,rgba(0,0,0,.42) 47px,rgba(0,0,0,.42) 49px);background-size:48px 26px;background-position:24px 13px;}
.bk::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.7) 0%,rgba(20,8,4,.4) 50%,rgba(0,0,0,.7) 100%);}
.nightbg{position:absolute;inset:0;background:radial-gradient(ellipse at 28% 18%,#0a0a2e 0%,#03030f 65%);}
.gh{font-family:'Bebas Neue',serif;font-size:clamp(80px,14vw,200px);line-height:.85;color:transparent;-webkit-text-stroke:3px var(--pk);position:relative;transform:rotate(-2.5deg);filter:drop-shadow(0 0 28px rgba(255,45,120,.55)) drop-shadow(0 0 80px rgba(255,45,120,.2));}
.gh::after{content:attr(data-t);position:absolute;top:5px;left:6px;color:transparent;-webkit-text-stroke:3px rgba(0,245,255,.28);z-index:-1;}
.sh{font-family:'Bebas Neue',serif;font-size:clamp(48px,7vw,90px);color:var(--cy);text-shadow:0 0 40px rgba(0,245,255,.45),0 0 80px rgba(0,245,255,.18);margin-bottom:28px;}
.si{font-family:'Caveat',cursive;font-size:clamp(16px,1.9vw,22px);color:rgba(255,255,255,.78);padding:9px 0;border-bottom:1px solid rgba(255,255,255,.05);transition:all .3s;display:flex;align-items:center;gap:12px;}
.si:hover{color:var(--ye);padding-left:14px;border-bottom-color:var(--ye);}
.sb{width:7px;height:7px;background:var(--pk);border-radius:50%;flex-shrink:0;}
.sch{font-family:'Bebas Neue',serif;font-size:17px;letter-spacing:.35em;color:var(--pk);margin:28px 0 12px;}
.stk{padding:6px 16px;border:2px solid;border-radius:20px;font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.1em;background:rgba(0,0,0,.3);display:inline-block;}
.sftg{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:12px;}
.sft{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:14px 10px;display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer;transition:all .3s;text-align:center;}
.wn{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);display:flex;gap:12px;z-index:20;}
.wd{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.15);cursor:pointer;transition:all .3s;border:1px solid rgba(255,255,255,.22);}
.wd.on{background:var(--pk);box-shadow:0 0 12px var(--pk);width:28px;border-radius:4px;}
.wa{position:absolute;top:50%;transform:translateY(-50%);background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.14);color:var(--wh);width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:20;transition:all .3s;font-size:20px;}
.wa:hover{background:rgba(255,45,120,.25);border-color:var(--pk);}
.pframe{border:1px solid rgba(255,255,255,.05);border-radius:14px;padding:42px 48px;background:rgba(0,0,0,.08);backdrop-filter:blur(6px);position:relative;max-width:680px;width:95%;}
.pframe::before{content:'';position:absolute;inset:0;border-radius:14px;padding:1px;background:linear-gradient(135deg,rgba(0,245,255,.12),rgba(255,45,120,.08),rgba(255,228,77,.06),rgba(0,245,255,.05));-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);mask-composite:exclude;-webkit-mask-composite:destination-out;pointer-events:none;}
.pl{font-family:'Noto Serif Tamil',serif;font-size:clamp(15px,1.9vw,22px);color:rgba(255,255,255,.85);line-height:2.0;display:block;transition:color .3s; margin-bottom:1px;}
.pl:hover{color:var(--cy);}
.mo{position:fixed;inset:0;background:rgba(0,0,0,.92);backdrop-filter:blur(14px);z-index:1000;display:flex;align-items:center;justify-content:center;}
.mc{background:#111;border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:36px;max-width:820px;width:92vw;max-height:90vh;overflow:auto;position:relative;}
.mx{position:absolute;top:16px;right:16px;background:none;border:1px solid rgba(255,255,255,.2);color:var(--wh);width:36px;height:36px;border-radius:50%;cursor:pointer;font-size:19px;display:flex;align-items:center;justify-content:center;transition:all .2s;}
.mx:hover{border-color:var(--pk);color:var(--pk);}
.ftr{background:#040406;padding:80px 8vw 50px;border-top:1px solid rgba(255,255,255,.05);}
.cgrid{display:grid;grid-template-columns:1fr 1fr;gap:48px;max-width:860px;margin:0 auto;}
.clink{display:flex;align-items:center;gap:14px;text-decoration:none;transition:all .3s;cursor:pointer;}
.clink:hover .clbl{color:var(--cy);}
.cico{width:50px;height:50px;border-radius:50%;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;transition:all .3s;}
.clink:hover .cico{border-color:var(--cy);background:rgba(0,245,255,.08);}
.cmeta{font-family:'Space Mono',monospace;font-size:9px;color:rgba(255,255,255,.3);letter-spacing:.22em;margin-bottom:4px;}
.clbl{font-family:'Crimson Pro',serif;font-size:clamp(15px,1.5vw,20px);color:rgba(255,255,255,.78);transition:color .3s;}
@keyframes fup{from{opacity:0;transform:translateY(32px)}to{opacity:1;transform:translateY(0)}}
@keyframes sweep{0%{transform:translateX(-120%) skewX(-20deg);opacity:0}20%{opacity:.06}100%{transform:translateX(220%) skewX(-20deg);opacity:0}}
@keyframes vib{0%,100%{transform:translate(0,0)}25%{transform:translate(-1.5px,1px)}50%{transform:translate(1.5px,-1px)}75%{transform:translate(-1px,0)}}
@keyframes reel{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes flk{0%,93%,100%{opacity:1}94%{opacity:.15}96%{opacity:.85}98%{opacity:.4}}
@keyframes rain{0%{transform:translateY(-60px);opacity:0}8%{opacity:.8}90%{opacity:.3}100%{transform:translateY(110vh);opacity:0}}
@keyframes grain{0%{transform:translate(0,0)}20%{transform:translate(-2%,-3%)}40%{transform:translate(3%,2%)}60%{transform:translate(-1%,3%)}80%{transform:translate(2%,-2%)}100%{transform:translate(0,0)}}
@keyframes scan{from{transform:translateY(-100%)}to{transform:translateY(100vh)}}
@keyframes glwp{0%,100%{opacity:.28}50%{opacity:.55}}
@keyframes bpulse{0%,100%{opacity:.65}50%{opacity:1}}
@keyframes pjbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
@keyframes drip{0%{height:0;opacity:0}15%{opacity:.85}100%{height:80px;opacity:.28}}
@keyframes hpulse{0%,100%{opacity:.55;transform:translateX(-50%) scale(1)}50%{opacity:1;transform:translateX(-50%) scale(1.18)}}
@keyframes starblink{0%,100%{opacity:.8}50%{opacity:.1}}
@keyframes moonrise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
@keyframes fltA{0%,100%{transform:translateY(0) rotate(0deg)}33%{transform:translateY(-22px) rotate(3deg)}66%{transform:translateY(12px) rotate(-2deg)}}
@keyframes fltB{0%,100%{transform:translateY(0) rotate(0deg)}40%{transform:translateY(18px) rotate(-3deg)}70%{transform:translateY(-14px) rotate(2deg)}}
@keyframes fltC{0%,100%{transform:translateY(0)}50%{transform:translateY(-28px)}}
@keyframes scropen{from{transform:scaleY(0);opacity:0}to{transform:scaleY(1);opacity:1}}
@keyframes parallax{0%{background-position:50% 0%}100%{background-position:50% 20%}}
.portfolio-root { cursor: none; }
@media (max-width: 768px) {
  .cur, .cur2 { display: none !important; }
  .portfolio-root { cursor: auto !important; }
  .nls { display: none; }
  .nfslide { flex-direction: column; padding: 24px; gap: 16px; align-items: center; }
  .nfinfo { width: 100%; text-align: center; }
  .nfvid { width: 100%; min-height: 200px; }
  .cgrid { grid-template-columns: 1fr; }
  .pframe { padding: 24px 20px; }
  .skw { grid-template-columns: 1fr !important; gap: 32px !important; }
}
@media (pointer: coarse) {
  .cur, .cur2 { display: none !important; }
  .portfolio-root { cursor: auto !important; }
}
`;

function Hero() {
  const [ref, vis] = useVisible(0.1);
  const [mx, setMx] = useState(0);
  const [my, setMy] = useState(0);
  useEffect(() => {
    const fn = e => { setMx(e.clientX - window.innerWidth / 2); setMy(e.clientY - window.innerHeight / 2); };
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);
  return (
    <section ref={ref} className="hero" id="hero">
      <div className="stbg" />
      {FLOATS.map((f, i) => (
        <div key={i} className="fi" style={{
          left: f.x, top: f.y, color: f.c,
          animation: `${f.anim} ${f.dur} ease-in-out infinite`,
          animationDelay: f.del,
          transform: `translate(${mx * 0.028}px,${my * 0.028}px)`,
          transition: "transform .4s ease-out",
        }}>
          <span style={{ fontSize: "clamp(20px,2.8vw,34px)", filter: `drop-shadow(0 0 12px ${f.c})` }}>{f.icon}</span>
          <span style={{ fontFamily: "Space Mono,monospace", fontSize: 8, letterSpacing: ".2em", color: f.c }}>{f.lbl}</span>
        </div>
      ))}
      <div style={{ position: "relative", zIndex: 5, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div className="hn" style={{ opacity: vis ? 1 : 0, animation: vis ? "fup 1s ease .1s forwards" : "none" }}>KARTHIK<br />JAYARAM</div>
        <div className="hr" style={{ opacity: vis ? 1 : 0, animation: vis ? "fup .8s ease .4s forwards" : "none" }}>WRITER · DIRECTOR · ACTOR</div>
        <div className="ht" style={{ opacity: vis ? 1 : 0, animation: vis ? "fup .8s ease .65s forwards" : "none" }}>"I don't just tell stories.<br />I build worlds you feel."</div>
      </div>
      <div style={{ position: "absolute", bottom: "6%", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 9, opacity: .3, animation: "glwp 2.5s ease-in-out infinite" }}>
        <div style={{ fontFamily: "Space Mono,monospace", fontSize: 9, letterSpacing: ".4em", color: "var(--cy)" }}>SCROLL</div>
        <div style={{ width: 1, height: 52, background: "linear-gradient(to bottom,var(--cy),transparent)" }} />
      </div>
    </section>
  );
}

function About() {
  const [ref, vis] = useVisible(0.15);
  return (
    <section ref={ref} className="abt" id="about">
      <div className="swp" />
      <div className="abt-bg">STORY</div>
      <div style={{ maxWidth: 860, position: "relative", zIndex: 5 }}>
        <div className="lbl" style={{ opacity: vis ? 1 : 0, animation: vis ? "fup .8s ease .1s forwards" : "none" }}>— Chapter One</div>
        <h2 className="ah" style={{ opacity: vis ? 1 : 0, animation: vis ? "fup .8s ease .2s forwards" : "none" }}>KARTHIK<br />JAYARAM</h2>
        <p style={{ fontFamily: "'Crimson Pro',serif", fontSize: "clamp(16px,1.7vw,22px)", lineHeight: 1.85, color: "rgba(240,237,232,.82)", maxWidth: 700, opacity: vis ? 1 : 0, animation: vis ? "fup .8s ease .32s forwards" : "none", marginBottom: 22 }}>
          Creative and driven Director with four years of experience in writing and two years of hands-on filmmaking practice. Expertise in scriptwriting, story development, visual storytelling and coordinating the filmmaking process in resource-limited settings demonstrates a strong ability to deliver compelling narratives.
        </p>
        <p style={{ fontFamily: "'Crimson Pro',serif", fontStyle: "italic", fontSize: "clamp(15px,1.5vw,20px)", lineHeight: 1.8, color: "rgba(0,245,255,.7)", maxWidth: 660, opacity: vis ? 1 : 0, animation: vis ? "fup .8s ease .48s forwards" : "none", borderLeft: "2px solid rgba(0,245,255,.3)", paddingLeft: 20 }}>
          Every frame I craft is a question asked to the audience — what do you feel when silence speaks louder than dialogue? I am drawn to stories that live in the margins, in the unsaid, in the space between two people who understand each other without words. Cinema, to me, is not entertainment — it is memory made visible.
        </p>
      </div>
    </section>
  );
}

function NetflixScreen({ onModal }) {
  const [slide, setSlide] = useState(0);
  const touchStart = useRef(null);
  const hts = e => { touchStart.current = e.touches[0].clientX; };
  const hte = e => {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (diff > 40) setSlide(s => Math.min(WORKS.length - 1, s + 1));
    else if (diff < -40) setSlide(s => Math.max(0, s - 1));
    touchStart.current = null;
  };
  return (
    <div className="psc" style={{ animation: "scropen .5s ease forwards" }} onTouchStart={hts} onTouchEnd={hte}>
      <div className="scnl" /><div className="fg" /><div className="sv" />
      <div style={{ position: "relative", zIndex: 9, overflow: "hidden" }}>
        <div className="nftrack" style={{ transform: `translateX(-${slide * 100}%)` }}>
          {WORKS.map(w => (
            <div key={w.id} className="nfslide">
              <div className="nfvid" style={{ aspectRatio: "16/9", position: "relative" }}>
                {w.ytId ? (
                  <iframe src={`https://www.youtube.com/embed/${w.ytId}?rel=0&modestbranding=1`}
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen title={w.title} />
                ) : (
                  <a href={w.igUrl} target="_blank" rel="noopener noreferrer"
                    style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#1a0a1e,#0d1a2e)", textDecoration: "none", gap: 14 }}>
                    <span style={{ fontSize: 52 }}>{w.emoji}</span>
                    <span style={{ fontFamily: "Space Mono,monospace", fontSize: 11, letterSpacing: ".3em", color: w.color }}>VIEW ON INSTAGRAM ↗</span>
                  </a>
                )}
              </div>
              <div className="nfinfo">
                <div style={{ fontFamily: "Space Mono,monospace", fontSize: 10, color: "rgba(255,255,255,.32)", letterSpacing: ".25em", marginBottom: 10 }}>{w.tag}</div>
                <div style={{ fontFamily: "'Bebas Neue',serif", fontSize: 42, color: w.color, textShadow: `0 0 20px ${w.color}60`, lineHeight: 1, marginBottom: 14 }}>{w.title}</div>
                <p style={{ fontFamily: "'Crimson Pro',serif", fontStyle: "italic", fontSize: 15, color: "rgba(255,255,255,.58)", lineHeight: 1.65, marginBottom: 22 }}>{w.desc}</p>
                {w.ytId && (
                  <div onClick={() => onModal(w.id)}
                    style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 18px", border: `1px solid ${w.color}50`, color: w.color, fontFamily: "Space Mono,monospace", fontSize: 10, letterSpacing: ".2em", cursor: "pointer", borderRadius: 4, background: `${w.color}0a`, transition: "all .25s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = `${w.color}22`; e.currentTarget.style.borderColor = w.color; }}
                    onMouseLeave={e => { e.currentTarget.style.background = `${w.color}0a`; e.currentTarget.style.borderColor = `${w.color}50`; }}>
                    ▶ EXPAND
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "12px 0 20px", position: "relative", zIndex: 10 }}>
          {slide > 0 && (
            <button onClick={() => setSlide(s => s - 1)} style={{ background: "none", border: "1px solid rgba(255,255,255,.2)", color: "#fff", width: 30, height: 30, borderRadius: "50%", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>←</button>
          )}
          {WORKS.map((_, i) => (
            <div key={i} className={`ndot${i === slide ? " on" : ""}`} onClick={() => setSlide(i)} />
          ))}
          {slide < WORKS.length - 1 && (
            <button onClick={() => setSlide(s => s + 1)} style={{ background: "none", border: "1px solid rgba(255,255,255,.2)", color: "#fff", width: 30, height: 30, borderRadius: "50%", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center" }}>→</button>
          )}
        </div>
      </div>
    </div>
  );
}

function Projector({ onModal }) {
  const [on, setOn] = useState(false);
  const [hov, setHov] = useState(false);
  return (
    <section className="pjs" id="works">
      <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 700, height: 200, background: "radial-gradient(ellipse at 50% 100%,rgba(255,228,77,.1),transparent 70%)", pointerEvents: "none" }} />
      {on && <>
        <div style={{ position: "absolute", bottom: 128, left: "50%", transform: "translateX(-50%)", width: "65vw", maxWidth: 780, height: "72%", background: "linear-gradient(to top,rgba(255,228,77,.16) 0%,rgba(255,228,77,.07) 45%,rgba(255,228,77,.02) 80%,transparent 100%)", clipPath: "polygon(40% 100%,60% 100%,100% 0%,0% 0%)", pointerEvents: "none", zIndex: 2, animation: "bpulse 2.5s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: 118, left: "50%", transform: "translateX(-50%)", width: "28vw", maxWidth: 310, height: "58%", background: "linear-gradient(to top,rgba(255,255,200,.13) 0%,rgba(255,248,180,.05) 55%,transparent 100%)", clipPath: "polygon(43% 100%,57% 100%,78% 0%,22% 0%)", pointerEvents: "none", zIndex: 3, animation: "bpulse 1.8s ease-in-out infinite .4s" }} />
        <div style={{ position: "absolute", bottom: 124, left: "50%", width: 70, height: 50, background: "radial-gradient(circle,rgba(255,228,77,.9),rgba(255,180,0,.4),transparent 70%)", filter: "blur(10px)", zIndex: 4, pointerEvents: "none", animation: "hpulse 1.8s ease-in-out infinite" }} />
      </>}
      <div className="lbl" style={{ marginBottom: 28, textAlign: "center", position: "relative", zIndex: 10 }}>— Projection Room</div>
      <div style={{ width: "82vw", maxWidth: 940, position: "relative", zIndex: 10 }}>
        {on ? <NetflixScreen onModal={onModal} /> : (
          <div style={{ width: "100%", height: "54vh", border: "1px dashed rgba(255,255,255,.06)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,.06)", fontFamily: "Space Mono,monospace", fontSize: 12, letterSpacing: ".35em" }}>
            — TURN ON PROJECTOR —
          </div>
        )}
      </div>
      <div style={{ marginTop: 44, display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 10 }}>
        <div className="pb"
          style={{
            animation: on ? "vib .1s linear infinite, pjbob 3s ease-in-out infinite" : "pjbob 3s ease-in-out infinite",
            boxShadow: on ? "0 28px 80px rgba(0,0,0,.9),0 0 90px rgba(255,228,77,.55),0 0 160px rgba(255,228,77,.22),inset 0 1px 0 rgba(255,255,255,.05)"
              : hov ? "0 28px 80px rgba(0,0,0,.9),0 0 50px rgba(255,228,77,.28)" : undefined
          }}
          onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} onClick={() => setOn(p => !p)}>
          <div className="rl" style={{ animation: on ? "reel 1.6s linear infinite" : "none" }} />
          <div style={{ position: "absolute", right: -16, width: 32, height: 32, background: on ? "radial-gradient(circle,#fffbe0,#ffc107)" : "#1a1a1a", borderRadius: "0 50% 50% 0", boxShadow: on ? "0 0 50px rgba(255,228,77,1),0 0 100px rgba(255,200,0,.6)" : "none", transition: "all .5s" }} />
          <div style={{ position: "absolute", top: 14, right: 20, width: 9, height: 9, borderRadius: "50%", background: on ? "var(--gr)" : "#333", boxShadow: on ? "0 0 14px var(--gr)" : "none", animation: on ? "flk 4s ease-in-out infinite" : "none", transition: "all .4s" }} />
          <div style={{ position: "absolute", left: 14, top: 0, bottom: 0, width: 16, background: "repeating-linear-gradient(0deg,rgba(255,255,255,.03) 0px,rgba(255,255,255,.03) 6px,transparent 6px,transparent 12px)", borderRight: "1px solid rgba(255,255,255,.04)" }} />
        </div>
        <div style={{ fontFamily: "Space Mono,monospace", fontSize: 10, color: on ? "var(--ye)" : "rgba(255,255,255,.2)", letterSpacing: ".3em", marginTop: 16, textAlign: "center", textShadow: on ? "0 0 16px rgba(255,228,77,.7)" : "none", transition: "all .4s" }}>
          {on ? "◉  PROJECTOR RUNNING" : "CLICK TO START"}
        </div>
      </div>
    </section>
  );
}

function GraffitiWall({ active }) {
  const [vis, setVis] = useState(false);
  useEffect(() => { if (active) setVis(true); }, [active]);
  return (
    <div className="wall">
      <div className="bk" />
      {[12, 30, 55, 76, 91].map((l, i) => (
        <div key={i} style={{ position: "absolute", top: 0, left: `${l}%`, width: 4, height: 0, background: `linear-gradient(to bottom,${["var(--pk)", "var(--cy)", "var(--ye)", "var(--pk)", "var(--cy)"][i]},transparent)`, animation: `drip ${4 + i * .7}s ease-out ${i * .8}s infinite`, borderRadius: "0 0 3px 3px", zIndex: 6 }} />
      ))}
      <div style={{ padding: "60px 4vw", position: "relative", zIndex: 5, width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", opacity: vis ? 1 : 0, animation: vis ? "fup 1s ease .2s forwards" : "none" }}>
        <div style={{ zIndex: 20 }}>
          <div className="gh" style={{ fontSize: "clamp(56px, 10vw, 140px)" }}>MOVE THE</div>
          <div className="gh" style={{ fontSize: "clamp(56px, 10vw, 140px)", WebkitTextStroke: "3px var(--cy)", filter: "drop-shadow(0 0 24px rgba(0,245,255,.55)) drop-shadow(0 0 80px rgba(0,245,255,.15))", transform: "rotate(2.5deg)", display: "block" }}>SLIDES</div>
          <div style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(26px,4vw,56px)", color: "var(--ye)", textShadow: "0 0 30px rgba(255,228,77,.8)", transform: "rotate(-2deg)", marginTop: 12 }}>to see my skills →</div>
        </div>
        <div style={{ fontFamily: "'Caveat',cursive", fontSize: "clamp(20px,2.6vw,34px)", color: "rgba(255,255,255,.72)", transform: "rotate(-1deg)", maxWidth: 520, lineHeight: 1.6, marginTop: 40 }}>
          Filmmaker. Storyteller.<br />Builder of worlds you feel.
        </div>
        {[{ t: "✦ CINEMA", x: "12%", y: "24%", c: "var(--ye)", r: "-8deg", s: 22 },
        { t: "#STORYTELLER", x: "78%", y: "72%", c: "var(--cy)", r: "5deg", s: 18 },
        { t: "♦ ORIGINAL", x: "82%", y: "26%", c: "var(--pk)", r: "-4deg", s: 16 }]
          .map(tag => (
            <div key={tag.t} style={{ position: "absolute", left: tag.x, top: tag.y, fontFamily: "'Caveat',cursive", fontSize: tag.s, color: tag.c, transform: `rotate(${tag.r})`, textShadow: `0 0 20px ${tag.c}80`, opacity: .72 }}>{tag.t}</div>
          ))}
      </div>
    </div>
  );
}

function SkillsWall({ active }) {
  const [vis, setVis] = useState(false);
  useEffect(() => { if (active) setVis(true); }, [active]);
  const skills = ["Screenplay and dialogue writing", "Directing", "Acting", "Editing in Premiere Pro & DaVinci Resolve", "Cinematography – shot composition & staging", "Team management on set", "Problem solving"];
  return (
    <div className="wall">
      <div className="bk" />
      <div style={{ padding: "44px 5vw", width: "100%", maxWidth: 1100, position: "relative", zIndex: 5, opacity: vis ? 1 : 0, animation: vis ? "fup .8s ease .2s forwards" : "none" }}>
        <div className="skw" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 44, alignItems: "start" }}>
          <div>
            <div className="sh">SKILLS</div>
            {skills.map((s, i) => <div key={i} className="si"><div className="sb" />{s}</div>)}
          </div>
          <div>
            <div className="sh" style={{ fontSize: "clamp(38px,5.5vw,68px)" }}>SOFTWARES</div>
            <div className="sftg">
              {SOFTWARES.map(sw => (
                <div key={sw.name} className="sft" style={{ borderColor: `${sw.color}25` }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = sw.color; e.currentTarget.style.boxShadow = `0 0 22px ${sw.color}45`; e.currentTarget.style.background = `${sw.color}12`; e.currentTarget.style.transform = "translateY(-4px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = `${sw.color}25`; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.background = "rgba(255,255,255,.04)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                  <div style={{ fontSize: 24 }}>{sw.icon}</div>
                  <div style={{ fontFamily: "Space Mono,monospace", fontSize: 9, letterSpacing: ".08em", color: sw.color, lineHeight: 1.4 }}>{sw.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LangBooksWall({ active }) {
  const [vis, setVis] = useState(false);
  useEffect(() => { if (active) setVis(true); }, [active]);
  return (
    <div className="wall">
      <div className="bk" />
      <div style={{ padding: "44px 6vw", width: "100%", maxWidth: 860, position: "relative", zIndex: 5, opacity: vis ? 1 : 0, animation: vis ? "fup .8s ease .2s forwards" : "none" }}>
        <div className="sh">LANGUAGES</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 50 }}>
          {LANGS.map(l => <div key={l} className="stk" style={{ borderColor: "var(--cy)", color: "var(--cy)", fontSize: 14, padding: "8px 22px" }}>{l}</div>)}
        </div>
        <div className="sh">BOOKS LEARNED</div>
        {BOOKS.map((b, i) => (
          <div key={i} className="si" style={{ fontSize: "clamp(15px,1.9vw,22px)", padding: "13px 0" }}>
            <div className="sb" style={{ background: "var(--ye)", flexShrink: 0 }} />
            <span style={{ fontStyle: "italic" }}>{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RainPoemWall({ active }) {
  const [focus, setFocus] = useState(false);
  const [visible, setVisible] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const moonRef = useRef(null);
  const starsRef = useRef(null);

  useEffect(() => {
    const handleMouse = (e) => {
      const dx = (e.clientX - window.innerWidth / 2) * 0.035;
      const dy = (e.clientY - window.innerHeight / 2) * 0.035;
      gsap.to(moonRef.current, { x: dx * 1.5, y: dy * 1.5, duration: 1.5, ease: "power2.out" });
      gsap.to(starsRef.current, { x: dx * 0.6, y: dy * 0.6, duration: 2, ease: "power1.out" });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  useEffect(() => {
    if (active) {
      setVisible(true);
      setAudioOn(true); // Mount and play iframe
    } else {
      setAudioOn(false); // Unmount iframe
    }
    // eslint-disable-next-line
  }, [active]);

  return (
    <div className="wall" style={{ cursor: "pointer" }} onClick={() => setFocus(f => !f)}>
      {/* Night sky */}
      <div className="nightbg" />
      {/* SVG stars + full moon */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 2 }}>
        <defs>
          <radialGradient id="mg" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fffde7" />
            <stop offset="55%" stopColor="#ffe082" />
            <stop offset="100%" stopColor="#ffa000" />
          </radialGradient>
          <filter id="mglow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        {/* Moon halo */}
        <circle cx="82%" cy="16%" r="90" fill="rgba(255,224,130,.04)" />
        <circle cx="82%" cy="16%" r="72" fill="rgba(255,224,130,.06)" />
        {/* Realistic Moon */}
        <g ref={moonRef} style={{ mixBlendMode: "screen" }}>
          {/* Subtle glowing halo behind moon */}
          <image href="/moon.png" x="70%" y="2%" width="24%" height="24%" opacity="0.35" filter="url(#mglow)" style={{ transform: "scale(1.1)", transformOrigin: "82% 14%" }} />
          <image href="/moon.png" x="70%" y="2%" width="24%" height="24%" />
        </g>
        {/* Stars */}
        <g ref={starsRef}>
          {STARS_DATA.map((s, i) => (
            <circle key={i} cx={`${s.cx}%`} cy={`${s.cy}%`} r={s.r} fill={`rgba(255,255,255,${s.op})`}
              style={s.blink ? { animation: `starblink ${s.bd2} ease-in-out infinite`, animationDelay: s.bd } : undefined} />
          ))}
        </g>
      </svg>
      {/* Rain */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 3 }}>
        {RAIN.map((d, i) => (
          <div key={i} style={{ position: "absolute", left: d.left, top: -60, width: d.w, height: d.h, background: `linear-gradient(to bottom,transparent,rgba(140,210,255,${d.op}),transparent)`, animation: `rain ${d.dur} linear ${d.delay} infinite` }} />
        ))}
      </div>
      {focus && <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.7)", backdropFilter: "blur(6px)", zIndex: 4 }} />}
      {/* Hidden YouTube Audio Player */}
      {audioOn && (
        <iframe
          width="2" height="2"
          src="https://www.youtube.com/embed/gtTjNSeNwDg?autoplay=1&loop=1&playlist=gtTjNSeNwDg"
          allow="autoplay; encrypted-media; web-share"
          style={{ position: 'absolute', opacity: 0.01, pointerEvents: 'none', zIndex: -10 }}
          title="BGM"
        />
      )}
      {/* Poem */}
      <style>{`.poem-container::-webkit-scrollbar { display: none; } .poem-container { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
      <div className="poem-container" style={{ position: "relative", zIndex: 5, display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 5vw", justifyContent: "center", minHeight: "100vh", overflowY: "auto" }}>
        <div className="pframe">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setAudioOn(!audioOn);
            }}
            style={{
              position: "absolute", top: 24, left: 24, zIndex: 10,
              background: "rgba(255,255,255,.05)", border: "1px solid rgba(255,255,255,.15)", color: "var(--cy)",
              fontFamily: "Space Mono,monospace", fontSize: 10, letterSpacing: ".2em", padding: "8px 16px", borderRadius: 20, cursor: "pointer", transition: "all .3s"
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,245,255,.1)"; e.currentTarget.style.borderColor = "var(--cy)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,.05)"; e.currentTarget.style.borderColor = "rgba(255,255,255,.15)"; }}
          >
            {audioOn ? "■ STOP MUSIC" : "▶ PLAY MUSIC"}
          </button>
          <div style={{ fontFamily: "'Bebas Neue',serif", fontSize: 36, color: "var(--cy)", letterSpacing: ".25em", marginBottom: 16, textAlign: "center", textShadow: "0 0 40px rgba(0,245,255,.5)" }}>{POEM_TITLE}</div>
          {POEM_LINES.map((line, i) => (
            <span key={i} className="pl"
              style={{ opacity: visible ? 1 : 0, animation: visible ? `fup .7s ease ${i * 0.1}s forwards` : "none", minHeight: line === "" ? "1.1em" : undefined, textAlign: "center", display: "block", color: focus ? "rgba(255,255,255,.95)" : undefined, textShadow: focus ? "0 0 24px rgba(0,245,255,.5)" : undefined }}>
              {line || "\u00A0"}
            </span>
          ))}
          <div style={{ textAlign: "right", marginTop: 20, fontSize: "clamp(13px, 1.5vw, 18px)", color: "var(--pk)", fontFamily: "'Noto Serif Tamil',serif", opacity: visible ? 1 : 0, animation: visible ? `fup .7s ease ${POEM_LINES.length * 0.1}s forwards` : "none", letterSpacing: ".1em", paddingRight: "4vw" }}>
            — கார்த்திக் ஜெயராம்
          </div>
          <div style={{ height: 28 }} />
        </div>
      </div>
    </div>
  );
}

function HSlider() {
  const [wall, setWall] = useState(0);
  const N = 4;
  const go = i => setWall(Math.max(0, Math.min(N - 1, i)));
  const touchStart = useRef(null);
  const hts = e => { touchStart.current = e.touches[0].clientX; };
  const hte = e => {
    if (touchStart.current === null) return;
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (diff > 40) go(wall + 1);
    else if (diff < -40) go(wall - 1);
    touchStart.current = null;
  };
  const labels = ["Intro", "Skills & Software", "Languages & Books", "Poem"];
  return (
    <div id="skills" style={{ background: "#070709" }}>
      <div className="lbl" style={{ textAlign: "center", padding: "44px 0 0" }}>— The Walls</div>
      <div style={{ textAlign: "center", fontFamily: "Space Mono,monospace", fontSize: 10, color: "rgba(255,255,255,.28)", letterSpacing: ".3em", paddingBottom: 16 }}>{labels[wall]}</div>
      <div className="wc" onTouchStart={hts} onTouchEnd={hte}>
        <div className="wt" style={{ transform: `translateX(-${wall * 100}vw)`, width: `${N * 100}vw` }}>
          <GraffitiWall active={wall === 0} />
          <SkillsWall active={wall === 1} />
          <LangBooksWall active={wall === 2} />
          <RainPoemWall active={wall === 3} />
        </div>
        {wall > 0 && <button className="wa" style={{ left: 20 }} onClick={() => go(wall - 1)}>←</button>}
        {wall < N - 1 && <button className="wa" style={{ right: 20 }} onClick={() => go(wall + 1)}>→</button>}
        <div className="wn">
          {Array.from({ length: N }, (_, i) => <div key={i} className={`wd${i === wall ? " on" : ""}`} onClick={() => go(i)} />)}
        </div>
      </div>
    </div>
  );
}

function Modal({ type, onClose }) {
  const w = WORKS.find(x => x.id === type);
  if (!w) return null;
  return (
    <div className="mo" onClick={onClose}>
      <div className="mc" onClick={e => e.stopPropagation()}>
        <button className="mx" onClick={onClose}>×</button>
        <h2 style={{ fontFamily: "'Bebas Neue',serif", fontSize: 52, color: w.color, marginBottom: 12, textShadow: `0 0 30px ${w.color}60` }}>{w.title}</h2>
        <p style={{ fontFamily: "'Crimson Pro',serif", fontStyle: "italic", marginBottom: 24, color: "rgba(255,255,255,.5)", fontSize: 18 }}>{w.desc}</p>
        {w.ytId && (
          <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, borderRadius: 8, overflow: "hidden", border: "1px solid rgba(255,255,255,.08)" }}>
            <iframe src={`https://www.youtube.com/embed/${w.ytId}?rel=0`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen title={w.title} />
          </div>
        )}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="ftr" id="contact">
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontFamily: "'Bebas Neue',serif", fontSize: 54, color: "var(--pk)", textShadow: "0 0 40px rgba(255,45,120,.35)", marginBottom: 12 }}>KARTHIK JAYARAM</div>
          <div style={{ fontFamily: "Space Mono,monospace", fontSize: 11, color: "rgba(255,255,255,.28)", letterSpacing: ".35em" }}>FILMMAKER · STORYTELLER · WORLD BUILDER</div>
        </div>
        <div className="lbl" style={{ textAlign: "center", marginBottom: 36 }}>— Get In Touch</div>
        <div className="cgrid">
          <a className="clink" href="tel:+917339568685">
            <div className="cico">📞</div>
            <div>
              <div className="cmeta">PHONE</div>
              <div className="clbl">+91 73395 68685</div>
            </div>
          </a>
          <a className="clink" href="mailto:karthikjayaram260@gmail.com">
            <div className="cico">✉️</div>
            <div>
              <div className="cmeta">EMAIL</div>
              <div className="clbl">karthikjayaram260@gmail.com</div>
            </div>
          </a>
        </div>
        <div style={{ textAlign: "center", marginTop: 56, fontFamily: "'Crimson Pro',serif", fontStyle: "italic", fontSize: 18, color: "rgba(255,255,255,.14)", borderTop: "1px solid rgba(255,255,255,.04)", paddingTop: 36 }}>
          "I don't just tell stories. I build worlds you feel."
        </div>
      </div>
    </footer>
  );
}

export default function Portfolio() {
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [modal, setModal] = useState(null);
  useEffect(() => {
    const fn = e => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <div className="portfolio-root" style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <style>{CSS}</style>
      <div className="cur" style={{ left: cursor.x, top: cursor.y }} />
      <div className="cur2" style={{ left: cursor.x, top: cursor.y }} />
      <nav className="nav">
        <span className="nl" onClick={() => scrollTo("hero")}>KJ</span>
        <ul className="nls">
          <li><button className="na" onClick={() => scrollTo("about")}>About</button></li>
          <li><button className="na" onClick={() => scrollTo("works")}>Works</button></li>
          <li><button className="na" onClick={() => scrollTo("skills")}>Skills</button></li>
          <li><button className="na" onClick={() => scrollTo("contact")}>Contact</button></li>
        </ul>
      </nav>
      <Hero />
      <About />
      <Projector onModal={setModal} />
      <HSlider />
      <Footer />
      {modal && <Modal type={modal} onClose={() => setModal(null)} />}
    </div>
  );
}
