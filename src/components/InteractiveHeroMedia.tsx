"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";

/* ─── Themes ─────────────────────────────────────────────────── */
const themes = [
  { id:"default", name:"Default",  swatch:"#5C4A1E", glow:"rgba(120,90,35,0.38)",  gx:"65%", gy:"45%", bg:"#111009", accent:"#C8963E", muted:"rgba(255,255,255,0.45)", pill:"rgba(255,255,255,0.07)", border:"rgba(255,255,255,0.1)" },
  { id:"slate",   name:"Slate",    swatch:"#1E3A5F", glow:"rgba(40,100,180,0.35)", gx:"65%", gy:"45%", bg:"#0A0F18", accent:"#58A6FF", muted:"rgba(200,220,255,0.45)", pill:"rgba(255,255,255,0.07)", border:"rgba(56,139,253,0.2)" },
  { id:"violet",  name:"Violet",   swatch:"#3B1F6E", glow:"rgba(120,60,220,0.35)",gx:"65%", gy:"45%", bg:"#0D0714", accent:"#A78BFA", muted:"rgba(220,210,255,0.45)", pill:"rgba(255,255,255,0.07)", border:"rgba(139,92,246,0.2)" },
  { id:"rose",    name:"Rose",     swatch:"#5C1A27", glow:"rgba(200,50,80,0.35)",  gx:"65%", gy:"45%", bg:"#130709", accent:"#FB7185", muted:"rgba(255,210,215,0.45)", pill:"rgba(255,255,255,0.07)", border:"rgba(251,113,133,0.2)" },
  { id:"emerald", name:"Emerald",  swatch:"#064E3B", glow:"rgba(20,160,90,0.35)",  gx:"65%", gy:"45%", bg:"#071410", accent:"#34D399", muted:"rgba(200,255,230,0.45)", pill:"rgba(255,255,255,0.07)", border:"rgba(52,211,153,0.2)" },
  { id:"ocean",   name:"Ocean",    swatch:"#0C2A4A", glow:"rgba(20,140,200,0.35)", gx:"65%", gy:"45%", bg:"#06101A", accent:"#38BDF8", muted:"rgba(200,240,255,0.45)", pill:"rgba(255,255,255,0.07)", border:"rgba(56,189,248,0.2)" },
];

const NAV = ["Home","Services","About","Skills","Projects"];

const SERVICES = [
  { icon:"⚙️", title:"Backend Development",    desc:"REST & GraphQL APIs, microservices architecture, high-performance Node.js / Go services." },
  { icon:"☁️", title:"Cloud & DevOps",          desc:"CI/CD pipelines, Docker & Podman orchestration, VPS configuration, automated deployments." },
  { icon:"🌐", title:"Fullstack Web",            desc:"Next.js, React, Tailwind CSS — complete end-to-end product development." },
  { icon:"🏗️", title:"System Architecture",     desc:"Scalable system design, database modeling, performance optimization & SRE practices." },
];

const SKILLS = [
  { cat:"Languages",   items:["TypeScript","Go","Python","Bash"] },
  { cat:"Backend",     items:["Node.js","Fastify","Prisma","REST"] },
  { cat:"DevOps",      items:["Docker","Podman","Caddy","PM2"] },
  { cat:"Frontend",    items:["Next.js","React","Tailwind","Framer"] },
];

const PROJECTS = [
  { name:"Shopir",      desc:"Full-stack e-commerce with Next.js, Prisma & Stripe.",          lang:"TypeScript", lc:"#3178C6", stars:42, forks:8  },
  { name:"Infralog",    desc:"Centralized logging dashboard for microservices.",                lang:"Go",         lc:"#00ADD8", stars:31, forks:5  },
  { name:"DevKit CLI",  desc:"Zero-config scaffolding CLI for modern web projects.",            lang:"JavaScript", lc:"#F7DF1E", stars:87, forks:19 },
  { name:"Studio CMS",  desc:"Headless CMS for studio rental with WhatsApp integration.",      lang:"TypeScript", lc:"#3178C6", stars:14, forks:3  },
];

