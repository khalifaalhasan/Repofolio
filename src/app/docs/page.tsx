"use client";

import { motion } from "framer-motion";
import { BookOpen, Settings, Folder, Tag, Info, Lightbulb, AlertTriangle } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

function Code({ children, lang = "bash" }: { children: string; lang?: string }) {
  return (
    <div className="my-4 rounded-xl bg-[#131316] border border-[rgba(255,255,255,0.07)] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-[rgba(255,255,255,0.06)] bg-[#0E0E10]">
        <span className="text-[11px] text-[#55555F] font-mono">{lang}</span>
      </div>
      <pre className="p-4 text-sm font-mono text-[#8B8B9A] overflow-x-auto leading-relaxed">
        <code>{children}</code>
      </pre>
    </div>
  );
}

function Callout({ type, children }: { type: "tip" | "note" | "warning"; children: React.ReactNode }) {
  const cfg = {
    tip:     { Icon: Lightbulb,     border: "border-emerald-500/25", bg: "bg-emerald-500/[0.06]", label: "Pro Tip",  lc: "text-emerald-400" },
    note:    { Icon: Info,          border: "border-white/20",   bg: "bg-white/[0.06]",  label: "Note",     lc: "text-[#8B8B9A]"  },
    warning: { Icon: AlertTriangle, border: "border-amber-500/25",   bg: "bg-amber-500/[0.06]",   label: "Warning",  lc: "text-amber-400"  },
  }[type];
  const { Icon } = cfg;
  return (
    <div className={`my-6 rounded-xl border ${cfg.border} ${cfg.bg} p-4`}>
      <div className={`flex items-center gap-2 font-semibold text-sm ${cfg.lc} mb-2`}>
        <Icon className="w-4 h-4" />{cfg.label}
      </div>
      <div className="text-sm text-[#8B8B9A] leading-relaxed">{children}</div>
    </div>
  );
}

function SectionHeading({ id, icon: Icon, children }: { id: string; icon: React.ElementType; children: React.ReactNode }) {
  return (
    <div id={id} className="flex items-center gap-3 mt-14 mb-5 pb-4 border-b border-[rgba(255,255,255,0.07)]">
      <div className="w-8 h-8 rounded-lg bg-[#131316] border border-[rgba(255,255,255,0.07)] flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 text-[#8B8B9A]" />
      </div>
      <h2 className="text-xl font-bold text-white">{children}</h2>
    </div>
  );
}

