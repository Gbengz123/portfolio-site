"use client";

import { useEffect, useState } from "react";

const ZONES = 5;
const STEP = 0.01;

/**
 * Passive reader of the journey section. Returns a continuous 0..5 position.
 * It never writes engine state: the Scroll Craft runtime stays the only
 * scroll controller on the page.
 */
export function useRailProgress() {
  const [t, setT] = useState(0);

  useEffect(() => {
    const journey = document.getElementById("journey");
    if (!journey) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const read = () => {
      raf = 0;
      const r = journey.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const travel = Math.max(r.height - vh, 1);
      const p = Math.min(Math.max(-r.top / travel, 0), 1);
      const next = p * ZONES;
      const snapped = reduce.matches ? Math.round(next) : next;
      setT((prev) => (Math.abs(prev - snapped) >= STEP ? snapped : prev));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduce.addEventListener?.("change", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduce.removeEventListener?.("change", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return { t, stage: Math.min(ZONES, Math.max(1, Math.ceil(t || 1))) };
}