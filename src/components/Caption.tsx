import type { Lang } from "@/data/data";

export default function Caption({ lang, en, ar }: { lang: Lang; en: string; ar: string }) {
  return (
    <div className="mx-auto mt-14 w-[calc(100%-2rem)] max-w-5xl">
      <p className="inline-block -rotate-1 border-4 border-line bg-sun px-4 py-2 font-display text-2xl text-ink shadow-[4px_4px_0_currentColor]">
        {lang === "ar" ? ar : en}
      </p>
    </div>
  );
}
