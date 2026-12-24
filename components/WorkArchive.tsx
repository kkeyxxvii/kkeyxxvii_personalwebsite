"use client";

import Link from "next/link";
import { useState } from "react";
import WorkWall from "@/components/WorkWall";
import FilterBar from "@/components/FilterBar";
import { PageHeader } from "@/components/system";
import { COMING_NEXT, visibleProjects, WORK_CATEGORIES, type WorkCategory } from "@/lib/projects";

type Filter = "All" | WorkCategory;
const FILTERS: Filter[] = ["All", ...WORK_CATEGORIES];

/* Work: the shared page header, category chips (only categories with a
   published case study; selected = Electric Blue), the project cards,
   then a short list of write-ups still in progress. */
export default function WorkArchive() {
  const [active, setActive] = useState<Filter>("All");
  const shown = active === "All" ? visibleProjects : visibleProjects.filter((p) => p.categories.includes(active));
  const count = (f: Filter) =>
    f === "All" ? visibleProjects.length : visibleProjects.filter((p) => p.categories.includes(f)).length;

  return (
    <div className="page-q">
      <PageHeader
        meta={["Work", `${visibleProjects.length} case studies`]}
        title={<>Complex products, <span className="heat-text">made simpler to operate.</span></>}
        lede="Access control, AI agents, dashboards and public services: each with the problem, the decision and the outcome."
      />

      <FilterBar label="Filter work by category" activeKey={active}>
        {FILTERS.filter((f) => count(f) > 0).map((f) => (
          <button key={f} type="button" aria-pressed={active === f} onClick={() => setActive(f)}>
            {f} <span className="tnum" style={{ opacity: 0.6 }}>{count(f)}</span>
          </button>
        ))}
      </FilterBar>
      <p className="sr-only" aria-live="polite">{shown.length} {shown.length === 1 ? "case study" : "case studies"} shown</p>

      {shown.length > 0 ? (
        <>
          <WorkWall projects={shown} soon={false} />
          {/* Unpublished work stays a quiet list, not placeholder cards */}
          {active === "All" && (
            <aside className="wk-next" aria-labelledby="wk-next-h">
              <h2 id="wk-next-h" className="wk-next__h">Coming next</h2>
              <ul>{COMING_NEXT.map((p) => <li key={p.t}><b>{p.t}</b><span>{p.c}</span></li>)}</ul>
            </aside>
          )}
        </>
      ) : (
        <div className="ds-sect" style={{ marginTop: 48, maxWidth: "44ch" }}>
          <p className="ds-sh__h" style={{ margin: 0 }}>No case study is published under {active} yet.</p>
          <p className="ds-about__p" style={{ marginTop: 12 }}>
            {active === "Experiments" ? "Side projects and explorations live in Fun." : "The work exists; the write-up is still to come."}
          </p>
          <div className="ds-actions">
            <button className="btn btn--primary" onClick={() => setActive("All")}>Show all work</button>
            {active === "Experiments" && <Link href="/fun" className="btn btn--secondary">Open Fun</Link>}
          </div>
        </div>
      )}
    </div>
  );
}
