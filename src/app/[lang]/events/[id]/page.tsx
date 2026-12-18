import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { languages, type Lang } from "@/data/data";
import { getEvent } from "@/lib/queries";
import { toPublicEvent } from "@/lib/publicEvent";
import { SITE } from "@/lib/site";
import { EventCard } from "@/components/EventsView";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ lang: string; id: string }> };

async function load(lang: string, id: string) {
  if (!languages.includes(lang as Lang) || !/^\d+$/.test(id)) return null;
  const row = await getEvent(Number(id)).catch(() => null);
  if (!row || !row.published) return null;
  return toPublicEvent(row, lang as Lang);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, id } = await params;
  const ev = await load(lang, id);
  if (!ev) return { title: "Luminode" };
  const meta = [ev.dateLabel, ev.place].filter(Boolean).join(" · ");
  const description = [meta, ev.text.slice(0, 140)].filter(Boolean).join(". ");
  const url = `${SITE}/${lang}/events/${id}`;
  const title = `${ev.title} | Luminode`;
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: `${SITE}/en/events/${id}`, ar: `${SITE}/ar/events/${id}` },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Luminode",
      title: ev.title,
      description,
      locale: lang === "ar" ? "ar_JO" : "en_US",
    },
    twitter: { card: "summary", title: ev.title, description },
  };
}

export default async function EventPage({ params }: Props) {
  const { lang, id } = await params;
  const ev = await load(lang, id);
  if (!ev) notFound();
  const ar = lang === "ar";
  return (
    <section className="mx-auto my-12 w-[calc(100%-2rem)] max-w-5xl">
      <Link
        href={`/${lang}#events`}
        className="mb-6 inline-block rounded-full border-4 border-line bg-sun px-4 py-1 font-display text-lg text-ink"
      >
        {ar ? "← كل الفعاليات" : "← All events"}
      </Link>
      <EventCard lang={lang as Lang} ev={ev} />
    </section>
  );
}
