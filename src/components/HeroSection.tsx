"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import InteractiveHeroMedia from "@/components/InteractiveHeroMedia";

export default function HeroSection() {
  const { t } = useLang();

  return (
    <section id="hero" className="relative bg-[#0E0E10] overflow-hidden">
      {/* ── Hero text area ─────────────────────────────── */}
      <div className="px-4 sm:px-8 lg:px-24 pt-48 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          {/* Headline — matching Linear: 700 weight, tight tracking, pure white */}
          <h1 className="text-[48px] sm:text-[60px] lg:text-[68px] font-semibold text-white leading-[1.1] tracking-[-0.025em] max-w-3xl mb-6">
            {t.hero.headline1} {t.hero.headline2}
          </h1>

          {/* Subtitle row: description left · badges right — full width like Linear */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-[15px] text-[#8B8B9A] leading-relaxed max-w-md">
              {t.hero.sub}
            </p>

            {/* Right-side badges — mirrors Linear's chip on the right */}
            <div className="flex flex-col sm:items-end gap-2">
              {/* GitHub Stars */}
              <a
                href="https://github.com/khalifaalhasan/repofolio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#8B8B9A] hover:text-white transition-colors flex-shrink-0 group"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                Star on GitHub
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* NPM available */}
              <a
                href="https://www.npmjs.com/package/create-repofolio"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#8B8B9A] hover:text-white transition-colors flex-shrink-0 group"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                {t.hero.badge}
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* CTAs — compact, below the subtitle row */}
          <div className="flex items-center gap-3 mt-9">
            <Link
              href="/docs"
              className="px-4 py-2 text-sm font-semibold text-black bg-white hover:bg-[#F0F0F0] rounded-lg transition-colors"
            >
              {t.hero.cta1}
            </Link>
            <a
              href="https://repofolio-demo.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm text-[#8B8B9A] border border-[rgba(255,255,255,0.1)] rounded-lg hover:text-white hover:border-[rgba(255,255,255,0.2)] transition-all"
            >
              {t.hero.cta2}
            </a>
          </div>
        </motion.div>
      </div>

      {/* ── Full-bleed product preview — exactly like Linear ── */}
      <InteractiveHeroMedia />

      <div className="h-px bg-[rgba(255,255,255,0.06)]" />
    </section>
  );
}
