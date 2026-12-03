"use client";

import Link from "next/link";
import { useState } from "react";
import ProjectTile from "@/components/ProjectTile";
import { PageHero } from "@/components/Expressive";
import { ReadingTally } from "@/components/Progress";
import { visibleProjects, WORK_CATEGORIES, type WorkCategory } from "@/lib/projects";

const DISPLAY = "var(--font-display)";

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
    <div className="pb-24">
      <PageHero
        index="02"
        label={`Work · ${visibleProjects.length} case studies`}
        size="xxl"
        lines={[
          <span key="a">Complex products,</span>,
          <span key="b" className="lg:pl-[10vw] inline-block">made <b className="heat-text">simpler</b></span>,
          <span key="c">to operate.</span>,
        ]}
        aside={
          <div className="tile glass spot p-6">
            <p className="kicker" style={{ margin: "0 0 10px" }}>In the archive</p>
            <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: "clamp(4rem, 7vw, 6.5rem)", fontWeight: 600, lineHeight: 0.85, letterSpacing: "-0.06em" }} className="tnum">
              {String(visibleProjects.length).padStart(2, "0")}
            </p>
            <p style={{ margin: "14px 0 0", fontFamily: DISPLAY, fontSize: 15, lineHeight: 1.45, color: "var(--ink-2)" }}>
              Access control, AI agents, dashboards and public services — each with the problem, the decision and the outcome.
            </p>
            <ReadingTally />
          </div>
        }
      />

      <div className="px-5 md:px-[42px]">
      {/* A contextual toolbar: it follows you down the archive so the
          filter is always one tap away, and scrolls sideways on a phone. */}
      <div role="tablist" aria-label="Filter work by category" className="ctx-toolbar">
        {FILTERS.map((f) => {
          const on = active === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(f)}
              className="filter-pill filter-pill--xl"
              data-on={on}
            >
              {f}
              <span data-metric style={{ fontSize: 9, opacity: 0.7 }}>{count(f)}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} {shown.length === 1 ? "case study" : "case studies"} shown</p>

      {shown.length > 0 ? (
        <div key={active} role="tabpanel" className="tab-panel--entering grid grid-cols-1 sm:grid-cols-12 gap-x-8 gap-y-20 pt-14">
          {shown.map((project, i) => (
            <ProjectTile
              key={project.id}
              project={project}
              index={i}
              feature={i % 4 === 0 || i % 4 === 3}
              className={[
                [0, 3].includes(i % 4) ? "sm:col-span-7" : "sm:col-span-5",
                i % 2 === 1 ? "sm:mt-36" : "",
              ].join(" ")}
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
            <button className="btn btn--heat" onClick={() => setActive("All")} data-magnetic>Show all work</button>
            {active === "Experiments" && <Link href="/playground" className="btn btn--ghost" data-magnetic>Open the playground</Link>}
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
