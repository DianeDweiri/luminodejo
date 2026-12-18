"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, List } from "lucide-react";
import type { Lang } from "@/data/data";

type Page = { id: string; label: string };

const COVER_IDS = ["top", "hero", "cover", "home"];

const names: Record<string, { en: string; ar: string }> = {
  cover: { en: "Cover", ar: "الغلاف" },
  origin: { en: "Origin", ar: "البداية" },
  simulations: { en: "Chapters", ar: "الفصول" },
  events: { en: "Events", ar: "الفعاليات" },
  links: { en: "Links", ar: "الروابط" },
  contact: { en: "Contact", ar: "تواصل" },
};

const ui = {
  en: { page: "Page", pages: "All pages", prev: "Previous page", next: "Next page" },
  ar: { page: "صفحة", pages: "كل الصفحات", prev: "الصفحة السابقة", next: "الصفحة التالية" },
};

const pad = (n: number) => String(n).padStart(2, "0");
const nice = (id: string) => id.charAt(0).toUpperCase() + id.slice(1).replace(/[-_]/g, " ");

const arrowBtn =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-4 border-line bg-white text-ink transition hover:bg-ink hover:text-sun disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-ink";

export default function PageNav({ lang }: { lang: Lang }) {
  const rtl = lang === "ar";
  const t = ui[lang];
  const [pages, setPages] = useState<Page[]>([]);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // pages = the cover + every <section id="...">
  useEffect(() => {
    const ids = Array.from(document.querySelectorAll<HTMLElement>("section[id]"))
      .map((el) => el.id)
      .filter((id) => !COVER_IDS.includes(id));
    setPages([
      { id: "cover", label: names.cover[lang] },
      ...ids.map((id) => ({ id, label: names[id]?.[lang] ?? nice(id) })),
    ]);
  }, [lang]);

  // which page are we on + progress bar
  useEffect(() => {
    if (!pages.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let idx = 0;
      pages.forEach((p, i) => {
        if (i === 0) return;
        const el = document.getElementById(p.id);
        if (el && el.getBoundingClientRect().top <= line) idx = i;
      });
      setCurrent(idx);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pages]);

  const go = useCallback(
    (i: number) => {
      const target = Math.max(0, Math.min(pages.length - 1, i));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
      if (target === 0) window.scrollTo({ top: 0, behavior });
      else document.getElementById(pages[target].id)?.scrollIntoView({ behavior, block: "start" });
      setOpen(false);
    },
    [pages]
  );

  // arrow keys turn pages (not while typing)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (e.key === "ArrowRight") go(current + (rtl ? -1 : 1));
      if (e.key === "ArrowLeft") go(current + (rtl ? 1 : -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, go, rtl]);

  // close the list on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!pages.length) return null;

  const PrevIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;

  return (
    <>
      {/* progress bar */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-2">
        <div
          ref={barRef}
          className={`h-full w-full border-b-2 border-line bg-brand ${rtl ? "origin-right" : "origin-left"}`}
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {/* page panel */}
      <nav
        aria-label={t.pages}
        className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-3 print:hidden"
      >
        <div ref={boxRef} className="pointer-events-auto relative">
          {open && (
            <ul
              id="page-list"
              className="panel absolute bottom-full left-1/2 mb-3 flex max-h-[60vh] w-72 max-w-[85vw] -translate-x-1/2 flex-col gap-2 overflow-y-auto p-2"
            >
              {pages.map((p, i) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-current={i === current ? "page" : undefined}
                    className={`flex w-full items-center gap-3 rounded-xl border-4 border-line px-3 py-2 text-start font-semibold transition hover:bg-sun hover:text-ink ${
                      i === current ? "bg-sun text-ink" : "bg-bg"
                    }`}
                  >
                    <span className="font-display text-xl" dir="ltr">{pad(i + 1)}</span>
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="panel flex items-center gap-1 bg-sun p-1.5 text-ink">
            <button type="button" className={arrowBtn} aria-label={t.prev} disabled={current === 0} onClick={() => go(current - 1)}>
              <PrevIcon aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-expanded={open}
              aria-controls="page-list"
              onClick={() => setOpen((o) => !o)}
              className="flex min-w-0 items-center gap-2 px-3 font-display text-xl sm:text-2xl"
            >
              <List size={18} aria-hidden="true" />
              <span className="hidden sm:inline">{t.page}</span>
              <span dir="ltr">{pad(current + 1)}/{pad(pages.length)}</span>
              <span className="hidden max-w-[9rem] truncate text-lg md:inline">{pages[current]?.label}</span>
            </button>

            <button
              type="button"
              className={arrowBtn}
              aria-label={t.next}
              disabled={current >= pages.length - 1}
              onClick={() => go(current + 1)}
            >
              <NextIcon aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
