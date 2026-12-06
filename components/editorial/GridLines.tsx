"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/* The signature grid, set out by the golden ratio.
   Verticals cut the content width at 1/φ² and 1/φ (38.2%, 61.8%) and
   again inside the outer parts (23.6%, 76.4%); horizontals hold at the
   same 38.2% / 61.8% of the screen height. Near a point where a vertical
   meets a horizontal or a section rule, that intersection lights slightly
   in Aqua Splash. Decorative only: aria-hidden, no pointer events. */

const PHI = (1 + Math.sqrt(5)) / 2;
const B = 1 / (PHI * PHI);      // 0.382
const A = B / PHI;              // 0.236
const V: { f: number; minor?: boolean }[] = [
  { f: 0 }, { f: A, minor: true }, { f: B }, { f: 1 - B }, { f: 1 - A, minor: true }, { f: 1 },
];
const H = [B, 1 - B];
const SNAP = 48;

export default function GridLines() {
  const rootRef = useRef<HTMLDivElement>(null);
  const xRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current, mark = xRef.current;
    if (!root || !mark) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let xs: number[] = [], hs: number[] = [];
    const measure = () => {
      xs = Array.from(root.querySelectorAll<HTMLElement>(".egrid__v"))
        .filter((s) => getComputedStyle(s).display !== "none")
        .map((s) => s.getBoundingClientRect().left);
      hs = Array.from(root.querySelectorAll<HTMLElement>(".egrid__h")).map((s) => s.getBoundingClientRect().top);
    };
    measure();

    let raf = 0, px = -1, py = -1;
    const update = () => {
      raf = 0;
      let bx = Infinity, by = Infinity;
      for (const x of xs) if (Math.abs(x - px) < Math.abs(bx - px)) bx = x;
      const ys = [...hs];
      document.querySelectorAll<HTMLElement>(".ed-rule, .ed-proj").forEach((el) => ys.push(el.getBoundingClientRect().top));
      for (const y of ys) if (Math.abs(y - py) < Math.abs(by - py)) by = y;
      const on = Math.abs(bx - px) < SNAP && Math.abs(by - py) < SNAP;
      mark.toggleAttribute("data-on", on);
      if (on) mark.style.transform = `translate(${bx}px, ${by}px)`;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onScroll = () => { if (px >= 0 && !raf) raf = requestAnimationFrame(update); };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={rootRef} className="egrid" aria-hidden="true">
      {V.map((v, i) => (
        <span key={`v${i}`} className="egrid__v" data-minor={v.minor ? "" : undefined} style={{ "--f": v.f } as CSSProperties} />
      ))}
      {H.map((f, i) => <span key={`h${i}`} className="egrid__h" style={{ "--f": f } as CSSProperties} />)}
      <span ref={xRef} className="egrid__x"><i /></span>
    </div>
  );
}
