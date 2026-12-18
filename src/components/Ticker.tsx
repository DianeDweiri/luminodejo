import { Star } from "lucide-react";
import type { Lang } from "@/data/data";

const words = {
  en: ["WHOOSH", "ECLIPSE", "BOOM", "STAR SWAP", "ZOOM", "MOON MODE", "POW", "SPACE LAB"],
  ar: ["ووش", "كسوف", "بوم", "تبديل النجوم", "زووم", "خسوف", "باو", "مختبر الفضاء"],
};

export default function Ticker({ lang }: { lang: Lang }) {
  const row = [...words[lang], ...words[lang]];
  return (
    <div aria-hidden="true" className="my-14 overflow-x-clip py-2" dir="ltr">
      <div className="-rotate-1 overflow-hidden border-y-4 border-line bg-sun py-3 text-ink">
        <div className="lum-marquee flex w-max items-center gap-10 font-display text-4xl">
          {[...row, ...row].map((w, i) => (
            <span key={i} className="flex items-center gap-10">
              {w}
              <Star size={22} fill="currentColor" aria-hidden />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
