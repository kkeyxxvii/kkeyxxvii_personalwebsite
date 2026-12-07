"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/* Scene: one wrapper for every scroll- and pointer-driven section.
   It only writes CSS custom properties; all movement lives in CSS, so the
   visual stays a single source of truth and reduced motion is a CSS rule.

     --p      0 → 1 while the element travels through the viewport
     --sp     0 → 1 while a tall element's sticky stage is pinned
     data-step   which of `steps` equal slices of --sp is active
     --px/--py   pointer position over the element, -1 → 1 (fine pointers)

   Work happens only while the element is on screen. */

type Props = {
  as?: "section" | "div";
  className?: string;
  style?: CSSProperties;
  id?: string;
  steps?: number;
  pointer?: boolean;
  children?: ReactNode;
  "aria-labelledby"?: string;
};

export default function Scene({ as = "section", className = "", style, steps, pointer = false, children, ...rest }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "0.5");
      el.style.setProperty("--sp", "1");
      return;
    }

    let raf = 0;
    let visible = false;
    let lastStep = -1;

    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const run = r.height - vh;
      const sp = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : p;
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--sp", sp.toFixed(4));
      if (steps) {
        const s = Math.min(steps - 1, Math.floor(sp * steps));
        if (s !== lastStep) { lastStep = s; el.dataset.step = String(s); }
      }
    };
    const onScroll = () => { if (visible && !raf) raf = requestAnimationFrame(measure); };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) onScroll(); }, { rootMargin: "100px 0px" });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    measure();

    let onMove: ((e: PointerEvent) => void) | null = null;
    let onLeave: (() => void) | null = null;
    if (pointer && window.matchMedia("(pointer: fine)").matches) {
      onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        el.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      };
      onLeave = () => { el.style.setProperty("--px", "0"); el.style.setProperty("--py", "0"); };
      el.addEventListener("pointermove", onMove, { passive: true });
      el.addEventListener("pointerleave", onLeave);
    }

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      if (onMove) el.removeEventListener("pointermove", onMove);
      if (onLeave) el.removeEventListener("pointerleave", onLeave);
    };
  }, [steps, pointer]);

  const props = { className, style, "data-step": steps ? "0" : undefined, ...rest };
  return as === "div"
    ? <div ref={ref} {...props}>{children}</div>
    : <section ref={ref} {...props}>{children}</section>;
}
