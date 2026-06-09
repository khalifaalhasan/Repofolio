"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const themes = [
  {
    id: "default",
    name: "Default",
    description: "Zinc-based neutral — the Repofolio default. Balanced and professional.",
    colors: { bg: "#09090B", surface: "#18181B", accent: "#A1A1AA", primary: "#FAFAFA" },
    swatches: ["#09090B", "#18181B", "#27272A", "#FAFAFA", "#A1A1AA"],
    cliValue: "default",
  },
  {
    id: "slate",
    name: "Slate",
    description: "Cool-toned grays with a slight blue cast. Clean and technical.",
    colors: { bg: "#020817", surface: "#0F172A", accent: "#64748B", primary: "#F8FAFC" },
    swatches: ["#020817", "#0F172A", "#1E293B", "#F8FAFC", "#64748B"],
    cliValue: "slate",
  },
  {
    id: "rose",
    name: "Rose",
    description: "Warm rose-pink accent against a deep dark base. Bold and memorable.",
    colors: { bg: "#0A0608", surface: "#1A0C10", accent: "#F43F5E", primary: "#FFF1F2" },
    swatches: ["#0A0608", "#1A0C10", "#2D1018", "#FFF1F2", "#F43F5E"],
    cliValue: "rose",
  },
  {
    id: "blue",
    name: "Blue",
    description: "Classic blue primary — familiar, trustworthy, and highly readable.",
    colors: { bg: "#020B14", surface: "#0C1A2B", accent: "#3B82F6", primary: "#EFF6FF" },
    swatches: ["#020B14", "#0C1A2B", "#172B44", "#EFF6FF", "#3B82F6"],
    cliValue: "blue",
  },
  {
    id: "violet",
    name: "Violet",
    description: "Deep violet primary — creative and distinctive. Inspired by Linear.",
    colors: { bg: "#08060E", surface: "#120D1E", accent: "#7C3AED", primary: "#F5F3FF" },
    swatches: ["#08060E", "#120D1E", "#1E1432", "#F5F3FF", "#7C3AED"],
    cliValue: "violet",
  },
  {
    id: "green",
    name: "Green",
    description: "Emerald green accent — great for developer tools and open-source projects.",
    colors: { bg: "#060C09", surface: "#0B1A10", accent: "#10B981", primary: "#ECFDF5" },
    swatches: ["#060C09", "#0B1A10", "#122B1B", "#ECFDF5", "#10B981"],
    cliValue: "green",
  },
  {
    id: "orange",
    name: "Orange",
    description: "Warm amber-orange — energetic and eye-catching.",
    colors: { bg: "#0C0800", surface: "#1A1000", accent: "#F97316", primary: "#FFF7ED" },
    swatches: ["#0C0800", "#1A1000", "#2B1A00", "#FFF7ED", "#F97316"],
    cliValue: "orange",
  },
  {
    id: "red",
    name: "Red",
    description: "High-contrast red primary. Makes your portfolio impossible to ignore.",
    colors: { bg: "#0C0505", surface: "#1A0A0A", accent: "#EF4444", primary: "#FEF2F2" },
    swatches: ["#0C0505", "#1A0A0A", "#2B0F0F", "#FEF2F2", "#EF4444"],
    cliValue: "red",
  },
  {
    id: "yellow",
    name: "Yellow",
    description: "Golden yellow accent — warm, playful, and full of personality.",
    colors: { bg: "#0C0B00", surface: "#1A1800", accent: "#EAB308", primary: "#FEFCE8" },
    swatches: ["#0C0B00", "#1A1800", "#2B2600", "#FEFCE8", "#EAB308"],
    cliValue: "yellow",
  },
];

