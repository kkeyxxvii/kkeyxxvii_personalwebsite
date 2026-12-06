"use client";

import { createElement, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/* Pixel Wave.
   The text renders in Geist Sans, immediately, with no entrance
   animation. Characters near the pointer switch to Geist Pixel, cycle
   through a few of its shapes (the ELSH axis: square, circle, grid,
   triangle, line), then settle back to Sans — staggered by distance
   from the pointer so it travels like a wave.

   Readability: each character keeps its Sans width, so nothing reflows;
   only the hovered neighbourhood ever changes; screen readers get the
   plain sentence. Reduced motion and touch: the text simply stays. */

const SHAPES = [1, 20, 40, 60, 80];
const REACH = 70;          // px around the pointer
const STEP = 65;           // ms per glyph change
const STEPS = 3;           // shapes shown before settling
const COOLDOWN = 260;      // ms before a settled character can fire again

type Line = string;

export default function PixelWave({
  lines, as = "span", className = "", style, id,
}: { lines: Line[]; as?: "h1" | "h2" | "p" | "span"; className?: string; style?: CSSProperties; id?: string }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const chars = Array.from(el.querySelectorAll<HTMLElement>(".pw-c"));
    let centers: { x: number; y: number }[] = [];
    const busy = new Map<HTMLElement, number>();   // char → time it becomes free
    const timers = new Set<number>();

    /* Fix each character to its Sans width so pixel glyphs never reflow */
    const measure = () => {
      chars.forEach((c) => { c.style.width = ""; });
      chars.forEach((c) => { c.style.width = `${c.getBoundingClientRect().width}px`; });
      centers = chars.map((c) => {
        const r = c.getBoundingClientRect();
        return { x: r.left + r.width / 2 + window.scrollX, y: r.top + r.height / 2 + window.scrollY };
      });
    };

    const later = (fn: () => void, ms: number) => {
      const t = window.setTimeout(() => { timers.delete(t); fn(); }, ms);
      timers.add(t);
    };

    const fire = (c: HTMLElement, delay: number, i: number) => {
      const now = performance.now();
      if ((busy.get(c) ?? 0) > now) return;
      busy.set(c, now + delay + STEP * (STEPS + 1) + COOLDOWN);
      for (let s = 0; s < STEPS; s++) {
        later(() => {
          c.dataset.px = String((s + i) % 2);
          c.style.setProperty("--elsh", String(SHAPES[(Math.random() * SHAPES.length) | 0]));
        }, delay + s * STEP);
      }
      later(() => { delete c.dataset.px; c.style.removeProperty("--elsh"); }, delay + STEPS * STEP);
    };

    const onMove = (e: PointerEvent) => {
      const mx = e.clientX + window.scrollX, my = e.clientY + window.scrollY;
      for (let i = 0; i < chars.length; i++) {
        const d = Math.hypot(centers[i].x - mx, (centers[i].y - my) * 1.4);
        if (d < REACH) fire(chars[i], d * 1.1, i);
      }
    };

    let ready = false;
    const start = () => { if (ready) return; ready = true; measure(); el.addEventListener("pointermove", onMove); };
    void document.fonts.ready.then(start);
    const ro = new ResizeObserver(() => { if (ready) measure(); });
    ro.observe(el);

    return () => {
      ro.disconnect();
      el.removeEventListener("pointermove", onMove);
      timers.forEach((t) => window.clearTimeout(t));
      chars.forEach((c) => { c.style.width = ""; delete c.dataset.px; });
    };
  }, [lines]);

  const text = lines.join(" ");
  let n = 0;
  const visual: ReactNode = lines.map((line, li) => (
    <span key={li} className="pw-line">
      {line.split(" ").map((word, wi, words) => (
        <span key={wi} className="pw-w">
          {Array.from(word).map((ch) => <span key={n++} className="pw-c">{ch}</span>)}
          {wi < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  ));

  return createElement(
    as,
    { ref: root, id, className: `pw ${className}`, style },
    <span className="sr-only">{text}</span>,
    <span aria-hidden="true">{visual}</span>,
  );
}
