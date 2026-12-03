"use client";

import { useEffect } from "react";

/**
 * Scroll reveals for the landing page, with no animation library.
 *
 * Every element marked `data-reveal` fades up once, the first time it enters the
 * viewport (threshold 12% — the reveal rule: once, never on every direction
 * change). The movement itself lives in CSS so it runs on the compositor:
 * only opacity and transform, 700 ms, ease-out.
 *
 * `prefers-reduced-motion` is honoured by rendering the final state immediately
 * rather than tweening, and by bailing out before any observer is created.
 */
export default function Reveal() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!items.length) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target); // one shot: no re-playing on scroll-up
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
