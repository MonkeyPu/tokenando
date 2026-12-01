"use client";

import { useEffect } from "react";

/**
 * Feeds every `.btn` the pointer's position *inside that button* as two unitless
 * custom properties, `--mx` and `--my` (0 = left/top, 1 = right/bottom).
 *
 * The CSS does the rest: the highlight, the tilt and the sheen read those two
 * numbers, so the button lights up where the cursor is instead of a fixed spot.
 *
 * One delegated listener for the whole app, one rAF per frame, and the values
 * are removed as soon as the pointer leaves the button — so nothing is stored
 * and nothing runs when the mouse isn't moving over a button.
 */
export default function PointerGlow() {
  useEffect(() => {
    // Reduced motion: the CSS keeps the colour change and drops the movement,
    // so there is nothing to track.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let el: HTMLElement | null = null;
    let mx = 0.5;
    let my = 0.5;

    const flush = () => {
      frame = 0;
      if (!el) return;
      el.style.setProperty("--mx", mx.toFixed(4));
      el.style.setProperty("--my", my.toFixed(4));
    };

    const clear = () => {
      if (el) {
        el.style.removeProperty("--mx");
        el.style.removeProperty("--my");
        el = null;
      }
    };

    const onMove = (event: PointerEvent) => {
      // `.btn` for real buttons; anything marked `data-glow` (the course cards)
      // opts into the same treatment.
      const target = (event.target as Element | null)?.closest?.(".btn, [data-glow]") as HTMLElement | null;

      if (target !== el) {
        clear();
        el = target;
      }
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      mx = (event.clientX - rect.left) / rect.width;
      my = (event.clientY - rect.top) / rect.height;
      if (!frame) frame = requestAnimationFrame(flush);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    // Leaving the window (or tabbing away) must not leave the last button lit.
    window.addEventListener("blur", clear);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("blur", clear);
      if (frame) cancelAnimationFrame(frame);
      clear();
    };
  }, []);

  return null;
}