export default function DocsPage() {
  const { t } = useLang();

  return (
    <div className="max-w-2xl pb-24">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mb-12"
      >
        <p className="text-xs font-semibold tracking-widest uppercase text-[#8B8B9A] mb-4">
          {t.docs.pageLabel}
        </p>
        <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3">
          {t.docs.headline}
        </h1>
        <p className="text-[#8B8B9A] leading-relaxed">{t.docs.sub}</p>
      </motion.div>

      {/* Quick Start */}
      <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.05 }}>
        <SectionHeading id="quick-start" icon={BookOpen}>Quick Start</SectionHeading>
        <p className="text-[#8B8B9A] leading-7 mb-4">Run the following command to scaffold your portfolio project:</p>
        <Code lang="bash">npx create-repofolio</Code>
        <p className="text-[#8B8B9A] leading-7 mb-4">The CLI will prompt you for:</p>
        <ul className="space-y-2.5 mb-6">
          {[
            ["Project name", "The folder name (e.g. my-portfolio)"],
            ["GitHub username", "Used to fetch all your profile data"],
            ["Theme preference", "Dark, Light, or System"],
            ["Install dependencies", "Optional auto-install"],
          ].map(([k, v]) => (
            <li key={k} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#131316] border border-[rgba(255,255,255,0.06)]">
              <span className="w-1.5 h-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
              <span className="text-sm">
                <span className="text-white font-medium">{k}</span>
                <span className="text-[#8B8B9A]"> — {v}</span>
              </span>
            </li>
          ))}
        </ul>
        <Code lang="bash">{`cd my-portfolio\nnpm install   # if you skipped auto-install\nnpm run dev`}</Code>
        <Callout type="note">
          The generated project is a standard Next.js 14 App Router app with Tailwind CSS. Customise any part freely.
        </Callout>
      </motion.section>

      {/* Configuration */}
      <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.1 }}>
        <SectionHeading id="configuration" icon={Settings}>Configuration</SectionHeading>
        <p className="text-[#8B8B9A] leading-7 mb-4">
          Open the generated <code className="text-[#8B8B9A] bg-[#131316] px-1.5 py-0.5 rounded font-mono text-sm">.env.local</code> and fill in:
        </p>
        <Code lang=".env.local">{`# Your public GitHub username\nNEXT_PUBLIC_GITHUB_USERNAME=your_username\n\n# GitHub Personal Access Token\nGITHUB_PAT=ghp_xxxxxxxxxxxxxxxxxxxx`}</Code>

        <h3 className="text-base font-semibold text-[#8B8B9A] mt-8 mb-4">Required PAT Scopes</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {[
            ["repo",        "Access private repositories"],
            ["read:user",   "Read profile bio, avatar, location"],
            ["read:org",    "Read organisation membership"],
            ["public_repo", "Public repos only (minimal alternative)"],
          ].map(([scope, desc]) => (
            <div key={scope} className="p-4 rounded-xl bg-[#131316] border border-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.1)] transition-colors">
              <code className="text-[#8B8B9A] font-mono text-sm font-semibold">{scope}</code>
              <p className="text-[#8B8B9A] text-xs mt-1.5 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        <Callout type="warning">
          Never commit <code className="font-mono">.env.local</code> to git. The generated <code className="font-mono">.gitignore</code> excludes it. Use Vercel environment variables for production.
        </Callout>
      </motion.section>

      {/* Customizing Projects */}
      <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.15 }}>
        <SectionHeading id="customizing-projects" icon={Folder}>Customizing Projects</SectionHeading>
        <p className="text-[#8B8B9A] leading-7 mb-4">
          Create a <code className="text-[#8B8B9A] bg-[#131316] px-1.5 py-0.5 rounded font-mono text-sm">repofolio/</code> folder at the root of any repository:
        </p>
        <Code lang="Repository">{`your-repo/\n├── src/\n├── package.json\n└── repofolio/\n    ├── thumbnail.png   ← custom project image\n    └── description.md  ← extended description`}</Code>

        <h3 className="text-base font-semibold text-[#8B8B9A] mt-8 mb-3">thumbnail.png</h3>
        <p className="text-[#8B8B9A] leading-7 mb-3">
          Overrides the auto-generated Microlink screenshot for this project's card image.
        </p>
        <Callout type="tip">
          If your site is behind Cloudflare anti-bot protection, Microlink will capture the challenge page instead of your app. Adding <code className="font-mono text-emerald-300">thumbnail.png</code> bypasses this entirely — your image is always served directly from GitHub.
        </Callout>

        <h3 className="text-base font-semibold text-[#8B8B9A] mt-8 mb-3">description.md</h3>
        <p className="text-[#8B8B9A] leading-7 mb-4">
          Adds rich markdown content to the project detail page. Supports full GFM: headings, lists, tables, code blocks, images, and links.
        </p>
        <Code lang="repofolio/description.md">{`## About\n\nA full-stack e-commerce app built with **Next.js** and **Stripe**.\n\n### Tech Stack\n| Layer    | Technology        |\n|----------|-------------------|\n| Frontend | Next.js, Tailwind |\n| Backend  | Prisma, Postgres  |\n| Payments | Stripe            |`}</Code>
      </motion.section>

      {/* GitHub Topics */}
      <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.2 }}>
        <SectionHeading id="github-topics" icon={Tag}>GitHub Topics API</SectionHeading>
        <p className="text-[#8B8B9A] leading-7 mb-6">
          Add specific GitHub topics to repositories to control how they appear in your portfolio — no code changes required.
        </p>

        <div className="space-y-4 mb-8">
          {[
            { topic: "portfolio", color: "text-[#8B8B9A] bg-white/[0.08] border-white/20", title: "Include Forked Repos", desc: "Forked repos are hidden by default. Adding this topic explicitly includes them in your portfolio listing." },
            { topic: "featured",  color: "text-amber-300 bg-amber-500/10 border-amber-500/25",  title: "Override Pinned Repos",  desc: "Pins this repo at the very top of your portfolio, overriding the standard GitHub pinned repos order." },
          ].map((t) => (
            <div key={t.topic} className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-[#131316] p-5">
              <div className="flex items-start gap-3">
                <code className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${t.color}`}>{t.topic}</code>
                <div>
                  <h3 className="text-white font-semibold text-sm">{t.title}</h3>
                  <p className="text-[#8B8B9A] text-sm mt-1 leading-relaxed">{t.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-[rgba(255,255,255,0.07)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.07)] bg-[#131316]">
                <th className="text-left px-4 py-3 text-[#55555F] font-semibold">Topic</th>
                <th className="text-left px-4 py-3 text-[#55555F] font-semibold">Effect</th>
                <th className="text-left px-4 py-3 text-[#55555F] font-semibold">Priority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgba(255,255,255,0.05)]">
              {[
                ["featured",       "Pinned at top, overrides GitHub pins", "Highest"],
                ["(GitHub pinned)","Shown in default pinned order",        "High"],
                ["portfolio",      "Includes forked repos in listing",     "Medium"],
                ["(none)",         "Standard public repos",                "Default"],
              ].map(([topic, effect, priority]) => (
                <tr key={topic} className="hover:bg-[#131316] transition-colors">
                  <td className="px-4 py-3"><code className="text-[#8B8B9A] font-mono text-xs">{topic}</code></td>
                  <td className="px-4 py-3 text-[#8B8B9A] text-xs">{effect}</td>
                  <td className="px-4 py-3"><span className="text-[10px] font-semibold text-[#55555F] bg-[#1A1A1F] px-2 py-0.5 rounded">{priority}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Callout type="tip">
          Combine both topics on a forked repo to include it in your portfolio AND pin it at the top.
        </Callout>

        <div className="mt-14 pt-8 border-t border-[rgba(255,255,255,0.06)] flex justify-between text-sm">
          <a href="https://vercel.com" target="_blank" rel="noopener noreferrer" className="text-[#8B8B9A] hover:underline">Deploy to Vercel →</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-[#8B8B9A] hover:underline">Open an Issue →</a>
        </div>
      </motion.section>
    </div>
  );
}
