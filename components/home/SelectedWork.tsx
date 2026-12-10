import Link from "next/link";
import { ProjectCard } from "@/components/ProjectTile";
import { projects, visibleProjects } from "@/lib/projects";
import { Reveal } from "@/components/Reveal";

/* 03 · Selected work. The five projects Kartikey named, as large
   alternating compositions with a glass metadata panel overlapping each
   image. Facts only: a year and a "View case study" link appear only
   where a published case study backs them; the rest say "Case study in
   progress". The other published case studies follow as a compact list. */

export type Row = {
  t: string; d: string; c: string;
  study?: { href: string; label: string; year: string };
  art: "io" | "alarm" | "bolt" | "prism" | "integrations";
};

export const io = projects.find((p) => p.id === "genea-io-rules")!;

export const ROWS: Row[] = [
  { t: "Genea Access Control", c: "Enterprise SaaS",
    d: "Enterprise access management and connected building experiences.",
    study: { href: io.slug, label: "View the I/O Rules case study", year: io.year }, art: "io" },
  { t: "Alarm Management 2.0", c: "Security Operations",
    d: "Simplifying complex security operations and alarm workflows.", art: "alarm" },
  { t: "Genea Bolt Design System V3", c: "Design Systems",
    d: "Moving Genea from Ant Design v3 to v6: light and dark tokens, components, a new icon system and a token accessibility audit.", art: "bolt" },
  { t: "PRISM AI Design Workflow", c: "AI · Product Design",
    d: "The design team's AI workflow from PRD to handoff: 5 phases, 7 commands and 20+ skills, shipped as a plugin.", art: "prism" },
  { t: "Connected Building Integrations", c: "Enterprise Integrations",
    d: "Hardware and AI integrations, including the Genea MCP Server that IPVM rated the lowest-friction agent integration it has tested.", art: "integrations" },
];

export function Art({ kind }: { kind: Row["art"] }) {
  if (kind === "io") return <ProjectCard project={io} />;
  if (kind === "alarm") return (
    <div className="art art--alarm">
      <div className="art__panel">
        <p className="art__h">Alarms <span className="tnum">3 active</span></p>
        {[["Door forced open", "Lobby · North", "hi"], ["Door held open", "Loading dock 2", "md"], ["Reader tamper", "Level 3 · East", "lo"]].map(([a, b, s]) => (
          <div key={a} className="art__row" data-s={s}>
            <i /><span><b>{a}</b><em>{b}</em></span><span className="art__btn">Acknowledge</span>
          </div>
        ))}
      </div>
    </div>
  );
  if (kind === "bolt") return (
    <div className="art art--bolt">
      <div className="art__panel art__panel--ds">
        <div className="art__ds-row">
          <span className="art__btnx">Primary</span><span className="art__btnx" data-v="2">Secondary</span><span className="art__btnx" data-v="3">Ghost</span>
        </div>
        <div className="art__ds-row">
          <span className="art__chip">Tag</span><span className="art__chip" data-on>Selected</span>
        </div>
        <span className="art__field">Search doors…</span>
        <div className="art__tokens">
          {["#111318", "#2271EA", "#7CE3D2", "#B9B4FF", "#F5F6F3"].map((c) => <i key={c} style={{ background: c }} />)}
        </div>
      </div>
    </div>
  );
  if (kind === "prism") return (
    <div className="art art--prism">
      <ol className="art__flow">
        {["Intake", "Align", "Iterate", "Ship", "Monitor"].map((s, i) => (
          <li key={s}><span className="tnum">0{i + 1}</span>{s}</li>
        ))}
      </ol>
      <p className="art__cap">PRD → spec → directions → prototype → handoff → shipped audit</p>
    </div>
  );
  return (
    <div className="art art--int">
      <div className="art__hub"><span>Platform</span></div>
      {["Locks", "Readers", "Cameras", "Intercoms", "Alarms", "Identity"].map((n, i) => (
        <span key={n} className="art__node" style={{ ["--a" as string]: `${i * 60}deg` }}>{n}</span>
      ))}
    </div>
  );
}

export default function SelectedWork() {
  const more = visibleProjects.filter((p) => p.id !== io.id);
  return (
    <section id="work" aria-labelledby="work-h" className="sect scroll-mt-24">
      <div className="wrap">
        <div className="sect__head">
          <p className="kicker">Selected work</p>
          <h2 id="work-h" className="sect__h">Turning complex problems into <span className="heat-text">intuitive products.</span></h2>
        </div>

        <ol className="sw">
          {ROWS.map((r, i) => {
            const media = (
              <div className="sw__media">
                <Art kind={r.art} />
              </div>
            );
            return (
              <Reveal as="li" key={r.t} className="sw__row" style={{ ["--flip" as string]: i % 2 }}>
                {r.study
                  ? <Link href={r.study.href} className="sw__link" data-cursor="Explore" aria-label={`${r.t}: ${r.study.label}`}>{media}</Link>
                  : media}
                <div className="sw__info lg">
                  <p className="sw__meta">
                    <span className="tnum">{String(i + 1).padStart(2, "0")}</span>
                    <span>{r.c}</span>
                    <span>{r.study ? r.study.year : "In progress"}</span>
                  </p>
                  <h3 className="sw__t">{r.t}</h3>
                  <p className="sw__d">{r.d}</p>
                  {r.study
                    ? <Link href={r.study.href} className="ds-link sw__go">{r.study.label} <span aria-hidden="true">↗</span></Link>
                    : <p className="sw__soon">Case study in progress</p>}
                </div>
              </Reveal>
            );
          })}
        </ol>

        <div className="sw-more">
          <div className="sw-more__head">
            <h3 className="sw-more__h">More case studies</h3>
            <Link href="/work" className="ds-link">All work <span aria-hidden="true">↗</span></Link>
          </div>
          <ul className="sw-more__list">
            {more.map((p) => (
              <li key={p.id}>
                <Link href={p.slug} className="sw-more__row">
                  <span className="sw-more__n">{p.subtitle}</span>
                  <span className="sw-more__t">{p.title}</span>
                  <span className="sw-more__y tnum">{p.year}</span>
                  <span className="sw-more__go" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
