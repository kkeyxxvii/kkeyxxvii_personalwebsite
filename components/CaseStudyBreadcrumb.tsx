"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const MONO = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";

interface Props {
  title: string;
  minRead: number;
}

/* Reading progress — thin bar pinned to the very top of the viewport,
   above the glass nav. Gives readers a sense of place in long case studies. */
function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  /* Eases toward the scroll position each frame, so the bar trails the
     page smoothly instead of jumping with every wheel tick. */
  useEffect(() => {
    let shown = 0, frame = 0;
    const tick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      shown += (target - shown) * 0.18;
      const settled = Math.abs(target - shown) < 0.0005;
      if (settled) shown = target;
      if (bar.current) bar.current.style.transform = `scaleX(${shown})`;
      frame = settled ? 0 : requestAnimationFrame(tick);   // idle once caught up
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  return (
    <div
      ref={bar}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        transformOrigin: "0% 50%",
        transform: "scaleX(0)",
        background: "linear-gradient(90deg, #FF2929, #FFD029)",
        zIndex: 60,
        pointerEvents: "none",
      }}
    />
  );
}

export default function CaseStudyBreadcrumb({ title, minRead }: Props) {
  return (
    <>
      <ReadingProgress />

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
