"use client";

import Link from "next/link";
import { useState } from "react";
import ProjectTile from "@/components/ProjectTile";
import { visibleProjects, WORK_CATEGORIES, type WorkCategory } from "@/lib/projects";

const MONO    = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";
const DISPLAY = "var(--font-bdo), var(--font-inter), system-ui, sans-serif";

type Filter = "All" | WorkCategory;
const FILTERS: Filter[] = ["All", ...WORK_CATEGORIES];

export default function WorkArchive() {
  const [active, setActive] = useState<Filter>("All");
  const shown = active === "All"
    ? visibleProjects
    : visibleProjects.filter((p) => p.categories.includes(active));
  const count = (f: Filter) =>
    f === "All" ? visibleProjects.length : visibleProjects.filter((p) => p.categories.includes(f)).length;

  return (
    <div className="px-5 md:px-[42px] pt-14 md:pt-24 pb-24">
      <header className="pb-10 md:pb-14">
        <p style={{ margin: "0 0 18px", fontFamily: MONO, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ink-2)" }}>
          Work · {visibleProjects.length} case studies
        </p>
        <h1 style={{ margin: 0, fontFamily: DISPLAY, fontSize: "clamp(2rem, 6.2vw, 4.5rem)", fontWeight: 300, lineHeight: 1.04, letterSpacing: "-0.035em", color: "var(--ink)", maxWidth: "16ch" }}>
          Complex products, made <span style={{ fontWeight: 600 }}>simpler to operate.</span>
        </h1>
      </header>

      {/* Filters scroll sideways on a phone rather than wrapping to three rows */}
      <div
        role="tablist"
        aria-label="Filter work by category"
        className="flex items-center gap-2 overflow-x-auto pb-4"
        style={{ borderBottom: "1px solid rgba(var(--ink-rgb),0.08)", scrollbarWidth: "none" }}
      >
        {FILTERS.map((f) => {
          const on = active === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(f)}
              className="filter-pill"
              data-on={on}
            >
              {f}
              <span data-metric style={{ fontSize: 9, opacity: 0.6 }}>{count(f)}</span>
            </button>
          );
        })}
      </div>

      {shown.length > 0 ? (
        <div key={active} role="tabpanel" className="tab-panel--entering grid grid-cols-1 sm:grid-cols-12 gap-x-6 gap-y-14 pt-6">
          {shown.map((project, i) => (
            <ProjectTile
              key={project.id}
              project={project}
              index={i}
              className={[0, 3].includes(i % 4) ? "sm:col-span-7" : "sm:col-span-5"}
            />
          ))}
        </div>
      ) : (
        /* An honest empty state: the category exists, the write-up does not yet. */
        <div key={active} role="tabpanel" className="tab-panel--entering py-20 md:py-28" style={{ maxWidth: "40ch" }}>
          <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: "clamp(1.4rem, 3vw, 2.1rem)", fontWeight: 300, lineHeight: 1.15, letterSpacing: "-0.02em", color: "var(--ink)" }}>
            No case study is published under {active} yet.
          </p>
          <p style={{ margin: "14px 0 26px", fontFamily: DISPLAY, fontSize: 15, lineHeight: 1.5, color: "var(--ink-2)" }}>
            {active === "Experiments"
              ? "Side projects and explorations live in the playground."
              : "The work exists; the write-up is still to come."}
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="contact-btn contact-btn--solid" onClick={() => setActive("All")}>Show all work</button>
            {active === "Experiments" && <Link href="/playground" className="contact-btn">Open the playground</Link>}
          </div>
        </div>
      )}
    </div>
  );
}
