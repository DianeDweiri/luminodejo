"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { AlertCircle, Loader2, Send } from "lucide-react";
import type { Lang } from "@/data/data";
import { joinCopy, roles, type RoleId } from "@/data/join";
import { apply } from "@/app/actions/apply";

type State = {
  ok?: boolean;
  error?: "invalid" | "email" | "phone" | "role" | "agree" | "limit" | "failed";
};

const field = "mt-1 w-full border-3 border-line bg-bg p-2";

export default function JoinForm({
  lang,
  role,
  onRole,
}: {
  lang: Lang;
  role: RoleId | "";
  onRole: (r: RoleId | "") => void;
}) {
  const t = joinCopy[lang];
  const c = t.form;
  const [state, action, pending] = useActionState<State, FormData>(apply, {});
  const [v, setV] = useState({ name: "", email: "", phone: "", why: "", agree: false });

  const on =
    (k: "name" | "email" | "phone" | "why") =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setV((s) => ({ ...s, [k]: e.target.value }));

  if (state.ok) {
    return (
      <div role="status" className="flex flex-col items-center gap-4 bg-bg p-8 text-center">
        <span aria-hidden="true" className="drop-shadow-[4px_4px_0_#2a0a33]">
          <span className="lum-burst flex h-40 w-40 items-center justify-center bg-sun font-display text-3xl leading-none text-ink">
            {c.burst}
          </span>
        </span>
        <h3 className="font-display text-4xl text-brand">{c.okTitle}</h3>
        <p className="max-w-md">{c.ok}</p>
        <Link className="btn" href={`/${lang}`}>{t.back}</Link>
      </div>
    );
  }

  const error = state.error ? c.errors[state.error] : "";

  return (
    <form action={action} className="relative flex flex-col gap-4 bg-bg p-5 sm:p-6">
      {/* honeypot: hidden from people, bots fill it */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <label className="font-semibold">
        {c.team}
        <select
          name="role"
          required
          value={role}
          onChange={(e) => onRole(e.target.value as RoleId | "")}
          className={field}
        >
          <option value="" disabled>{c.choose}</option>
          {roles.map((r) => (
            <option key={r.id} value={r.id}>{r[lang].title}</option>
          ))}
        </select>
      </label>

      <label className="font-semibold">
        {c.name}
        <input
          name="name"
          required
          minLength={2}
          maxLength={80}
          autoComplete="name"
          value={v.name}
          onChange={on("name")}
          className={field}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="font-semibold">
          {c.email}
          <input
            name="email"
            type="email"
            required
            maxLength={120}
            autoComplete="email"
            dir="ltr"
            value={v.email}
            onChange={on("email")}
            className={field}
          />
        </label>
        <label className="font-semibold">
          {c.phone}
          <input
            name="phone"
            type="tel"
            required
            maxLength={25}
            autoComplete="tel"
            dir="ltr"
            value={v.phone}
            onChange={on("phone")}
            className={field}
          />
        </label>
      </div>

      <label className="font-semibold">
        {c.why}
        <textarea
          name="why"
          required
          minLength={20}
          maxLength={1500}
          rows={6}
          value={v.why}
          onChange={on("why")}
          className={field}
        />
        <span className="mt-1 flex justify-between gap-3 text-sm font-normal opacity-80">
          <span>{c.whyHint}</span>
          <span dir="ltr">{v.why.length}/1500</span>
        </span>
      </label>

      <label className="flex items-start gap-3 font-semibold">
        <input
          type="checkbox"
          name="agree"
          required
          checked={v.agree}
          onChange={(e) => setV((s) => ({ ...s, agree: e.target.checked }))}
          className="mt-1 h-5 w-5 shrink-0 accent-[#ffd23f]"
        />
        {c.agree}
      </label>

      {error && (
        <p role="alert" className="flex flex-wrap items-center gap-2 border-4 border-line bg-bg p-3 font-semibold">
          <AlertCircle size={22} aria-hidden="true" /> {error}
          {state.error === "failed" && (
            <a className="underline" dir="ltr" href="mailto:luminodejo@gmail.com">luminodejo@gmail.com</a>
          )}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn justify-center disabled:opacity-60">
        {pending ? c.sending : c.send}
        {pending ? <Loader2 size={18} className="animate-spin" aria-hidden="true" /> : <Send size={18} aria-hidden="true" />}
      </button>
    </form>
  );
}
