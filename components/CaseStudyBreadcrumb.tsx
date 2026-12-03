"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { markRead, readCountNow, TOTAL_STUDIES } from "@/lib/progress";
import { Check, CompletionToast, type Completion } from "@/components/Progress";

const MONO = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";

interface Props {
  title: string;
  minRead: number;
}

/* Reading progress — a thin bar at the top of the viewport, plus (on
   wide screens) a small glass ring with the percentage. Progress is
   measured against the case study itself, not the footer below it.
   Reaching the end ticks the study off once, with a short toast. */
function ReadingProgress({ title }: { title: string }) {
  const bar = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGCircleElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [done, setDone] = useState<Completion | null>(null);
  const close = useCallback(() => setDone(null), []);

  /* Eases toward the scroll position each frame, so the indicators trail
     the page smoothly instead of jumping with every wheel tick. */
  useEffect(() => {
    let shown = 0, frame = 0, finished = false;
    const measure = () => {
      const root = document.querySelector<HTMLElement>(".cs-root");
      if (!root) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        return max > 0 ? window.scrollY / max : 0;
      }
      const r = root.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      return span > 0 ? -r.top / span : 1;
    };
    const tick = () => {
      const target = Math.min(1, Math.max(0, measure()));
      shown += (target - shown) * 0.18;
      const settled = Math.abs(target - shown) < 0.0005;
      if (settled) shown = target;
      if (bar.current) bar.current.style.transform = `scaleX(${shown})`;
      if (ring.current) ring.current.style.strokeDashoffset = String(1 - shown);
      if (pct.current) pct.current.textContent = `${Math.round(shown * 100)}%`;
      if (pill.current) {
        pill.current.dataset.show = String(target > 0.02);
        pill.current.dataset.done = String(target >= 0.98);
      }
      frame = settled ? 0 : requestAnimationFrame(tick);   // idle once caught up
    };
    /* Completion is checked on the scroll event itself, not in the
       animation loop, so it holds even where frames are throttled. */
    const complete = () => {
      if (finished || measure() < 0.98) return;
      finished = true;
      if (markRead(pathname)) setDone({ count: readCountNow(), total: TOTAL_STUDIES });
    };
    const wake = () => { complete(); if (!frame) frame = requestAnimationFrame(tick); };
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [pathname]);

  return (
    <>
      <div
        ref={bar}
        aria-hidden="true"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, height: 2,
          transformOrigin: "0% 50%", transform: "scaleX(0)",
          background: "var(--brand-gradient)", zIndex: 60, pointerEvents: "none",
        }}
      />
      {/* Visual only: the same information is in the breadcrumb ("N min
          read") and the bar; screen readers get the toast at the end. */}
      <div ref={pill} className="pg-pill glass" aria-hidden="true" data-show="false" data-done="false">
        <svg viewBox="0 0 36 36" width="22" height="22">
          <circle className="pg-ring__track" cx="18" cy="18" r="15.5" />
          <circle ref={ring} className="pg-ring__bar" cx="18" cy="18" r="15.5" pathLength={1} style={{ strokeDashoffset: 1 }} />
        </svg>
        <span className="pg-pill__txt"><span ref={pct} className="tnum">0%</span> <span className="pg-pill__of">{title}</span></span>
        <span className="pg-pill__done"><Check size={14} /> Read</span>
      </div>
      {done && <CompletionToast done={done} onClose={close} />}
    </>
  );
}

export default function CaseStudyBreadcrumb({ title, minRead }: Props) {
  return (
    <>
      <ReadingProgress title={title} />

      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 flex-wrap"
        style={{
          fontFamily:    MONO,
          fontSize:      12,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color:         "var(--ink-3)",
        }}
      >
        <Link
          href="/work"
          style={{ color: "var(--ink-3)", textDecoration: "none", transition: "color .25s ease", padding: "6px 0" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink)")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "var(--ink-3)")}
        >
          Selected work
        </Link>

        <span aria-hidden="true" style={{ color: "var(--ink-4)" }}>/</span>

        <span aria-current="page" style={{ color: "var(--ink-2)" }}>{title}</span>

        <span aria-hidden="true" style={{ color: "var(--ink-4)" }}>·</span>

        <span>{minRead} min read</span>
      </nav>
    </>
  );
}
