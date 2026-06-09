"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { GitBranch, Menu, X } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function Navbar() {
  const { t, lang, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: t.nav.product,    href: "/#features" },
    { label: t.nav.howItWorks, href: "/#how-it-works" },
    { label: t.nav.themes,     href: "/themes" },
    { label: t.nav.docs,       href: "/docs" },
    { label: t.nav.faq,        href: "/#faq" },
  ];

  const borderClass = scrolled
    ? "border-b border-[rgba(255,255,255,0.07)] bg-[#0E0E10]/90 backdrop-blur-xl"
    : "border-b border-transparent bg-transparent";

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 h-14 transition-all duration-300 ${borderClass}`}>
        {/* Inner container — same max-width as all sections */}
        <div className="h-full px-4 sm:px-8 lg:px-24 flex items-center justify-between">

          {/* ── LEFT: Logo only ─────────────────────────────── */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-7 h-7 rounded-md bg-white flex items-center justify-center">
              <GitBranch className="w-3.5 h-3.5 text-black" />
            </div>
            <span className="font-semibold text-white text-[15px] tracking-tight">
              Repofolio
            </span>
          </Link>

          {/* ── RIGHT: Nav links + divider + lang + divider + CTA ── */}
          <div className="hidden md:flex items-center">
            {/* Nav links */}
            <nav className="flex items-center gap-0.5 mr-3">
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  className="px-3 py-1.5 text-sm text-[#8B8B9A] hover:text-white hover:bg-white/[0.05] rounded-md transition-all duration-150"
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            {/* Divider */}
            <div className="w-px h-5 bg-[rgba(255,255,255,0.12)] mx-3" />

            {/* Language toggle */}
            <button
              onClick={toggle}
              className="px-2.5 py-1.5 text-xs text-[#8B8B9A] hover:text-white hover:bg-white/[0.05] rounded-md transition-all flex items-center gap-1.5"
            >
              <span className="text-base leading-none">{lang === "en" ? "🇮🇩" : "🇬🇧"}</span>
              {lang === "en" ? "ID" : "EN"}
            </button>

            {/* Divider */}
            <div className="w-px h-5 bg-[rgba(255,255,255,0.12)] mx-3" />

            {/* CTA — white pill like Linear's "Sign up" */}
            <Link
              href="/docs"
              className="px-4 py-1.5 text-sm font-medium text-black bg-white hover:bg-[#F0F0F0] rounded-lg transition-colors"
            >
              {t.nav.getStarted}
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg text-[#8B8B9A] hover:text-white hover:bg-white/[0.05] transition-all"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="fixed top-14 inset-x-0 z-40 border-b border-[rgba(255,255,255,0.07)] bg-[#0E0E10]/95 backdrop-blur-xl md:hidden"
          >
            <nav className="px-4 py-3 flex flex-col gap-0.5">
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 text-sm text-[#8B8B9A] hover:text-white hover:bg-white/[0.05] rounded-lg transition-all"
                >
                  {l.label}
                </Link>
              ))}
              <div className="flex gap-2 mt-2 pt-2 border-t border-[rgba(255,255,255,0.07)]">
                <button
                  onClick={() => { toggle(); setOpen(false); }}
                  className="flex-1 py-2 text-sm text-center text-[#8B8B9A] bg-white/[0.04] rounded-lg"
                >
                  {lang === "en" ? "🇮🇩 Bahasa" : "🇬🇧 English"}
                </button>
                <Link
                  href="/docs"
                  onClick={() => setOpen(false)}
                  className="flex-1 py-2 text-sm font-medium text-center text-black bg-white rounded-lg"
                >
                  {t.nav.getStarted}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