/* ─── GitHub Octocat SVG ─────────────────────────────────────── */
function OctocatSVG({ color = "#fff" }: { color?: string }) {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none">
      <circle cx="100" cy="100" r="100" fill={color} />
      <path fill="#000" d="M100 18.5C55 18.5 18.5 55 18.5 100c0 36 23.3 66.6 55.6 77.4 4.1.7 5.5-1.8 5.5-3.9 0-1.9-.1-8.2-.1-15-22.6 4.9-27.4-9.8-27.4-9.8-3.7-9.4-9-11.9-9-11.9-7.4-5 .5-4.9.5-4.9 8.2.6 12.5 8.4 12.5 8.4 7.3 12.4 19.1 8.8 23.8 6.7.7-5.2 2.8-8.8 5.2-10.8-18.1-2-37.1-9-37.1-40.1 0-8.9 3.2-16.1 8.4-21.8-.8-2.1-3.6-10.3.8-21.5 0 0 6.9-2.2 22.5 8.4 6.5-1.8 13.5-2.7 20.5-2.7s14 .9 20.5 2.7c15.5-10.6 22.4-8.4 22.4-8.4 4.4 11.2 1.6 19.4.8 21.5 5.2 5.7 8.4 12.9 8.4 21.8 0 31.2-19 38-37.2 40.1 2.9 2.5 5.5 7.5 5.5 15.1 0 10.9-.1 19.6-.1 22.3 0 2.2 1.4 4.7 5.6 3.9C158.2 166.5 181.5 136 181.5 100 181.5 55 145 18.5 100 18.5z" />
    </svg>
  );
}

/* ─── Star & Fork icons ──────────────────────────────────────── */
const StarIcon = () => <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>;
const ForkIcon = () => <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M7 5C7 3.9 6.1 3 5 3S3 3.9 3 5s.9 2 2 2c.74 0 1.38-.4 1.72-1H7v9.28A2 2 0 0 0 8.72 17H10v.28C9.4 17.62 9 18.26 9 19c0 1.1.9 2 2 2s2-.9 2-2c0-.74-.4-1.38-1-1.72V17h1.28A2 2 0 0 0 17 15.28V7.72C17.6 7.38 18 6.74 18 6c0-1.1-.9-2-2-2s-2 .9-2 2c0 .74.4 1.38 1 1.72V15h-1.28A2 2 0 0 0 12 13.72V7h.28C12.62 6.6 13 5.96 13 5.28V4H7V5z"/></svg>;

