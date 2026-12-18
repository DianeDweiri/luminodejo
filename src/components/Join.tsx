"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Award,
  Brain,
  Camera,
  Check,
  GraduationCap,
  Languages,
  Laptop,
  Lightbulb,
  Megaphone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  Telescope,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Lang } from "@/data/data";
import { joinCopy, roles, type IconKey, type RoleId } from "@/data/join";
import Win from "@/components/join/Win";
import JoinForm from "@/components/join/JoinForm";
import Ticker from "@/components/Ticker";
import ScrollReveal from "@/components/ScrollReveal";

const roleIcons = {
  camera: Camera,
  laptop: Laptop,
  brain: Brain,
  megaphone: Megaphone,
  lightbulb: Lightbulb,
  telescope: Telescope,
} satisfies Record<IconKey, LucideIcon>;

const whyIcons: LucideIcon[] = [Rocket, GraduationCap, Users, Award];
const aimIcons: LucideIcon[] = [Sparkles, Languages, Users];

const dots =
  "[background-image:radial-gradient(color-mix(in_srgb,var(--color-line)_25%,transparent)_1.5px,transparent_1.5px)] [background-size:14px_14px]";

function Kicker({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block -rotate-2 rounded-full border-4 border-line bg-sun px-4 py-1 font-display text-xl text-ink">
      {children}
    </span>
  );
}

