"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Pop = { id: number; x: number; y: number; r: number };

// never pop over things people click or type in
const SKIP = "a,button,input,textarea,select,label,nav,[role=button]";

export default function BoomPop() {
  const [pop, setPop] = useState<Pop | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let n = 0;
    let idle: ReturnType<typeof setTimeout> | undefined;
    let hide: ReturnType<typeof setTimeout> | undefined;
    let last = { x: -999, y: -999, t: 0 };
    let start = { x: 0, y: 0 };

    const blocked = (t: EventTarget | null) => t instanceof Element && !!t.closest(SKIP);

    const show = (x: number, y: number, touch: boolean) => {
      const now = Date.now();
      if (now - last.t < (touch ? 300 : 1500)) return;
      if (!touch && Math.hypot(x - last.x, y - last.y) < 120) return;
      last = { x, y, t: now };
      clearTimeout(hide);
      setPop({ id: ++n, x, y, r: Math.random() * 24 - 12 });
      hide = setTimeout(() => setPop(null), 1100);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(idle);
      setPop(null);
      if (blocked(e.target)) return;
      const { clientX: x, clientY: y } = e;
      idle = setTimeout(() => show(x, y, false), 450); // mouse stopped for 450ms
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") start = { x: e.clientX, y: e.clientY };
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== "touch" || blocked(e.target)) return;
      // a tap, not a scroll or swipe
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < 10) show(e.clientX, e.clientY, true);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    return () => {
      clearTimeout(idle);
      clearTimeout(hide);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <AnimatePresence>
      {pop && (
        // eslint-disable-next-line @next/next/no-img-element
        <motion.img
          key={pop.id}
          src="/fx/boom.png"
          alt=""
          aria-hidden="true"
          draggable={false}
          initial={{ scale: 0, rotate: pop.r - 25, opacity: 0 }}
          animate={{ scale: 1, rotate: pop.r, opacity: 1 }}
          exit={{ scale: 0.6, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 18 }}
          style={{ left: pop.x, top: pop.y, x: "-50%", y: "-50%" }}
          className="pointer-events-none fixed z-[70] w-28 select-none sm:w-36"
        />
      )}
    </AnimatePresence>
  );
}
