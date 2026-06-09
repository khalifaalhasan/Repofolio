"use client";

import { motion } from "framer-motion";
import { Terminal, Key, Rocket } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const icons = [Terminal, Key, Rocket];

export default function HowItWorksSection() {
  const { t } = useLang();

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-[#0A0A0C] border-y border-[rgba(255,255,255,0.06)]">
      <div className="px-4 sm:px-8 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#8B8B9A] mb-4">
            {t.howItWorks.label}
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-3">
            {t.howItWorks.headline}
          </h2>
          <p className="text-[#8B8B9A] text-[15px] leading-relaxed max-w-lg">
            {t.howItWorks.sub}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.howItWorks.steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative border border-[rgba(255,255,255,0.07)] rounded-xl bg-[#131316] p-6 hover:border-[rgba(255,255,255,0.12)] transition-colors"
              >
                {/* Step number — top right */}
                <span className="absolute top-5 right-5 text-xs font-mono text-[#55555F]">
                  {step.num}
                </span>

                <div className="w-9 h-9 rounded-lg bg-[#1A1A1F] border border-[rgba(255,255,255,0.07)] flex items-center justify-center mb-5">
                  <Icon className="w-4 h-4 text-[#8B8B9A]" />
                </div>

                <h3 className="font-semibold text-white text-[15px] mb-2">{step.title}</h3>
                <p className="text-sm text-[#8B8B9A] leading-relaxed mb-5">{step.description}</p>

                <div className="bg-[#0E0E10] border border-[rgba(255,255,255,0.06)] rounded-lg px-4 py-2.5 font-mono text-sm text-[#8B8B9A]">
                  <span className="text-[#8B8B9A]">$</span> {step.code}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
