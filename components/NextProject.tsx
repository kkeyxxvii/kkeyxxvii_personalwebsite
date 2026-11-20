"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { visibleProjects } from "@/lib/projects";

const MONO    = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";
const DISPLAY = "var(--font-bdo), var(--font-inter), system-ui, sans-serif";

/* Closes every case study with where to go next. Order follows the
   content model, wrapping at the end so there is always a next. */
export default function NextProject() {
  const pathname = usePathname();
  const i = visibleProjects.findIndex((p) => p.slug === pathname);
  if (i === -1) return null;

  const next = visibleProjects[(i + 1) % visibleProjects.length];
  const prev = visibleProjects[(i - 1 + visibleProjects.length) % visibleProjects.length];

  return (
    <nav aria-label="More case studies" className="px-5 md:px-[42px] pb-20" style={{ background: "var(--page)" }}>
      <div className="flex items-center justify-between gap-4 py-5" style={{ borderTop: "1px solid rgba(var(--ink-rgb),0.08)", borderBottom: "1px solid rgba(var(--ink-rgb),0.08)" }}>
        <Link href="/work" className="contact-btn" style={{ minHeight: 36, padding: "8px 14px" }}>← All work</Link>
        <Link href={prev.slug} className="hover-underline" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-2)", padding: "10px 0" }}>
          Previous
        </Link>
      </div>

      <Link href={next.slug} className="group block pt-10 md:pt-14">
        <p style={{ margin: "0 0 14px", fontFamily: MONO, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ink-2)" }}>
          Next case study
        </p>
        <p className="u-mark" style={{ margin: 0, fontFamily: DISPLAY, fontSize: "clamp(1.7rem, 4.6vw, 3.5rem)", fontWeight: 300, lineHeight: 1.08, letterSpacing: "-0.03em", color: "var(--ink)", maxWidth: "20ch", textDecorationColor: "transparent" }}>
          {next.title} <span aria-hidden="true">→</span>
        </p>
        <p style={{ margin: "16px 0 0", fontFamily: DISPLAY, fontSize: 15, color: "var(--ink-2)" }}>
          {next.metric && <span data-metric style={{ color: "var(--ink)", fontWeight: 600 }}>{next.metric} · </span>}
          {next.subtitle} · {next.year}
        </p>
      </Link>
    </nav>
  );
}
