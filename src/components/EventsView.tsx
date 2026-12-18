"use client";

import { useActionState } from "react";
import type { ReactNode } from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  Loader2,
  MapPin,
  MessageCircle,
  Rocket,
  Send,
  Ticket,
} from "lucide-react";
import { voice, type Lang } from "@/data/data";
import { luminode as contact } from "@/data/links";
import { registerForEvent } from "@/app/actions/register";

export type PublicEvent = {
  id: number;
  title: string;
  text: string;
  place: string;
  dateLabel: string;
  open: boolean;
  full: boolean;
  left: number | null;
};

type State = {
  ok?: boolean;
  error?: "invalid" | "email" | "phone" | "limit" | "closed" | "full" | "failed";
};

const field = "mt-1 w-full border-3 border-line bg-bg p-2";

const copy = {
  en: {
    kicker: "NEXT MISSION",
    soonTitle: "New events are being planned",
    soonText: "Workshops, sky-watching nights and live simulation sessions. Follow us to hear first.",
    soon: "SOON",
    tba: "Date to be announced",
    follow: "Follow us",
    write: "Write to us",
    left: "Seats left",
    closed: "Registration for this event is closed.",
    fullMsg: "This event is fully booked.",
    errors: {
      invalid: "Please enter your full name.",
      email: "That email address doesn't look right.",
      phone: "Please enter a valid phone number.",
      limit: "Too many attempts. Please try again later.",
      closed: "Registration for this event is closed.",
      full: "This event is fully booked.",
      failed: "We couldn't register you right now. Please email us at",
    },
  },
  ar: {
    kicker: "المهمة القادمة",
    soonTitle: "نخطط لفعاليات جديدة",
    soonText: "ورش عمل، ليالي رصد السماء وجلسات محاكاة مباشرة. تابعنا لتكون أول من يعرف.",
    soon: "قريباً",
    tba: "الموعد يُعلن لاحقاً",
    follow: "تابعنا",
    write: "راسلنا",
    left: "المقاعد المتبقية",
    closed: "انتهى التسجيل لهذه الفعالية.",
    fullMsg: "اكتملت مقاعد هذه الفعالية.",
    errors: {
      invalid: "أدخل اسمك الكامل.",
      email: "عنوان البريد الإلكتروني غير صحيح.",
      phone: "أدخل رقم هاتف صحيحاً.",
      limit: "محاولات كثيرة. حاول لاحقاً.",
      closed: "انتهى التسجيل لهذه الفعالية.",
      full: "اكتملت مقاعد هذه الفعالية.",
      failed: "تعذر التسجيل الآن. راسلنا على",
    },
  },
};

function TicketCard({
  icon,
  big,
  small,
  title,
  children,
  details,
}: {
  icon: ReactNode;
  big: string;
  small?: string;
  title: string;
  details: ReactNode;
  children?: ReactNode;
}) {
  return (
    <article className="panel relative mb-8 grid overflow-hidden md:grid-cols-[230px_1fr]">
      <div className="relative flex flex-col items-center justify-center gap-2 border-b-4 border-dashed border-line bg-sun p-6 text-center text-ink md:border-b-0 md:border-e-4">
        {icon}
        <span className="font-display text-3xl leading-tight">{big}</span>
        {small && (
          <span className="flex items-center gap-1 font-semibold">
            <MapPin size={16} aria-hidden="true" />
            {small}
          </span>
        )}
        <span aria-hidden="true" className="absolute -end-3 -top-3 hidden h-6 w-6 rounded-full border-4 border-line bg-bg md:block" />
        <span aria-hidden="true" className="absolute -bottom-3 -end-3 hidden h-6 w-6 rounded-full border-4 border-line bg-bg md:block" />
      </div>
      <div className="grid gap-6 p-6 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-4xl text-brand">{title}</h3>
          {details}
        </div>
        {children}
      </div>
    </article>
  );
}

