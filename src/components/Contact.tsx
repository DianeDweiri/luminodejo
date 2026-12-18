"use client";

import { useActionState, useEffect, useRef } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { extra, type Lang } from "@/data/data";
import { sendMessage } from "@/app/actions/contact";

type State = { ok?: boolean; error?: "invalid" | "email" | "limit" | "failed" };

const input = "w-full border-3 border-line bg-bg p-2";

const text = {
  en: {
    name: "Your name",
    email: "Your email",
    emailHint: "So we can reply",
    message: "Your message",
    placeholder: "Tell us your idea, ask a question, or just say hi...",
    send: "Send message",
    sending: "Sending...",
    ok: "POW! Message sent. We will get back to you soon.",
    invalid: "Please add your name and a slightly longer message.",
    emailBad: "That email address doesn't look right.",
    limit: "Too many messages from your connection. Please try again later.",
    failed: "We couldn't send that right now. Please email us at",
  },
  ar: {
    name: "اسمك",
    email: "بريدك الإلكتروني",
    emailHint: "لنتمكن من الرد عليك",
    message: "رسالتك",
    placeholder: "أخبرنا بفكرتك، اسأل سؤالاً، أو قل مرحباً...",
    send: "إرسال الرسالة",
    sending: "جارٍ الإرسال...",
    ok: "باو! وصلت رسالتك. سنرد عليك قريباً.",
    invalid: "أضف اسمك ورسالة أطول قليلاً.",
    emailBad: "عنوان البريد الإلكتروني غير صحيح.",
    limit: "رسائل كثيرة من اتصالك. حاول لاحقاً.",
    failed: "تعذر الإرسال الآن. راسلنا على",
  },
};

export default function Contact({ lang }: { lang: Lang }) {
  const e = extra[lang];
  const t = text[lang];
  const [state, action, pending] = useActionState<State, FormData>(sendMessage, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  const errorText =
    state.error === "invalid" ? t.invalid
    : state.error === "email" ? t.emailBad
    : state.error === "limit" ? t.limit
    : state.error === "failed" ? t.failed
    : "";

  return (
    <section id="contact" className="panel mx-auto my-12 flex w-[calc(100%-2rem)] max-w-3xl flex-col gap-4 p-6">
      <h2 className="font-display text-center text-6xl text-brand">{e.endTitle}</h2>
      <p className="text-center">{e.end}</p>

      <form ref={formRef} action={action} className="relative flex flex-col gap-3">
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute left-[-9999px] h-0 w-0 opacity-0"
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <label>
            {t.name}
            <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={input} />
          </label>
          <label>
            {t.email}
            <input name="email" type="email" required maxLength={120} autoComplete="email" dir="ltr" placeholder={t.emailHint} className={input} />
          </label>
        </div>

        <label>
          {t.message}
          <textarea name="message" required minLength={5} maxLength={3000} rows={5} placeholder={t.placeholder} className={input} />
        </label>

        {state.ok && (
          <p role="status" className="flex items-center gap-2 border-4 border-line bg-sun p-3 font-bold text-ink">
            <CheckCircle2 size={22} aria-hidden="true" /> {t.ok}
          </p>
        )}
        {errorText && (
          <p role="alert" className="flex flex-wrap items-center gap-2 border-4 border-line bg-bg p-3 font-semibold">
            <AlertCircle size={22} aria-hidden="true" /> {errorText}
            {state.error === "failed" && (
              <a className="underline" dir="ltr" href={`mailto:${e.email}`}>{e.email}</a>
            )}
          </p>
        )}

        <button type="submit" disabled={pending} className="btn justify-center disabled:opacity-60">
          {pending ? t.sending : t.send}
          {pending ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
        </button>
      </form>
    </section>
  );
}
