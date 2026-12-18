import Image from "next/image";
import { connection } from "next/server";
import { ExternalLink, User } from "lucide-react";
import { extra, voice } from "@/data/data";
import type { Lang } from "@/data/data";
import { listPublicCrew } from "@/lib/queries";

const wrap = "mx-auto my-12 w-[calc(100%-2rem)] max-w-5xl";
const heading = "font-display mb-6 text-5xl text-brand";

type Member = { key: string; name: string; role: string; bio: string; photo: string; uploaded: boolean };

async function loadCrew(lang: Lang): Promise<Member[]> {
  const ar = lang === "ar";
  const db = await listPublicCrew();

  if (db && db.total > 0) {
    return db.rows.map((c) => ({
      key: String(c.id),
      name: (ar && c.name_ar) || c.name_en,
      role: (ar && c.role_ar) || c.role_en,
      bio: (ar && c.bio_ar) || c.bio_en,
      photo: c.photo,
      uploaded: c.uploaded,
    }));
  }

  // built-in crew from data.ts (until you import it, or if the database is down)
  return extra[lang].crew.map((m) => ({
    key: m.img,
    name: m.name,
    role: m.role,
    bio: voice[lang].crew[m.img as keyof typeof voice.en.crew] ?? "",
    photo: `/crew/${m.img === "diane" ? "diane-guide" : m.img}.png`,
    uploaded: false,
  }));
}

export default async function More({ lang }: { lang: Lang }) {
  await connection(); // always read the latest crew
  const t = extra[lang];
  const crew = await loadCrew(lang);

  return (
    <>
      <section className={`${wrap} panel p-6`}>
        <h2 className={heading}>{t.nameTitle}</h2>
        <p className="text-lg">{t.name}</p>
      </section>

      {crew.length > 0 && (
        <section id="crew" className={wrap}>
          <h2 className={heading}>{t.crewTitle}</h2>
          <ul className="flex flex-wrap justify-center gap-6">
            {crew.map((m) => (
              <li key={m.key} className="panel w-full max-w-xs overflow-hidden transition-transform odd:-rotate-1 even:rotate-1 hover:rotate-0">
                <div className="halftone relative h-64 border-b-4 border-line">
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={m.name}
                      fill
                      sizes="320px"
                      unoptimized={m.uploaded}
                      className="object-contain object-bottom"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <User size={72} aria-hidden="true" />
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-display text-3xl text-brand">{m.name}</h3>
                  {m.role && (
                    <p className="my-2 inline-block border-2 border-line bg-sun px-2 font-semibold text-ink">{m.role}</p>
                  )}
                  {m.bio && <p className="mt-2 rounded-3xl border-4 border-line bg-bg p-3">{m.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={wrap}>
        <h2 className={heading}>{t.questTitle}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {t.quests.map((q) => (
            <article key={q.title} className="panel flex flex-col items-start gap-3 p-6">
              <h3 className="font-display text-3xl text-brand">{q.title}</h3>
              <p>{q.text}</p>
              <a href={q.url} target="_blank" rel="noreferrer" className="btn mt-auto">{q.button} <ExternalLink size={18} aria-hidden /></a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