export default function ThemesPage() {
  const { t } = useLang();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#0E0E10] pt-24 pb-24">
        <div className="px-4 sm:px-8 lg:px-24">
          {/* Back */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-[#8B8B9A] hover:text-white transition-colors mb-10"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-12"
          >
            <p className="text-xs font-semibold tracking-widest uppercase text-[#8B8B9A] mb-4">
              {t.themes.label}
            </p>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
              {t.themes.headline}
            </h1>
            <p className="text-[#8B8B9A] text-[15px] leading-relaxed max-w-xl">
              {t.themes.sub}
            </p>
          </motion.div>

          {/* How to use callout */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-12 p-5 rounded-xl border border-[rgba(255,255,255,0.07)] bg-[#131316]"
          >
            <p className="text-sm text-[#8B8B9A] mb-3">
              <span className="text-white font-medium">{t.themes.selectHint}</span>
            </p>
            <div className="bg-[#0E0E10] border border-[rgba(255,255,255,0.06)] rounded-lg px-4 py-2.5 font-mono text-sm text-[#8B8B9A] inline-block">
              <span className="text-[#8B8B9A]">$</span> npx create-repofolio{" "}
              <span className="text-[#8B8B9A]">--theme violet</span>
            </div>
            <p className="text-xs text-[#55555F] mt-3">
              {t.themes.configHint}{" "}
              <code className="text-[#8B8B9A]">{t.themes.configFile}</code>{" "}
              to swap themes anytime after setup.
            </p>
          </motion.div>

          {/* Theme grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {themes.map((theme, i) => (
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="group relative border border-[rgba(255,255,255,0.07)] rounded-2xl bg-[#131316] overflow-hidden hover:border-[rgba(255,255,255,0.14)] transition-colors"
              >
                {/* Preview swatch area */}
                <div
                  className="relative h-40 flex items-center justify-center"
                  style={{ background: theme.colors.bg }}
                >
                  {/* Mini UI mockup */}
                  <div
                    className="w-3/4 rounded-lg border p-3 flex flex-col gap-2"
                    style={{
                      background: theme.colors.surface,
                      borderColor: "rgba(255,255,255,0.08)",
                    }}
                  >
                    <div
                      className="h-1.5 w-1/2 rounded-full"
                      style={{ background: theme.colors.primary, opacity: 0.6 }}
                    />
                    <div
                      className="h-1 w-3/4 rounded-full opacity-30"
                      style={{ background: theme.colors.primary }}
                    />
                    <div className="flex gap-1.5 mt-1">
                      <div
                        className="h-5 w-14 rounded"
                        style={{ background: theme.colors.accent }}
                      />
                      <div
                        className="h-5 w-14 rounded opacity-20"
                        style={{ background: theme.colors.primary }}
                      />
                    </div>
                  </div>

                  {/* Default badge */}
                  {theme.id === "default" && (
                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.08] border border-white/20 text-[10px] text-[#8B8B9A] font-medium">
                      <Check className="w-2.5 h-2.5" />
                      Default
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-5">
                  {/* Color swatches */}
                  <div className="flex gap-1.5 mb-4">
                    {theme.swatches.map((c, si) => (
                      <div
                        key={si}
                        className="w-5 h-5 rounded-full border border-white/10"
                        style={{ background: c }}
                      />
                    ))}
                  </div>

                  <h3 className="font-semibold text-white mb-1">{theme.name}</h3>
                  <p className="text-xs text-[#8B8B9A] leading-relaxed mb-4">{theme.description}</p>

                  <div className="bg-[#0E0E10] border border-[rgba(255,255,255,0.06)] rounded-lg px-3 py-2 font-mono text-xs text-[#55555F]">
                    <span className="text-[#8B8B9A]">--theme</span>{" "}
                    <span className="text-[#8B8B9A]">{theme.cliValue}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Attribution */}
          <p className="mt-10 text-xs text-[#55555F] text-center">
            Theme system based on{" "}
            <a
              href="https://tweaks.cn"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8B8B9A] hover:text-white underline underline-offset-2 transition-colors"
            >
              tweaks.cn
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