/* ─── Main component ─────────────────────────────────────────── */
export default function InteractiveHeroMedia() {
  const [theme, setTheme]     = useState(themes[0]);
  const [activeNav, setActive] = useState("Home");
  const scrollRef             = useRef<HTMLDivElement>(null);
  const sectionRefs           = useRef<Record<string, HTMLDivElement | null>>({});

  const scrollTo = (label: string) => {
    setActive(label);
    const el = sectionRefs.current[label];
    if (el && scrollRef.current) {
      scrollRef.current.scrollTo({ top: el.offsetTop - 48, behavior: "smooth" });
    }
  };

  const T = theme;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.55 }}
      className="relative w-full mt-12 pb-24"
    >
      {/* Top fade from black */}
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#0E0E10] to-transparent z-10 pointer-events-none" />

      {/* Dynamic Glow behind the mockup */}
      <div 
        className="absolute inset-0 z-0 transition-all duration-700 opacity-60"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${T.glow} 0%, transparent 60%)`
        }}
      />

      <div className="relative z-10 px-4 sm:px-8 lg:px-24">
        {/* App Window Chrome - No macOS buttons, just clean border */}
        <div className="rounded-xl overflow-hidden shadow-[0_32px_120px_rgba(0,0,0,0.8)] border"
          style={{ borderColor: T.border, background: T.bg, transition: "all 0.4s ease" }}>
          
          {/* 16:10 aspect ratio wrapper */}
          <div className="relative w-full" style={{ aspectRatio: "16/10" }}>
            
            {/* Scrollable inner content */}
            <div ref={scrollRef}
              className="absolute inset-0 overflow-y-auto"
              style={{ background:T.bg, color:"#fff",
                backgroundImage:`radial-gradient(ellipse at ${T.gx} ${T.gy}, ${T.glow} 0%, transparent 65%)`,
                scrollbarWidth:"none", transition:"background 0.5s ease, background-image 0.5s ease" }}>

              {/* ── Sticky Navbar ── */}
              <nav className="sticky top-0 z-30 flex items-center justify-between px-6 py-3"
                style={{ background:"rgba(0,0,0,0.15)", backdropFilter:"blur(12px)",
                  borderBottom:`1px solid rgba(255,255,255,0.06)`, transition:"all 0.4s ease" }}>

                {/* Logo pill */}
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{ background:T.pill, border:`1px solid ${T.border}` }}>
                  <span style={{ color:T.accent, fontFamily:"monospace", fontSize:12 }}>{">"}_</span>
                  <span className="text-white text-xs font-semibold">dev.</span>
                </div>

                {/* Nav pills */}
                <div className="flex items-center rounded-full overflow-hidden"
                  style={{ background:T.pill, border:`1px solid ${T.border}` }}>
                  {NAV.map(n => (
                    <button key={n} onClick={() => scrollTo(n)}
                      className="px-3.5 py-1.5 text-xs font-medium transition-all duration-200"
                      style={{
                        color: activeNav===n ? "#fff" : T.muted,
                        background: activeNav===n ? "rgba(255,255,255,0.1)" : "transparent",
                      }}>
                      {n}
                    </button>
                  ))}
                </div>

                {/* Theme picker (moved here from title bar) */}
                <div className="flex items-center gap-1.5 flex-shrink-0 bg-black/20 px-2 py-1.5 rounded-full border border-white/5">
                  {themes.map(t => (
                    <button key={t.id} onClick={() => setTheme(t)} title={t.name}
                      className="rounded-full flex-shrink-0 transition-all duration-200"
                      style={{ width:12, height:12, background:t.swatch,
                        outline: theme.id===t.id ? `1.5px solid ${T.accent}` : "1.5px solid transparent",
                        outlineOffset:1.5, transform: theme.id===t.id ? "scale(1.2)" : "scale(1)" }} />
                  ))}
                </div>
              </nav>

              {/* ── HOME section ── */}
              <div ref={el => { sectionRefs.current["Home"] = el; }}
                className="flex items-center justify-between px-8 pt-16 pb-20 min-h-[500px]">
                {/* Text */}
                <div className="flex-1 max-w-[400px]">
                  <p className="text-xs mb-4 tracking-wide font-medium" style={{ color:T.muted }}>I am GitHub</p>
                  <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-2 tracking-tight">Product Engineer</h1>
                  <h2 className="text-2xl lg:text-3xl font-semibold mb-6" style={{ color:T.muted }}>
                    Backend · DevOps · SRE
                  </h2>
                  <p className="text-sm leading-relaxed mb-8" style={{ color:T.muted, maxWidth:380 }}>
                    I don&apos;t just build features — I own outcomes. From schema design to shipped product,
                    I bridge engineering and product thinking to build systems that are fast, reliable,
                    and worth building.
                  </p>
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-white transition-all hover:scale-105"
                      style={{ background:"rgba(255,255,255,0.12)", border:`1px solid rgba(255,255,255,0.18)` }}>
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download CV
                    </button>
                    <button className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:bg-white/10"
                      style={{ background:"rgba(255,255,255,0.08)", border:`1px solid ${T.border}` }}>
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                      </svg>
                    </button>
                  </div>
                </div>

                {/* GitHub avatar card */}
                <div className="flex-shrink-0 w-64 h-64 rounded-3xl overflow-hidden"
                  style={{ background:"#000", border:`1px solid ${T.border}`, boxShadow:`0 20px 80px rgba(0,0,0,0.6)` }}>
                  <OctocatSVG color="#fff" />
                </div>
              </div>

              {/* ── SERVICES section ── */}
              <div ref={el => { sectionRefs.current["Services"] = el; }}
                className="px-8 py-16">
                <p className="text-xs tracking-widest uppercase mb-2 font-medium" style={{ color:T.accent }}>What I Do</p>
                <h2 className="text-2xl font-bold text-white mb-8">Services</h2>
                <div className="grid grid-cols-2 gap-4">
                  {SERVICES.map(s => (
                    <div key={s.title} className="p-5 rounded-2xl transition-all duration-300 hover:-translate-y-1"
                      style={{ background:"rgba(255,255,255,0.03)", border:`1px solid ${T.border}` }}>
                      <div className="text-2xl mb-3">{s.icon}</div>
                      <h3 className="text-sm font-semibold text-white mb-2">{s.title}</h3>
                      <p className="text-xs leading-relaxed" style={{ color:T.muted }}>{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── ABOUT section ── */}
              <div ref={el => { sectionRefs.current["About"] = el; }}
                className="px-8 py-16">
                <p className="text-xs tracking-widest uppercase mb-2 font-medium" style={{ color:T.accent }}>Who I Am</p>
                <h2 className="text-2xl font-bold text-white mb-6">About Me</h2>
                <p className="text-sm leading-relaxed mb-10" style={{ color:T.muted, maxWidth:600 }}>
                  Software engineer based in Indonesia with a passion for building performant,
                  scalable systems. I specialize in backend architecture and DevOps automation,
                  but I&apos;m equally comfortable in the frontend when the design calls for it.
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[["03+","Years of Exp."],["20+","Projects Done"],["10+","Tech Stack"]].map(([n,l]) => (
                    <div key={l} className="p-6 rounded-2xl text-center"
                      style={{ background:"rgba(255,255,255,0.03)", border:`1px solid ${T.border}` }}>
                      <div className="text-3xl font-bold mb-2" style={{ color:T.accent }}>{n}</div>
                      <div className="text-xs font-medium" style={{ color:T.muted }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── SKILLS section ── */}
              <div ref={el => { sectionRefs.current["Skills"] = el; }}
                className="px-8 py-16">
                <p className="text-xs tracking-widest uppercase mb-2 font-medium" style={{ color:T.accent }}>Tech Stack</p>
                <h2 className="text-2xl font-bold text-white mb-8">Skills</h2>
                <div className="grid grid-cols-4 gap-4">
                  {SKILLS.map(g => (
                    <div key={g.cat} className="p-5 rounded-2xl"
                      style={{ background:"rgba(255,255,255,0.03)", border:`1px solid ${T.border}` }}>
                      <h3 className="text-sm font-semibold mb-4" style={{ color:T.accent }}>{g.cat}</h3>
                      <ul className="space-y-2">
                        {g.items.map(i => (
                          <li key={i} className="text-xs font-medium" style={{ color:T.muted }}>{i}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── PROJECTS section ── */}
              <div ref={el => { sectionRefs.current["Projects"] = el; }}
                className="px-8 py-16">
                <p className="text-xs tracking-widest uppercase mb-2 font-medium" style={{ color:T.accent }}>My Work</p>
                <h2 className="text-2xl font-bold text-white mb-8">Featured Projects</h2>
                <div className="grid grid-cols-2 gap-4">
                  {PROJECTS.map(p => (
                    <div key={p.name} className="p-5 rounded-2xl group cursor-pointer transition-all duration-300 hover:-translate-y-1"
                      style={{ background:"rgba(255,255,255,0.03)", border:`1px solid ${T.border}` }}>
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-sm font-semibold text-white">{p.name}</span>
                        <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color:T.muted }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </div>
                      <p className="text-xs leading-relaxed mb-4" style={{ color:T.muted }}>{p.desc}</p>
                      <div className="flex items-center gap-4 text-xs font-medium" style={{ color:T.muted }}>
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full" style={{ background:p.lc }} />
                          {p.lang}
                        </span>
                        <span className="flex items-center gap-1.5"><StarIcon />{p.stars}</span>
                        <span className="flex items-center gap-1.5"><ForkIcon />{p.forks}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="px-8 py-6 border-t mt-4 flex items-center justify-between"
                style={{ borderColor:T.border }}>
                <span className="text-xs font-medium" style={{ color:T.muted }}>© 2025 Khalifa Al Hasan</span>
                <span className="text-xs font-medium" style={{ color:T.muted }}>Indonesia 🇮🇩</span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
