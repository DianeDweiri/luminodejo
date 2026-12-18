import Image from "next/image";
import { data, voice, type Lang } from "@/data/data";

export default function Origin({ lang }: { lang: Lang }) {
  const t = data[lang];
  return (
    <section id="origin" className="mx-auto my-12 grid w-[calc(100%-2rem)] max-w-5xl gap-6 md:grid-cols-2">
      <h2 className="font-display text-5xl text-brand md:col-span-2">{t.originTitle}</h2>
      <div className="panel flex flex-col justify-end p-4">
        <p className="rounded-3xl border-4 border-line bg-sun px-4 py-3 text-center font-semibold text-ink">{t.bubble}</p>
        <Image src="/story/diane-layan.jpeg" alt="Diane and Layan" width={1215} height={1295} className="mx-auto mt-3 h-auto max-h-[420px] w-auto rounded-2xl border-4 border-line" />
      </div>
      <div className="flex flex-col gap-4">
        {voice[lang].story.map((line) => (
          <p key={line} className="panel bg-sun p-4 text-lg text-ink odd:-rotate-1 even:rotate-1">{line}</p>
        ))}
      </div>
      {[["campus", t.campus, 864], ["petra", t.jordan, 756]].map(([img, caption, h]) => (
        <figure key={img} className="panel overflow-hidden md:col-span-2">
          {img === "campus" ? (
            <Image src="/story/diane-layan2.jpeg" alt={String(caption)} width={1016} height={406} className="mx-auto h-auto w-full max-w-3xl" />
          ) : (
            <Image src="/story/jordan-flag.jpeg" alt={String(caption)} width={1142} height={571} className="mx-auto h-auto w-full max-w-3xl" />
          )}
          <figcaption className="border-t-4 border-line bg-sun p-3 font-semibold text-ink">{caption}</figcaption>
        </figure>
      ))}
    </section>
  );
}
