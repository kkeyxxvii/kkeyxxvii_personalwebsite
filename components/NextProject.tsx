"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { visibleProjects } from "@/lib/projects";
import { Arrow } from "@/components/Expressive";

const MONO    = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";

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

      <Link href={next.slug} className="next-card tile spot group block mt-10 md:mt-14 p-8 md:p-14 heat-stage" style={{ borderRadius: 32 }}>
        <div className="heat-orb" aria-hidden="true" style={{ right: "-20%", top: "-60%", width: "min(60vw, 720px)" }} />
        <div className="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10" style={{ zIndex: 1 }}>
          <div>
            <p className="kicker" style={{ margin: "0 0 18px" }}>Next case study</p>
            <p className="display" style={{ margin: 0, fontSize: "var(--display-l)", maxWidth: "18ch" }}>
              {next.title}
            </p>
            <div className="flex flex-wrap gap-2 mt-8">
              {next.metric && <span data-metric className="chip chip--heat">{next.metric}</span>}
              <span className="chip">{next.subtitle}</span>
              <span className="chip tnum">{next.year}</span>
            </div>
          </div>
          <span className="next-card__go" aria-hidden="true"><Arrow size={34} /></span>
        </div>
      </Link>
    </nav>
  );
}
