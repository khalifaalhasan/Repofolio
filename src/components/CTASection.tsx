"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

export default function CTASection() {
  const { t } = useLang();

  return (
    <section className="py-24 lg:py-36 bg-[#0A0A0C] border-t border-[rgba(255,255,255,0.06)]">
      <div className="px-4 sm:px-8 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Left-aligned like Linear's footer CTA */}
          <p className="text-xs font-semibold tracking-widest uppercase text-[#8B8B9A] mb-6">
            {t.cta.badge}
          </p>
          <h2 className="text-4xl lg:text-6xl font-extrabold text-white tracking-[-0.02em] leading-[1.06] mb-6 max-w-3xl">
            {t.cta.headline1}{" "}
            <span className="accent-text">{t.cta.headline2}</span>
          </h2>
          <p className="text-[#8B8B9A] text-[15px] max-w-md leading-relaxed mb-10">
            {t.cta.sub}
          </p>

          <div className="flex flex-col sm:flex-row items-start gap-3">
            <Link
              href="/docs"
              className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-black bg-white hover:bg-[#F0F0F0] rounded-lg transition-colors"
            >
              {t.cta.btn1}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <a
              href="https://github.com/khalifaalhasan/repofolio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm text-[#8B8B9A] border border-[rgba(255,255,255,0.1)] rounded-lg hover:text-white hover:border-[rgba(255,255,255,0.2)] transition-all"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              {t.cta.btn2}
            </a>
          </div>

          <p className="mt-8 text-xs text-[#55555F]">{t.cta.fine}</p>
        </motion.div>
      </div>
    </section>
  );
}
