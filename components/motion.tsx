"use client";

import { useEffect } from "react";

/**
 * Motion for the E2 pages, from design/e2-reference.html. Sections marked
 * data-io get the class "in" once, at a 0.25 threshold; big numbers marked
 * data-count count up once over 900ms; the reading bar follows the scroll.
 * Page illustrations marked data-draw draw themselves once, at a 0.3 threshold.
 * Without JavaScript, or with reduced motion, everything shows its final state.
 */
export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fmt = (n: number) => n.toLocaleString("en-GB");
    const count = (el: HTMLElement) => {
      if (el.dataset.done) return;
      el.dataset.done = "1";
      const end = Number(el.dataset.count);
      if (reduce.matches || end < 2) return;
      const t0 = performance.now();
      const dur = 900;
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / dur);
        const e = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(Math.round(end * e));
        if (k < 1) requestAnimationFrame(step);
        else el.textContent = fmt(end);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          e.target.querySelectorAll<HTMLElement>("[data-count]").forEach(count);
          io.unobserve(e.target);
        }),
      { threshold: 0.25 },
    );
    document.querySelectorAll("[data-io]").forEach((el) => io.observe(el));

    const draw = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          draw.unobserve(e.target);
        }),
      { threshold: 0.3 },
    );
    document.querySelectorAll("[data-draw]").forEach((el) => draw.observe(el));

    const onScroll = () => {
      const d = document.documentElement;
      const max = d.scrollHeight - d.clientHeight;
      d.style.setProperty("--p", max > 0 ? (d.scrollTop / max).toFixed(4) : "0");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      draw.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
