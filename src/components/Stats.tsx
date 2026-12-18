import { connection } from "next/server";
import { Star } from "lucide-react";
import type { Lang } from "@/data/data";
import { listPublicCrew } from "@/lib/queries";

const FALLBACK_CREW = 5; // shown only if the database can't be reached or the crew table is still empty

const labels = {
  en: { founded: "Founded", sims: "Simulations", crew: "Crew members", langs: "Languages" },
  ar: { founded: "سنة التأسيس", sims: "محاكيات", crew: "أعضاء الفريق", langs: "لغتان" },
};

export default async function Stats({ lang }: { lang: Lang }) {
  await connection(); // read fresh, so admin changes show without a redeploy

  const db = await listPublicCrew();
  const crewCount = db && db.total > 0 ? db.rows.length : FALLBACK_CREW;

  const l = labels[lang];
  const items = [
    { n: "2025", l: l.founded },
    { n: "4", l: l.sims },
    { n: String(crewCount), l: l.crew },
    { n: "2", l: l.langs },
  ];

  return (
    <section className="mx-auto my-16 grid w-[calc(100%-2rem)] max-w-5xl grid-cols-2 gap-5 md:grid-cols-4">
      {items.map((s, i) => (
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
