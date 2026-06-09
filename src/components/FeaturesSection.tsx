"use client";

import { motion } from "framer-motion";
import { Database, Zap, FolderOpen, Camera, Users, Star } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const icons = [Database, Zap, FolderOpen, Camera, Users, Star];

export default function FeaturesSection() {
  const { t } = useLang();

  return (
    <section id="features" className="py-24 lg:py-32 bg-[#0E0E10]">
      <div className="px-4 sm:px-8 lg:px-24">
        {/* Header — left-aligned like Linear feature sections */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#8B8B9A] mb-4">
            {t.features.label}
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white tracking-tight mb-3 max-w-xl">
            {t.features.headline}
          </h2>
          <p className="text-[#8B8B9A] text-[15px] leading-relaxed max-w-lg">
            {t.features.sub}
          </p>
        </motion.div>

        {/* Grid — Linear uses uniform cards, no color coding */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[rgba(255,255,255,0.07)] border border-[rgba(255,255,255,0.07)] rounded-2xl overflow-hidden">
          {t.features.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="bg-[#0E0E10] p-6 hover:bg-[#131316] transition-colors duration-200 group"
              >
                <div className="w-8 h-8 rounded-lg bg-[#1A1A1F] border border-[rgba(255,255,255,0.07)] flex items-center justify-center mb-5 group-hover:border-white/20 transition-colors">
                  <Icon className="w-4 h-4 text-[#8B8B9A]" />
                </div>
                <h3 className="font-semibold text-white text-[15px] mb-2">{item.title}</h3>
                <p className="text-sm text-[#8B8B9A] leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
