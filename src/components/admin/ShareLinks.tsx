"use client";
import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { btnGhost } from "@/components/admin/ui";
import { SITE } from "@/lib/site";

export default function ShareLinks({ id, published }: { id: number; published: boolean }) {
  const [done, setDone] = useState<"en" | "ar" | null>(null);

  async function copy(l: "en" | "ar") {
    try {
      await navigator.clipboard.writeText(`${SITE}/${l}/events/${id}`);
      setDone(l);
      setTimeout(() => setDone(null), 2000);
    } catch {
      window.prompt("Copy this link:", `${SITE}/${l}/events/${id}`);
    }
  }

  return (
    <div className="border-b-2 border-line bg-panel/60 p-4">
      <div className="mb-2 text-sm font-bold">Share this event</div>
      <div className="flex flex-wrap items-center gap-3">
        {(["en", "ar"] as const).map((l) => (
          <button key={l} type="button" onClick={() => copy(l)} className={btnGhost}>
            {done === l ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {done === l ? "Copied!" : l === "en" ? "Copy English link" : "Copy Arabic link"}
          </button>
        ))}
        <a href={`/en/events/${id}`} target="_blank" rel="noreferrer" className={btnGhost}>
          <ExternalLink size={16} aria-hidden="true" /> Open
        </a>
      </div>
      <p className="mt-2 break-all text-xs text-ink/60" dir="ltr">{SITE}/en/events/{id}</p>
      {!published && (
        <p className="mt-2 text-xs font-bold text-red-700">
          This event is hidden, so the link shows a 404 until you tick Published.
        </p>
      )}
    </div>
  );
}
