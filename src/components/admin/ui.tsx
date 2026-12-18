import type { ReactNode } from "react";

export const card =
  "rounded-2xl border-[3px] border-line bg-white shadow-[4px_4px_0_0_var(--color-line)]";
export const input =
  "w-full rounded-xl border-2 border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:ring-4 focus:ring-sun/70";
const btn =
  "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-line px-4 py-2 text-sm font-bold shadow-[3px_3px_0_0_var(--color-line)] transition hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:opacity-50";
export const btnPrimary = `${btn} bg-brand text-white`;
export const btnGhost = `${btn} bg-white text-ink`;
export const btnDanger = `${btn} bg-red-600 text-white`;
export const btnSun = `${btn} bg-sun text-ink`;

export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="mb-6 font-display text-4xl tracking-wide text-brand">{children}</h1>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-bold text-ink">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-ink/60">{hint}</span>}
    </label>
  );
}

export function Notice({ tone = "ok", children }: { tone?: string; children: ReactNode }) {
  const tones: Record<string, string> = {
    ok: "bg-green-100 text-green-900",
    good: "bg-green-100 text-green-900",
    bad: "bg-red-100 text-red-900",
    info: "bg-panel text-ink",
  };
  return (
    <div className={`mb-5 rounded-xl border-2 border-line px-4 py-3 text-sm font-semibold ${tones[tone] ?? tones.info}`}>
      {children}
    </div>
  );
}

export function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`rounded-full border-2 border-line px-2.5 py-0.5 text-xs font-bold ${className}`}>
      {children}
    </span>
  );
}

export function StatCard({ label, value, href, tint = "bg-sun" }: { label: string; value: ReactNode; href?: string; tint?: string }) {
  const body = (
    <div className={`${card} ${tint} p-5 transition hover:-translate-y-1`}>
      <div className="font-display text-5xl text-ink">{value}</div>
      <div className="mt-1 text-sm font-bold text-ink/80">{label}</div>
    </div>
  );
  return href ? <a href={href}>{body}</a> : body;
}
