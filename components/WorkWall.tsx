import Link from "next/link";
import { ProjectCard } from "@/components/ProjectTile";
import { ReadMarker } from "@/components/Progress";
import type { Project } from "@/lib/projects";

/* The one project card, used by Home and Work: image, a glass "Explore"
   chip, then "Name / Category Year" and the title. Even items drop down
   on wide screens for the staggered wall. */

/* Named by Kartikey; case studies not written yet. Title and category
   only: no invented descriptions, years or results. */
export const IN_PROGRESS = [
  { t: "Genea Access Control Platform",   c: "Enterprise SaaS" },
  { t: "Alarm Management 2.0",            c: "Security Operations" },
  { t: "Genea Bolt Design System V3",     c: "Design Systems" },
  { t: "PRISM AI Design Workflow",        c: "AI · Product Design" },
  { t: "Connected Building Integrations", c: "Enterprise Integrations" },
];

export function ProjectCardLink({ p }: { p: Project }) {
  return (
    <Link href={p.slug} className="wk" data-cursor="Explore">
      <div className="wk__media">
        <ProjectCard project={p} />
        <span className="wk__peek lg lg--sm" aria-hidden="true">Explore ↗</span>
      </div>
      <p className="wk__cap">
        <span className="wk__name">{p.subtitle}</span>
        <span className="wk__sep" aria-hidden="true">/</span>
        <span className="wk__meta">{p.categories.join(" · ")} · {p.year}</span>
        <ReadMarker slug={p.slug} />
      </p>
      <p className="wk__d">{p.title}</p>
    </Link>
  );
}

export function SoonCard({ t, c }: { t: string; c: string }) {
  return (
    <div className="wk wk--soon">
      <div className="wk__media wk__cover" aria-hidden="true"><span>{t}</span></div>
      <p className="wk__cap">
        <span className="wk__name">{t}</span>
        <span className="wk__sep" aria-hidden="true">/</span>
        <span className="wk__meta">{c} · In progress</span>
      </p>
    </div>
  );
}

export default function WorkWall({ projects, soon = true }: { projects: Project[]; soon?: boolean }) {
  return (
    <ul className="wall">
      {projects.map((p) => <li key={p.id}><ProjectCardLink p={p} /></li>)}
      {soon && IN_PROGRESS.map((p) => <li key={p.t}><SoonCard {...p} /></li>)}
    </ul>
  );
}
