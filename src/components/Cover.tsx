"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { data, type Lang } from "@/data/data";

export default function Cover({ lang }: { lang: Lang }) {
  const t = data[lang];

  return (
    <section className="panel relative mx-auto flex min-h-[80vh] w-[calc(100%-2rem)] max-w-3xl flex-col items-center justify-between gap-6 overflow-hidden p-5 text-center">
      <div aria-hidden className="sunburst absolute inset-0" />

      <h1 className="font-display relative -rotate-2 border-4 border-line bg-sun px-5 py-2 text-6xl text-ink shadow-[6px_6px_0_var(--line)] sm:text-8xl">
        {t.brand}
      </h1>

      <div aria-hidden className="relative size-56 sm:size-72">
        <div className="absolute inset-0 rounded-full border-4 border-line bg-sun shadow-[0_0_60px_var(--sun)]" />
        <motion.div
          initial={{ x: -180, y: -80 }}
          animate={{ x: 36, y: -18 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
          className="absolute inset-3 rounded-full border-4 border-line bg-[#682860]"
        />
        <motion.svg
          viewBox="0 0 100 100"
          className="absolute -bottom-4 -left-4 size-20"
          animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <circle cx="50" cy="50" r="46" fill="#8053a0" stroke="#2a0a33" strokeWidth="6" />
          <path d="M50 14Q56 44 86 50Q56 56 50 86Q44 56 14 50Q44 44 50 14Z" fill="#ffe814" />
        </motion.svg>
      </div>

      <div className="relative flex flex-col items-center gap-4">
        <motion.span
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 6 }}
          transition={{ type: "spring", delay: 1 }}
          className="font-sticker rounded-full border-4 border-line bg-[#682860] px-5 py-2 text-xl text-[#fff6cc]"
        >
          {t.issue}
        </motion.span>
        <p className="border-4 border-line bg-[#fff6cc] px-4 py-2 font-semibold text-ink">{t.tagline}</p>
        <a href="#origin" className="btn">
          {t.open}
          <ArrowDown size={18} aria-hidden />
        </a>
      </div>
    </section>
  );
}
