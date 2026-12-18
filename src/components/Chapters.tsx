"use client";

import { motion, useScroll } from "framer-motion";
import { ArrowDown, ExternalLink } from "lucide-react";
import { data, type Lang } from "@/data/data";

const art = [
  ["bg-sun", "bg-[#682860] -translate-y-3 translate-x-8"],
  ["bg-[#c0453b]", "bg-[#682860]/40 translate-x-16"],
  ["bg-[#ffd23f] scale-125", "bg-[#14041a] scale-90"],
  ["bg-[#c77ddb]", "bg-sun scale-[0.3] translate-x-20 -translate-y-16"],
];

export default function Chapters({ lang }: { lang: Lang }) {
  const t = data[lang];
  const { scrollYProgress } = useScroll();

  return (
    <>
      <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-2 origin-left bg-sun rtl:origin-right" />
      {t.chapters.map((c, i) => (
        <section key={i} id={`page-${i + 2}`} className="mx-auto my-12 grid w-[calc(100%-2rem)] max-w-5xl gap-6 md:grid-cols-2">
          <motion.div initial={{ scale: 0.85, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} className={`panel halftone relative grid min-h-72 place-items-center overflow-hidden ${i % 2 ? "md:order-2 md:rotate-2" : "md:-rotate-2"}`}>
            <div aria-hidden className="relative size-40">
              <div className={`absolute inset-0 rounded-full border-4 border-line ${art[i][0]}`} />
              <div className={`absolute inset-0 rounded-full border-4 border-line ${art[i][1]}`} />
            </div>
            <span aria-hidden className="font-display absolute bottom-3 end-4 -rotate-6 border-4 border-line bg-sun px-3 text-4xl text-ink">{c.sfx}</span>
          </motion.div>
          <div className="panel flex flex-col items-start justify-center gap-4 p-6">
            <span className="font-sticker border-2 border-line bg-sun px-3 text-ink">{t.page} {i + 2}</span>
            <h2 className="font-display text-4xl text-brand sm:text-5xl">{c.title}</h2>
            <p>{c.text}</p>
            <a href={c.url} target="_blank" rel="noreferrer" className="btn">{c.button} <ExternalLink size={18} aria-hidden /></a>
            {i < t.chapters.length - 1 && (
              <a href={`#page-${i + 3}`} className="flex items-center gap-1 self-end underline">{t.next} <ArrowDown size={16} aria-hidden /></a>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
