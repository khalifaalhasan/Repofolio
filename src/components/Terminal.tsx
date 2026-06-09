"use client";

import { useEffect, useState } from "react";

const STEPS = [
  { d: 0,    text: "$ npx create-repofolio",                        t: "cmd"  },
  { d: 700,  text: "✔ Scaffolding project files...",                 t: "ok"   },
  { d: 1400, text: "? Project name  ›  my-portfolio",               t: "q"    },
  { d: 2100, text: "? GitHub username  ›  khalifaalhasan",          t: "q"    },
  { d: 2800, text: "? Theme  ›  Dark  Light  System",               t: "q"    },
  { d: 3500, text: "✔ Installing dependencies...",                   t: "ok"   },
  { d: 4300, text: "✔ Created .env.local template",                  t: "ok"   },
  { d: 5100, text: "",                                               t: "blank"},
  { d: 5200, text: "Ready. Next steps:",                             t: "done" },
  { d: 5700, text: "  cd my-portfolio",                              t: "hint" },
  { d: 6100, text: "  # Add GITHUB_PAT to .env.local",              t: "dim"  },
  { d: 6500, text: "  npm run dev",                                  t: "hint" },
];

const cls: Record<string, string> = {
  cmd:   "text-white font-medium",
  ok:    "text-emerald-400",
  q:     "text-[#8B8B9A]",
  blank: "",
  done:  "text-white",
  hint:  "text-[#8B8B9A]",
  dim:   "text-[#55555F]",
};

export default function Terminal() {
  const [vis, setVis] = useState<number[]>([]);

  useEffect(() => {
    const t = STEPS.map((s, i) =>
      setTimeout(() => setVis((p) => [...p, i]), s.d)
    );
    return () => t.forEach(clearTimeout);
  }, []);

  return (
    <div className="w-full max-w-xl mx-auto rounded-xl border border-[rgba(255,255,255,0.08)] overflow-hidden bg-[#131316] shadow-2xl shadow-black/40">
      {/* Chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-[rgba(255,255,255,0.06)] bg-[#0E0E10]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <span className="flex-1 text-center text-xs text-[#55555F] font-medium select-none">
          Terminal
        </span>
        <div className="w-12" />
      </div>

      {/* Body */}
      <div className="px-5 py-4 font-mono text-sm min-h-[210px] text-left leading-relaxed">
        {STEPS.map((s, i) => (
          <div
            key={i}
            className={`transition-opacity duration-200 ${vis.includes(i) ? "opacity-100" : "opacity-0"} ${cls[s.t] ?? "text-[#8B8B9A]"}`}
          >
            {s.text || "\u00A0"}
          </div>
        ))}
        {vis.length > 0 && (
          <span
            className="inline-block w-[7px] h-[14px] bg-white align-middle ml-0.5 rounded-[1px]"
            style={{ animation: "blink 1s step-end infinite" }}
          />
        )}
      </div>
    </div>
  );
}
