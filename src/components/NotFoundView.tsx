"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Star, UserPlus } from "lucide-react";
import { notFoundFonts } from "@/lib/notFoundFonts";

const copy = {
  en: {
    kicker: "ISSUE #404",
    caption: "THE MISSING PAGE",
    sfx: "WHOOSH!",
    bubble: "This page drifted out of orbit. Even our simulations can't find it.",
    sub: "Let's get you back to the stars.",
    home: "Back to Luminode",
    join: "Join the crew",
  },
  ar: {
    kicker: "العدد 404",
    caption: "الصفحة المفقودة",
    sfx: "ووش!",
    bubble: "هذه الصفحة خرجت عن مدارها. حتى محاكياتنا لم تجدها.",
    sub: "لنُعدك إلى النجوم.",
    home: "العودة إلى لومينود",
    join: "انضم إلى الفريق",
  },
};

// [left %, top %, size, delay in seconds]
const stars: [number, number, number, number][] = [
  [8, 12, 14, 0],
  [22, 72, 10, 1.2],
  [35, 22, 8, 0.6],
  [62, 9, 12, 1.8],
  [80, 30, 16, 0.3],
  [91, 64, 10, 2.1],
  [14, 46, 9, 2.6],
  [50, 88, 12, 0.9],
  [70, 80, 8, 1.5],
  [94, 12, 9, 2.4],
];

const btn =
  "inline-flex items-center justify-center gap-2 rounded-full border-4 border-[#2a0a33] px-5 py-2.5 text-lg font-bold shadow-[4px_4px_0_#6b2fa3] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white";

function Eclipse() {
  const mask = "radial-gradient(circle, transparent 36%, black 40%, transparent 68%)";
  return (
    <span aria-hidden="true" className="relative mx-[0.06em] inline-block h-[0.72em] w-[0.72em]">
      <span
        className="lum404-corona absolute rounded-full"
        style={{
          inset: "-38%",
          background:
            "repeating-conic-gradient(from 0deg, rgba(255,210,63,0.75) 0 5deg, transparent 5deg 14deg)",
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background: "#ffd23f",
          border: "0.04em solid #fff6cc",
          boxShadow: "0 0 0.35em rgba(255,210,63,0.8)",
        }}
      />
      <span
        className="lum404-moon absolute inset-0 rounded-full"
        style={{ background: "#3a0f4a", border: "0.035em solid #9b3c9b" }}
      />
    </span>
  );
}

export default function NotFoundView() {
  const path = usePathname() ?? "/";
  const ar = path.split("/")[1] === "ar";
  const c = copy[ar ? "ar" : "en"];
  const Back = ar ? ArrowRight : ArrowLeft;
  const home = ar ? "/ar" : "/en";

  return (
    <section
      dir={ar ? "rtl" : "ltr"}
      className={`mx-auto my-10 w-[calc(100%-2rem)] max-w-4xl ${ar ? "" : notFoundFonts.body}`}
    >
      <div
        className="relative isolate overflow-hidden rounded-3xl border-4 border-[#2a0a33] px-5 py-14 text-center shadow-[8px_8px_0_#ffd23f] sm:px-10 sm:py-20"
        style={{
          background: "radial-gradient(circle at 50% 0%, #6b2fa3 0%, #2a0a33 68%)",
          color: "#fff6cc",
        }}
      >
        {/* halftone dots */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-30"
          style={{
            backgroundImage: "radial-gradient(rgba(255,210,63,0.5) 1.5px, transparent 1.5px)",
            backgroundSize: "16px 16px",
            maskImage: "linear-gradient(to bottom, black, transparent 80%)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent 80%)",
          }}
        />

        {/* twinkling stars */}
        {stars.map(([x, y, size, delay], i) => (
          <Star
            key={i}
            aria-hidden="true"
            size={size}
            className="lum404-star absolute fill-[#ffd23f] stroke-none opacity-80"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }}
          />
        ))}

        {/* shooting star */}
        <span
          aria-hidden="true"
          className="lum404-comet absolute rounded-full opacity-0"
          style={{
            top: "14%",
            left: "-18%",
            width: 170,
            height: 3,
            rotate: "20deg",
            background: "linear-gradient(90deg, transparent, #fff6cc)",
          }}
        />

        {/* WHOOSH sticker */}
        <span aria-hidden="true" className="absolute end-3 top-3 rotate-12 sm:end-8 sm:top-8">
          <span
            className={`lum-burst flex h-24 w-24 items-center justify-center bg-[#ffd23f] p-2 text-center text-xl leading-none text-[#2a0a33] sm:h-32 sm:w-32 sm:text-2xl ${notFoundFonts.title}`}
          >
            {c.sfx}
          </span>
        </span>

        <div className="relative">
          <span className="inline-block -rotate-2 rounded-full border-4 border-[#2a0a33] bg-[#ffd23f] px-4 py-1 text-xl font-bold text-[#2a0a33]">
            {c.kicker}
          </span>

          <h1
            dir="ltr"
            className={`mt-6 text-[6.5rem] leading-none sm:text-[11rem] ${notFoundFonts.title}`}
            style={{ color: "#ffd23f", textShadow: "6px 6px 0 #6b2fa3" }}
          >
            <span className="sr-only">404</span>
            <span aria-hidden="true" className="flex items-center justify-center">
              <span>4</span>
              <Eclipse />
              <span>4</span>
            </span>
          </h1>

          <p
            className="mt-6 inline-block -rotate-1 border-4 border-[#2a0a33] bg-[#ffd23f] px-4 py-1 text-2xl font-bold text-[#2a0a33] shadow-[4px_4px_0_#6b2fa3] sm:text-3xl"
          >
            {c.caption}
          </p>

          <div className="relative mx-auto mt-10 max-w-md rounded-3xl border-4 border-[#2a0a33] bg-white px-5 py-4 text-lg font-semibold text-[#2a0a33] shadow-[5px_5px_0_#6b2fa3]">
            <span
              aria-hidden="true"
              className="absolute -top-[14px] left-1/2 h-6 w-6 -translate-x-1/2 rotate-45 border-l-4 border-t-4 border-[#2a0a33] bg-white"
            />
            {c.bubble}
          </div>

          <p className="mt-5 text-lg font-semibold">{c.sub}</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href={home} className={`${btn} bg-[#ffd23f] text-[#2a0a33]`}>
              <Back size={20} aria-hidden="true" /> {c.home}
            </Link>
            <Link href={`${home}/join`} className={`${btn} bg-white text-[#2a0a33]`}>
              {c.join} <UserPlus size={20} aria-hidden="true" />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
