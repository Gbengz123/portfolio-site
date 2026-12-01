"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

/**
 * The peak. Two lanes are drawn first, held apart. Then a signal arcs between
 * them and lands: request one way, response the other. It plays once, when the
 * spread is in view, and never hijacks scroll.
 */
export function ClientServer() {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const arcs = el.querySelectorAll<SVGPathElement>("[data-arc]");
    const dots = el.querySelectorAll<SVGCircleElement>("[data-dot]");
    const lanes = el.querySelectorAll<SVGPathElement>("[data-lane]");

    const done = () => {
      lanes.forEach((l) => {
        l.style.strokeDashoffset = "0";
      });
      arcs.forEach((a) => {
        a.style.strokeDashoffset = "0";
      });
      dots.forEach((d) => {
        d.style.opacity = "1";
      });
    };

    if (reduce.matches) {
      done();
      return;
    }

    lanes.forEach((l) => {
      const len = l.getTotalLength();
      l.style.strokeDasharray = String(len);
      l.style.strokeDashoffset = String(len);
    });
    arcs.forEach((a) => {
      const len = a.getTotalLength();
      a.style.strokeDasharray = String(len);
      a.style.strokeDashoffset = String(len);
      a.style.opacity = "1";
    });
    dots.forEach((d) => {
      d.style.opacity = "0";
    });

    const tl = gsap.timeline({ paused: true });
    tl.to(lanes, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", stagger: 0.12 });
    tl.to(arcs, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", stagger: 0.18 }, "-=0.35");
    tl.to(dots, { opacity: 1, duration: 0.25, stagger: 0.2 }, "-=0.7");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            tl.play();
            io.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      tl.kill();
    };
  }, []);

  return (
    <div className="signal" ref={root}>
      <div className="signal__head mono">
        <span>Client</span>
        <span>Server</span>
      </div>
      <svg className="signal__svg" viewBox="0 0 320 180" fill="none" aria-hidden="true">
        <path data-lane d="M20 12 V168" className="signal__lane" />
        <path data-lane d="M300 12 V168" className="signal__lane" />
        <path
          data-arc
          d="M20 62 C 90 20 230 20 300 62"
          className="signal__arc"
        />
        <path
          data-arc
          d="M20 118 C 90 160 230 160 300 118"
          className="signal__arc signal__arc--return"
        />
        <circle data-dot cx="300" cy="62" r="3" className="signal__dot" />
        <circle data-dot cx="20" cy="118" r="3" className="signal__dot" />
      </svg>
      <p className="signal__note mono">
        request <span>→</span> response <span>→</span> one system
      </p>
    </div>
  );
}