export function EventCard({ lang, ev }: { lang: Lang; ev: PublicEvent }) {
  const t = voice[lang];
  const c = copy[lang];
  const [state, action, pending] = useActionState<State, FormData>(registerForEvent, {});
  const error = state.error ? c.errors[state.error] : "";

  let body: ReactNode;
  if (state.ok) {
    body = (
      <p role="status" className="flex items-center gap-2 self-center border-4 border-line bg-sun p-4 font-semibold text-ink">
        <CheckCircle2 size={22} aria-hidden="true" /> {t.done}
      </p>
    );
  } else if (!ev.open) {
    body = <p className="self-center border-4 border-line bg-bg p-4 font-semibold">{c.closed}</p>;
  } else if (ev.full) {
    body = <p className="self-center border-4 border-line bg-bg p-4 font-semibold">{c.fullMsg}</p>;
  } else {
    body = (
      <form action={action} className="relative flex flex-col gap-3">
        <input type="hidden" name="eventId" value={ev.id} />
        {/* honeypot: hidden from people, bots fill it */}
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />
        <label className="font-semibold">
          {t.name}
          <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={field} />
        </label>
        <label className="font-semibold">
          {t.emailLabel}
          <input name="email" type="email" required maxLength={120} autoComplete="email" dir="ltr" className={field} />
        </label>
        <label className="font-semibold">
          {t.phone}
          <input name="phone" type="tel" required maxLength={25} autoComplete="tel" dir="ltr" className={field} />
        </label>
        <p className="text-sm">{t.privacy}</p>

        {error && (
          <p role="alert" className="flex flex-wrap items-center gap-2 border-4 border-line bg-bg p-3 font-semibold">
            <AlertCircle size={20} aria-hidden="true" /> {error}
            {state.error === "failed" && (
              <a className="underline" dir="ltr" href={`mailto:${contact.email}`}>{contact.email}</a>
            )}
          </p>
        )}

        <button type="submit" disabled={pending} className="btn justify-center disabled:opacity-60">
          {t.register}
          {pending ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
        </button>
      </form>
    );
  }

  return (
    <TicketCard
      icon={<Ticket size={34} aria-hidden="true" />}
      big={ev.dateLabel || c.tba}
      small={ev.place}
      title={ev.title}
      details={
        <>
          {ev.text && <p className="mt-3 whitespace-pre-line">{ev.text}</p>}
          {ev.left !== null && ev.open && (
            <p className="mt-3 inline-block rounded-full border-4 border-line bg-sun px-3 py-1 font-semibold text-ink">
              {c.left}: <span dir="ltr">{ev.left}</span>
            </p>
          )}
        </>
      }
    >
      {body}
    </TicketCard>
  );
}

export default function EventsView({ lang, events }: { lang: Lang; events: PublicEvent[] }) {
  const t = voice[lang];
  const c = copy[lang];

  return (
    <section id="events" className="mx-auto my-16 w-[calc(100%-2rem)] max-w-5xl">
      <span className="inline-block -rotate-2 rounded-full border-4 border-line bg-sun px-4 py-1 font-display text-xl text-ink">
        {c.kicker}
      </span>
      <h2 className="mb-8 mt-3 font-display text-5xl text-brand">{t.eventsTitle}</h2>

      {events.map((ev) => (
        <EventCard key={ev.id} lang={lang} ev={ev} />
      ))}

      {events.length === 0 && (
        <TicketCard
          icon={<Rocket size={34} aria-hidden="true" />}
          big={c.soon}
          title={c.soonTitle}
          details={<p className="mt-3">{c.soonText}</p>}
        >
          <div className="flex flex-wrap content-center gap-3">
            <a className="btn" href={contact.instagram} target="_blank" rel="noreferrer">
              {c.follow} <ExternalLink size={18} aria-hidden="true" />
            </a>
            <a className="btn" href="#contact">
              {c.write} <MessageCircle size={18} aria-hidden="true" />
            </a>
          </div>
        </TicketCard>
      )}
    </section>
  );
}
