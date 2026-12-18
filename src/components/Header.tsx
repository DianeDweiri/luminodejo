"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Languages, Moon, Sun } from "lucide-react";
import { data, type Lang } from "@/data/data";

export default function Header({ lang }: { lang: Lang }) {
  const { resolvedTheme, setTheme } = useTheme();
  const t = data[lang];
  const other = lang === "en" ? "ar" : "en";

  return (
    <header className="flex items-center justify-between gap-3 p-4">
      <Image src="/brand/logo-dark.png" alt="Luminode" width={580} height={140} className="h-7 w-auto dark:hidden" />
      <Image src="/brand/logo-white.png" alt="Luminode" width={1080} height={200} className="hidden h-7 w-auto dark:block" />
      <div className="flex gap-3">
        <Link href={`/${other}`} className="btn" lang={other}>
          <Languages size={18} aria-hidden />
          {t.switchTo}
        </Link>
        <button type="button" className="btn" aria-label={t.theme} onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
          <Moon size={18} className="dark:hidden" aria-hidden />
          <Sun size={18} className="hidden dark:block" aria-hidden />
        </button>
      </div>
    </header>
  );
}
