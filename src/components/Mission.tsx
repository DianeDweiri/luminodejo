import Link from "next/link";
import { CalendarDays, MessageCircle, Star, UserPlus } from "lucide-react";
import type { Lang } from "@/data/data";

const copy = {
  en: {
    title: "Come build with us",
    text: "AI beside people, never instead of them. Join the crew, pick an event, or send us your idea.",
    join: "Join the crew",
    events: "See events",
    write: "Write to us",
    sfx: "POW!",
  },
  ar: {
    title: "تعال وابنِ معنا",
    text: "ذكاء اصطناعي بجانب الإنسان، لا مكانه. انضم إلى الفريق، أو اختر فعالية، أو أرسل لنا فكرتك.",
    join: "انضم إلى الفريق",
    events: "الفعاليات",
    write: "راسلنا",
    sfx: "باو!",
  },
};

export default function Mission({ lang }: { lang: Lang }) {
  const c = copy[lang];
  return (
    <section className="panel relative mx-auto my-16 w-[calc(100%-2rem)] max-w-5xl overflow-hidden bg-sun! p-8 text-center text-ink md:p-12">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [background-image:repeating-conic-gradient(from_0deg,transparent_0_10deg,rgba(255,255,255,0.7)_10deg_20deg)]"
      />
      <span
        aria-hidden="true"
        className="absolute end-4 top-4 rotate-6 rounded-full border-4 border-line bg-white px-4 py-1 font-display text-2xl text-ink"
      >
        {c.sfx}
      </span>
      <Star aria-hidden="true" size={34} className="absolute bottom-6 start-6 fill-brand stroke-line" />

      <div className="relative flex flex-col items-center gap-4">
        <h2 className="font-display text-5xl md:text-7xl">{c.title}</h2>
        <p className="text-lg font-semibold">{c.text}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Link className="btn" href={`/${lang}/join`}>
            {c.join} <UserPlus size={18} aria-hidden="true" />
          </Link>
          <a className="btn" href="#events">
            {c.events} <CalendarDays size={18} aria-hidden="true" />
          </a>
          <a className="btn" href="#contact">
            {c.write} <MessageCircle size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
