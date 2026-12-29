import { connection } from "next/server";
import {
  ArrowUpRight,
  Bot,
  Brain,
  ShieldCheck,
  FlaskConical,
  Globe,
  Moon,
  Orbit,
  Rocket,
  Sparkles,
  Sun,
  Telescope,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Lang } from "@/data/data";
import { builtInProjects, type IconKey } from "@/data/projects";
import { listPublicProjects } from "@/lib/queries";

const icons: Record<IconKey, LucideIcon> = {
  sun: Sun,
  sparkles: Sparkles,
  moon: Moon,
  orbit: Orbit,
  users: Users,
  flask: FlaskConical,
  rocket: Rocket,
  telescope: Telescope,
  globe: Globe,
  bot: Bot,
  brain: Brain,
  shield: ShieldCheck,
};

const copy = {
  en: { kicker: "PROJECTS", title: "Everything we're building", visit: "Visit", end: "TO BE CONTINUED..." },
  ar: { kicker: "المشاريع", title: "كل ما نبنيه", visit: "زيارة", end: "يتبع..." },
};

type Card = {
  key: string;
  icon: IconKey;
  title: string;
  text: string;
  tag: string;
  button: string;
  url: string;
  image: string;
};

async function load(lang: Lang): Promise<Card[]> {
  const ar = lang === "ar";
  const db = await listPublicProjects();

  if (db && db.total > 0) {
    return db.rows.map((p) => ({
      key: String(p.id),
      icon: (p.icon in icons ? p.icon : "rocket") as IconKey,
      title: (ar && p.title_ar) || p.title_en,
      text: (ar && p.text_ar) || p.text_en,
      tag: (ar && p.tag_ar) || p.tag_en,
      button: (ar && p.button_ar) || p.button_en,
      url: (ar && p.url_ar) || p.url_en,
      image: p.uploaded ? `/project-image/${p.id}?v=${p.v}` : "",
    }));
  }

  // built-in list (until you import it in the admin, or if the database is down)
  return builtInProjects().map((p, i) => ({
    key: `built-in-${i}`,
    icon: p.icon,
    title: ar ? p.title_ar : p.title_en,
    text: ar ? p.text_ar : p.text_en,
    tag: ar ? p.tag_ar : p.tag_en,
    button: ar ? p.button_ar : p.button_en,
    url: ar ? p.url_ar : p.url_en,
    image: "",
  }));
}

export default async function Projects({ lang }: { lang: Lang }) {
  await connection(); // always show the latest projects
  const c = copy[lang];
  const cards = await load(lang);
  if (cards.length === 0) return null;

  return (
    <section id="projects" className="relative mx-auto my-16 w-[calc(100%-2rem)] max-w-5xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-8 h-80 opacity-50 [background-image:radial-gradient(color-mix(in_srgb,var(--color-line)_35%,transparent)_1.5px,transparent_1.5px)] [background-size:14px_14px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div className="relative">
        <span className="inline-block -rotate-2 rounded-full border-4 border-line bg-sun px-4 py-1 font-display text-xl text-ink">
          {c.kicker}
        </span>
        <h2 className="mb-8 mt-3 font-display text-5xl text-brand">{c.title}</h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <article
                key={p.key}
                className={`panel flex flex-col overflow-hidden ${i % 2 ? "sm:rotate-1" : "sm:-rotate-1"}`}
              >
                {p.image && (
                  <div className="relative aspect-[16/9] border-b-4 border-line bg-surface-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-line bg-sun text-ink">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="flex flex-col items-end gap-1">
                      {p.tag && (
                        <span className="rounded-full border-2 border-line bg-white px-3 py-0.5 text-sm font-bold text-ink">
                          {p.tag}
                        </span>
                      )}
                      <span className="font-display text-2xl" dir="ltr">
                        #{String(i + 1).padStart(2, "0")}
                      </span>
                    </span>
                  </div>

                  <h3 className="break-words font-display text-3xl text-brand">{p.title}</h3>
                  {p.text && <p>{p.text}</p>}

                  {p.url && (
                    <a
                      className="btn mt-auto justify-center"
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {p.button || c.visit} <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center">
          <span className="inline-block -rotate-1 border-4 border-line bg-sun px-4 py-2 font-display text-2xl text-ink shadow-[4px_4px_0_currentColor]">
            {c.end}
          </span>
        </p>
      </div>
    </section>
  );
}
