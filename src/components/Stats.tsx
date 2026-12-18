import { Star } from "lucide-react";
import type { Lang } from "@/data/data";

const items = {
  en: [
    { n: "2025", l: "Founded" },
    { n: "4", l: "Simulations" },
    { n: "5", l: "Crew members" },
    { n: "2", l: "Languages" },
  ],
  ar: [
    { n: "2025", l: "سنة التأسيس" },
    { n: "4", l: "محاكيات" },
    { n: "5", l: "أعضاء الفريق" },
    { n: "2", l: "لغتان" },
  ],
};

export default function Stats({ lang }: { lang: Lang }) {
  return (
    <section className="mx-auto my-16 grid w-[calc(100%-2rem)] max-w-5xl grid-cols-2 gap-5 md:grid-cols-4">
      {items[lang].map((s, i) => (
        <div
          key={s.l}
          className={`panel relative flex flex-col items-center p-5 text-center ${i % 2 ? "rotate-1" : "-rotate-1"}`}
        >
          <Star size={20} aria-hidden="true" className="absolute end-3 top-3 fill-sun stroke-line" />
          <span className="font-display text-6xl text-brand" dir="ltr">{s.n}</span>
          <span className="font-semibold">{s.l}</span>
        </div>
      ))}
    </section>
  );
}
