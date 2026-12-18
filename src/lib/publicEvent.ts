import type { Lang } from "@/data/data";
import type { EventRow } from "@/lib/queries";
import type { PublicEvent } from "@/components/EventsView";

export function toPublicEvent(e: EventRow, lang: Lang): PublicEvent {
  const ar = lang === "ar";
  const fmt = new Intl.DateTimeFormat(ar ? "ar-JO" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Amman",
  });
  const left = e.capacity === null ? null : Math.max(0, e.capacity - e.taken);
  return {
    id: e.id,
    title: (ar && e.title_ar) || e.title_en,
    text: (ar && e.text_ar) || e.text_en,
    place: (ar && e.place_ar) || e.place_en,
    dateLabel: e.starts_at ? fmt.format(new Date(e.starts_at)) : "",
    open: !e.starts_at || new Date(e.starts_at).getTime() > Date.now(),
    full: left === 0,
    left,
  };
}
