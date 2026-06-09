"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface HeroMediaProps {
  videoSrc?: string;
  imageSrc?: string;
  alt?: string;
}

export default function HeroMedia({ videoSrc, imageSrc, alt = "Repofolio preview" }: HeroMediaProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.55 }}
      className="relative w-full mt-12"
    >
      {/* Top fade */}
      <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-[#0E0E10] to-transparent z-10 pointer-events-none" />

      {/* Same container width as all other sections */}
      <div className="px-4 sm:px-8 lg:px-24">
        {/* Browser chrome — no border-radius on bottom (bleeds into next section) */}
        <div className="rounded-t-xl border border-b-0 border-[rgba(255,255,255,0.1)] overflow-hidden bg-[#131316] shadow-[0_-8px_60px_rgba(0,0,0,0.6)]">
          {/* Title bar */}
          <div className="flex items-center gap-2 px-4 py-2.5 bg-[#0E0E10] border-b border-[rgba(255,255,255,0.07)]">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <div className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="flex-1 mx-3">
              <div className="flex items-center gap-1.5 bg-[#1A1A1F] border border-[rgba(255,255,255,0.07)] rounded-md px-3 py-1 max-w-[260px] mx-auto">
                <svg className="w-3 h-3 text-[#55555F] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-[11px] text-[#55555F] font-mono">yourname.vercel.app</span>
              </div>
            </div>
            <div className="w-16" />
          </div>

        {/* 16:9 content */}
        <div className="relative w-full aspect-video bg-[#0E0E10]">
          {videoSrc ? (
            <video
              src={videoSrc}
              autoPlay
              loop
              muted
              playsInline
              poster={imageSrc}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : imageSrc ? (
            <Image src={imageSrc} alt={alt} fill className="object-cover" priority />
          ) : (
            /* Skeleton placeholder — dark Linear-style */
            <div className="absolute inset-0 p-6 flex flex-col gap-4">
              {/* Mock nav bar */}
              <div className="flex items-center justify-between opacity-60">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded bg-white" />
                  <div className="h-2.5 w-20 bg-[#1A1A1F] rounded-full" />
                </div>
                <div className="flex gap-2">
                  {[40, 36, 44, 32].map((w, i) => (
                    <div key={i} className="h-2 rounded-full bg-[#1A1A1F]" style={{ width: w }} />
                  ))}
                </div>
                <div className="h-7 w-24 bg-white/[0.12] rounded-md" />
              </div>

              {/* Mock hero inside preview */}
              <div className="flex-1 flex flex-col items-center justify-center gap-3 py-4 opacity-70">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-white/30 to-white/10" />
                <div className="h-4 w-52 bg-[#F2F2F7]/20 rounded-full" />
                <div className="h-2.5 w-64 bg-[#8B8B9A]/20 rounded-full" />
                <div className="h-2.5 w-48 bg-[#8B8B9A]/20 rounded-full" />
                <div className="flex gap-2 mt-3">
                  <div className="h-8 w-28 bg-white/25 rounded-lg" />
                  <div className="h-8 w-28 bg-white/5 border border-white/10 rounded-lg" />
                </div>
              </div>

              {/* Mock project grid */}
              <div className="grid grid-cols-4 gap-3 opacity-50">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="rounded-lg border border-[rgba(255,255,255,0.07)] bg-[#131316] overflow-hidden">
                    <div className="aspect-video bg-[#1A1A1F]" />
                    <div className="p-2.5 flex flex-col gap-1.5">
                      <div className="h-2 w-3/4 bg-[#F2F2F7]/15 rounded-full" />
                      <div className="h-1.5 w-full bg-white/5 rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
