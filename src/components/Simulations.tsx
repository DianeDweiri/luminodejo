import { ArrowUpRight, Moon, Orbit, Sparkles, Sun } from "lucide-react";
import type { Lang } from "@/data/data";

// change this one link if each simulation gets its own page
const LABS_URL = "https://luminodelabs.space/en";

const sims = [
  {
    icon: Sun,
    en: { t: "Eclipse Simulator", d: "Slide the Moon across the Sun and watch the shadow race over Earth." },
    ar: { t: "محاكي الكسوف", d: "حرّك القمر أمام الشمس وشاهد الظل يعبر الأرض." },
  },
  {
    icon: Sparkles,
    en: { t: "Star Swap", d: "Swap one star for another and see how a whole system changes." },
    ar: { t: "تبديل النجوم", d: "بدّل نجماً بآخر وشاهد كيف يتغير النظام كله." },
  },
  {
    icon: Moon,
    en: { t: "Lunar Eclipse", d: "Line up Sun, Earth and Moon, then watch the Moon turn red." },
    ar: { t: "خسوف القمر", d: "اصطفّ الشمس والأرض والقمر وشاهد القمر يحمرّ." },
  },
  {
    icon: Orbit,
    en: { t: "Space Object Lab", d: "Build your own planet, moon or comet and see how it behaves." },
    ar: { t: "مختبر الأجرام", d: "ابنِ كوكبك أو قمرك أو مذنبك وشاهد كيف يتصرف." },
  },
];

const copy = {
  en: { kicker: "CHAPTERS", title: "Four ways to play with the sky", launch: "Launch" },
  ar: { kicker: "الفصول", title: "أربع طرق للعب مع السماء", launch: "ابدأ" },
};

export default function Simulations({ lang }: { lang: Lang }) {
  const c = copy[lang];
  return (
    <section id="simulations" className="relative mx-auto my-16 w-[calc(100%-2rem)] max-w-5xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-8 h-80 opacity-50 [background-image:radial-gradient(color-mix(in_srgb,var(--color-line)_35%,transparent)_1.5px,transparent_1.5px)] [background-size:14px_14px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="relative">
        <span className="inline-block -rotate-2 rounded-full border-4 border-line bg-sun px-4 py-1 font-display text-xl text-ink">
          {c.kicker}
        </span>
        <h2 className="mb-8 mt-3 font-display text-5xl text-brand">{c.title}</h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {sims.map((s, i) => {
            const Icon = s.icon;
            return (
              <article
                key={s.en.t}
                className={`panel flex flex-col gap-3 p-5 ${i % 2 ? "sm:rotate-1" : "sm:-rotate-1"}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-line bg-sun text-ink">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="font-display text-3xl" dir="ltr">
                    #{String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-3xl text-brand">{s[lang].t}</h3>
                <p>{s[lang].d}</p>
                <a
                  className="btn mt-auto justify-center"
                  href={LABS_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  {c.launch} <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
