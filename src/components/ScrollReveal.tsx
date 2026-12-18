"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>(".panel, section h2")).filter(
      (el) => !el.closest("header, nav")
    );

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("lum-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    for (const el of els) {
      const pending = el.classList.contains("lum-reveal") && !el.classList.contains("lum-in");
      const done = el.classList.contains("lum-in");
      if (done) continue;
      if (!pending && el.getBoundingClientRect().top < window.innerHeight) continue; // already on screen

      const i = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      el.style.setProperty("--d", `${Math.min(i, 5) * 90}ms`);
      el.classList.add("lum-reveal");
      io.observe(el);
    }

    return () => io.disconnect();
  }, []);

  return null;
}