export default function Join({ lang }: { lang: Lang }) {
  const c = joinCopy[lang];
  const Back = lang === "ar" ? ArrowRight : ArrowLeft;
  const [role, setRole] = useState<RoleId | "">("");

  function pick(id: RoleId) {
    setRole(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("apply")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  return (
    <div className="pb-8">
      <ScrollReveal />

      {/* ---------- hero: the marquee sign ---------- */}
      <section className="mx-auto mt-6 w-[calc(100%-2rem)] max-w-5xl">
        <Link href={`/${lang}`} className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline">
          <Back size={18} aria-hidden="true" /> {c.back}
        </Link>

        <div className="relative mt-8">
          {/* floating stickers */}
          <span aria-hidden="true" className="lum-float absolute -start-2 top-1/4 z-10 hidden h-20 w-20 -rotate-12 items-center justify-center rounded-full border-4 border-line bg-white text-ink shadow-[4px_4px_0_#2a0a33] sm:flex">
            <Camera size={34} />
          </span>
          <span aria-hidden="true" className="lum-float absolute -end-2 bottom-1/4 z-10 hidden h-20 w-20 rotate-12 items-center justify-center rounded-full border-4 border-line bg-sun text-ink shadow-[4px_4px_0_#2a0a33] sm:flex">
            <Megaphone size={34} />
          </span>
          <span aria-hidden="true" className="lum-float absolute -bottom-6 start-10 z-10 hidden h-16 w-16 rotate-6 items-center justify-center rounded-full border-4 border-line bg-white text-ink shadow-[4px_4px_0_#2a0a33] sm:flex">
            <Laptop size={28} />
          </span>

          {/* burst sticker */}
          <span aria-hidden="true" className="absolute -end-1 -top-9 z-20 rotate-12 drop-shadow-[4px_4px_0_#2a0a33] sm:-top-12">
            <span className="lum-burst flex h-28 w-28 items-center justify-center bg-sun p-3 text-center font-display text-2xl leading-none text-ink sm:h-36 sm:w-36 sm:text-3xl">
              {c.hero.burst}
            </span>
          </span>

          <div className="panel relative overflow-hidden bg-ink! px-5 py-16 text-center text-white sm:px-12 sm:py-24">
            <div
              aria-hidden="true"
              className="absolute inset-0 [background-image:radial-gradient(rgba(255,210,63,0.18)_1.5px,transparent_1.5px)] [background-size:14px_14px]"
            />
            <span aria-hidden="true" className="lum-bulbs absolute inset-x-4 top-3" />
            <span aria-hidden="true" className="lum-bulbs lum-bulbs-b absolute inset-x-4 bottom-3" />

            <div className="relative">
              <Kicker>{c.hero.kicker}</Kicker>
              <h1 className="mt-5 font-display text-6xl leading-[0.95] sm:text-8xl md:text-9xl">
                <span className="block text-[#fff6cc]">{c.hero.title1}</span>
                <span className="mt-3 inline-block -rotate-2 border-4 border-line bg-sun px-4 py-1 text-ink">
                  {c.hero.title2}
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg font-semibold text-[#fff6cc]">{c.hero.sub}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a className="btn" href="#roles">
                  {c.hero.teams} <ArrowDown size={18} aria-hidden="true" />
                </a>
                <a className="btn" href="#apply">
                  {c.hero.apply} <Rocket size={18} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Ticker lang={lang} />

      {/* ---------- why join ---------- */}
      <section id="why" className="mx-auto my-16 w-[calc(100%-2rem)] max-w-5xl">
        <Kicker>{c.why.kicker}</Kicker>
        <h2 className="mb-8 mt-3 font-display text-5xl text-brand">{c.why.title}</h2>
        <Win title="why_join.exe">
          <div className={`grid gap-4 bg-bg p-4 sm:grid-cols-2 sm:p-6 ${dots}`}>
            {c.why.items.map((item, i) => {
              const Icon = whyIcons[i];
              return (
                <div
                  key={item.t}
                  className={`rounded-2xl border-4 border-line bg-bg p-5 ${i % 2 ? "sm:rotate-1" : "sm:-rotate-1"}`}
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-line bg-sun text-ink">
                    <Icon size={26} aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-display text-3xl text-brand">{item.t}</h3>
                  <p className="mt-1">{item.d}</p>
                </div>
              );
            })}
          </div>
        </Win>
      </section>

      {/* ---------- aim ---------- */}
      <section id="aim" className="mx-auto my-16 w-[calc(100%-2rem)] max-w-5xl">
        <div className="panel relative overflow-hidden bg-sun! p-8 text-ink md:p-12">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-40 [background-image:repeating-conic-gradient(from_0deg,transparent_0_10deg,rgba(255,255,255,0.7)_10deg_20deg)]"
          />
          <div className="relative">
            <span className="inline-block -rotate-2 rounded-full border-4 border-line bg-white px-4 py-1 font-display text-xl text-ink">
              {c.aim.kicker}
            </span>
            <h2 className="mt-3 font-display text-5xl md:text-6xl">{c.aim.title}</h2>
            <p className="mt-4 max-w-3xl text-lg font-semibold">{c.aim.text}</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {c.aim.chips.map((chip, i) => {
                const Icon = aimIcons[i];
                return (
                  <li key={chip} className="flex items-center gap-2 rounded-full border-4 border-line bg-white px-4 py-2 font-semibold">
                    <Icon size={18} aria-hidden="true" /> {chip}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- teams ---------- */}
      <section id="roles" className="mx-auto my-16 w-[calc(100%-2rem)] max-w-6xl">
        <Kicker>{c.roles.kicker}</Kicker>
        <h2 className="mt-3 font-display text-5xl text-brand">{c.roles.title}</h2>
        <p className="mb-8 mt-2 max-w-2xl text-lg">{c.roles.sub}</p>

        <div className="grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
          {roles.map((r, i) => {
            const t = r[lang];
            const Icon = roleIcons[r.icon];
            return (
              <Win
                key={r.id}
                title={`${r.id}.exe`}
                tone={i % 2 ? "ink" : "sun"}
                className={`flex h-full flex-col ${i % 3 === 1 ? "lg:rotate-1" : i % 3 === 2 ? "lg:-rotate-1" : ""}`}
              >
                <div className="flex flex-1 flex-col gap-4 bg-bg p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-line bg-sun text-ink">
                      <Icon size={30} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-3xl leading-tight text-brand">{t.title}</h3>
                  </div>
                  <p>{t.blurb}</p>

                  <div>
                    <h4 className="font-display text-xl">{c.roles.does}</h4>
                    <ul className="mt-2 space-y-1.5">
                      {t.does.map((line) => (
                        <li key={line} className="flex gap-2">
                          <Star size={14} aria-hidden="true" className="mt-1.5 shrink-0 fill-sun stroke-line" />
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-xl">{c.roles.expect}</h4>
                    <ul className="mt-2 space-y-1.5">
                      {t.expect.map((line) => (
                        <li key={line} className="flex gap-2">
                          <Check size={16} strokeWidth={3} aria-hidden="true" className="mt-1 shrink-0" />
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button type="button" onClick={() => pick(r.id)} className="btn mt-auto justify-center">
                    {c.roles.join} <ArrowDown size={18} aria-hidden="true" />
                  </button>
                </div>
              </Win>
            );
          })}
        </div>
      </section>

      {/* ---------- rules ---------- */}
      <section id="rules" className="mx-auto my-16 w-[calc(100%-2rem)] max-w-5xl">
        <Kicker>{c.rules.kicker}</Kicker>
        <h2 className="mb-8 mt-3 font-display text-5xl text-brand">{c.rules.title}</h2>
        <Win title="rules.txt" tone="ink">
          <div className={`bg-bg p-5 sm:p-6 ${dots}`}>
            <div className="flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-line bg-sun text-ink">
                <ShieldCheck size={28} aria-hidden="true" />
              </span>
              <p className="text-lg font-semibold">{c.rules.lead}</p>
            </div>
            <ol className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.rules.items.map((r, i) => (
                <li key={r.t} className="flex gap-3 rounded-2xl border-4 border-line bg-bg p-4">
                  <span dir="ltr" className="flex h-11 w-11 shrink-0 items-center justify-center border-4 border-line bg-sun font-display text-2xl text-ink">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-brand">{r.t}</h3>
                    <p>{r.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Win>
      </section>

      {/* ---------- steps ---------- */}
      <section id="steps" className="mx-auto my-16 w-[calc(100%-2rem)] max-w-5xl">
        <Kicker>{c.steps.kicker}</Kicker>
        <h2 className="mb-8 mt-3 font-display text-5xl text-brand">{c.steps.title}</h2>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.steps.items.map((s, i) => (
            <li key={s.t} className={`panel flex flex-col gap-3 p-5 ${i % 2 ? "sm:rotate-1" : "sm:-rotate-1"}`}>
              <span aria-hidden="true" className="w-fit drop-shadow-[3px_3px_0_#2a0a33]">
                <span className="lum-burst flex h-16 w-16 items-center justify-center bg-sun font-display text-3xl text-ink">
                  {i + 1}
                </span>
              </span>
              <h3 className="font-display text-3xl text-brand">{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- apply ---------- */}
      <section id="apply" className="mx-auto my-16 w-[calc(100%-2rem)] max-w-5xl">
        <Kicker>{c.apply.kicker}</Kicker>
        <h2 className="mb-8 mt-3 font-display text-5xl text-brand">{c.apply.title}</h2>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.5fr]">
          <aside className="panel relative overflow-hidden bg-sun! p-6 text-ink">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-40 [background-image:repeating-conic-gradient(from_0deg,transparent_0_10deg,rgba(255,255,255,0.7)_10deg_20deg)]"
            />
            <div className="relative flex flex-col gap-4">
              <span className="flex h-20 w-20 -rotate-6 items-center justify-center rounded-full border-4 border-line bg-white">
                <Megaphone size={40} aria-hidden="true" />
              </span>
              <h3 className="font-display text-4xl">{c.apply.sideTitle}</h3>
              <ul className="space-y-2 font-semibold">
                {c.apply.tips.map((tip) => (
                  <li key={tip} className="flex gap-2">
                    <Check size={18} strokeWidth={3} aria-hidden="true" className="mt-1 shrink-0" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <Win title="application.exe">
            <JoinForm lang={lang} role={role} onRole={setRole} />
          </Win>
        </div>
      </section>
    </div>
  );
}
