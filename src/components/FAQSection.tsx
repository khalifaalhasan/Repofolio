"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useLang } from "@/contexts/LanguageContext";

function Item({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.3, delay: i * 0.04 }}
      className="border-b border-[rgba(255,255,255,0.06)] last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-4 text-left group"
      >
        <span className="text-sm font-medium text-[#F2F2F7] group-hover:text-white transition-colors">
          {q}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#55555F] flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div className={`overflow-hidden transition-all duration-200 ${open ? "max-h-64 pb-4" : "max-h-0"}`}>
        <p className="text-sm text-[#8B8B9A] leading-relaxed">{a}</p>
      </div>
    </motion.div>
  );
}

export default function FAQSection() {
  const { t } = useLang();
  return (
    <section id="faq" className="py-24 lg:py-32 bg-[#0E0E10]">
      <div className="px-4 sm:px-8 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-[#8B8B9A] mb-4">
            {t.faq.label}
          </p>
          <h2 className="text-3xl font-bold text-white tracking-tight mb-3">{t.faq.headline}</h2>
          <p className="text-[#8B8B9A] text-sm">
            {t.faq.sub}{" "}
            <Link href="/docs" className="text-[#8B8B9A] hover:underline">
              {t.faq.subLink}
            </Link>
          </p>
        </motion.div>

        <div className="border border-[rgba(255,255,255,0.07)] rounded-xl bg-[#131316] px-6">
          {t.faq.items.map((item, i) => (
            <Item key={i} q={item.q} a={item.a} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
