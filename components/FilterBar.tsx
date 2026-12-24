"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

/* Filter chips with one sliding highlight (transitions.dev "tabs sliding").
   The chips stay plain <button aria-pressed>; this measures the pressed one
   and writes its box onto the pill, and CSS tweens the move. The bar wraps
   on narrow screens, so the pill tracks top as well as left. */
export default function FilterBar({ label, activeKey, children }: { label: string; activeKey: string; children: ReactNode }) {
  const bar = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);

  function move(animate: boolean) {
    const b = bar.current, p = pill.current;
    if (!b || !p) return;
    const tab = b.querySelector<HTMLElement>('button[aria-pressed="true"]');
    if (!tab) { p.style.opacity = "0"; return; }
    const prev = p.style.transition;
    if (!animate) p.style.transition = "none";
    p.style.opacity = "1";
    p.style.transform = `translate(${tab.offsetLeft}px, ${tab.offsetTop}px)`;
    p.style.width = `${tab.offsetWidth}px`;
    p.style.height = `${tab.offsetHeight}px`;
    if (!animate) { void p.offsetWidth; p.style.transition = prev; }
  }

  /* Slide on every change; the first placement snaps. */
  useLayoutEffect(() => {
    move(placed.current);
    placed.current = true;
  }, [activeKey]);

  /* Resizes (and the wrap they cause) snap without animating. */
  useLayoutEffect(() => {
    const b = bar.current;
    if (!b) return;
    const ro = new ResizeObserver(() => move(false));
    ro.observe(b);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={bar} className="fun-filter t-tabs-bar" role="group" aria-label={label}>
      <span ref={pill} className="t-tabs-pill" aria-hidden="true" />
      {children}
    </div>
  );
}
