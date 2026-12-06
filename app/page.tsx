import Link from "next/link";
import { ProjectCard } from "@/components/ProjectTile";
import { ReadMarker } from "@/components/Progress";
import PixelWave from "@/components/infra/PixelWave";
import KModel3D from "@/components/editorial/KModel3D";
import { visibleProjects } from "@/lib/projects";

/* Home = Work. One sentence about who, a line on now and before, then
   the work as a staggered two-column wall of previews. Fun, Notes and
   About each live on their own page. */

/* Named by Kartikey; case studies not written yet. Title and category
   only: no invented descriptions, years or results. */
const IN_PROGRESS = [
  { t: "Genea Access Control Platform",   c: "Enterprise SaaS" },
  { t: "Alarm Management 2.0",            c: "Security Operations" },
  { t: "Genea Bolt Design System V3",     c: "Design Systems" },
  { t: "PRISM AI Design Workflow",        c: "AI · Product Design" },
  { t: "Connected Building Integrations", c: "Enterprise Integrations" },
];

type Tile =
  | { kind: "project"; key: string; node: React.ReactNode }
  | { kind: "soon"; key: string; node: React.ReactNode };

export default function Home() {
  const tiles: Tile[] = [
    ...visibleProjects.map((p): Tile => ({
      kind: "project",
      key: p.id,
      node: (
        <Link href={p.slug} className="wk" data-cursor="Explore">
          <div className="wk__media">
            <ProjectCard project={p} />
            <span className="wk__peek lg lg--sm" aria-hidden="true">Explore ↗</span>
          </div>
          <p className="wk__cap">
            <span className="wk__name">{p.subtitle}</span>
            <span className="wk__sep" aria-hidden="true">/</span>
            <span className="wk__meta">{p.categories[0]} {p.year}</span>
            <ReadMarker slug={p.slug} />
          </p>
          <p className="wk__d">{p.title}</p>
        </Link>
      ),
    })),
    ...IN_PROGRESS.map((p): Tile => ({
      kind: "soon",
      key: p.t,
      node: (
        <div className="wk wk--soon">
          <div className="wk__media wk__cover" aria-hidden="true">
            <span>{p.t}</span>
          </div>
          <p className="wk__cap">
            <span className="wk__name">{p.t}</span>
            <span className="wk__sep" aria-hidden="true">/</span>
            <span className="wk__meta">{p.c} · In progress</span>
          </p>
        </div>
      ),
    })),
  ];

  return (
    <div className="home">
      <section aria-labelledby="hero-heading" className="hello">
        <KModel3D className="hello__k" />
        <PixelWave
          as="h1" id="hero-heading" className="hello__h"
          lines={["I'm a product designer who makes", "complex things feel simple."]}
        />
        <dl className="hello__facts">
          <div>
            <dt>Currently</dt>
            <dd>Senior Product Designer at Genea<br />in Ahmedabad, India</dd>
          </div>
          <div>
            <dt>Previously</dt>
            <dd>Designed at Ripple Design, TriCore InfoTech,<br />DesignNBuy, and more. 9+ years in enterprise SaaS.</dd>
          </div>
        </dl>
      </section>

      {/* One list, in reading order; even items drop down on wide screens
          for the staggered wall. */}
      <section id="work" aria-label="Selected work" className="scroll-mt-24">
        <ul className="wall">{tiles.map((t) => <li key={t.key}>{t.node}</li>)}</ul>
      </section>
    </div>
  );
}
