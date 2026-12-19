import Metric from "@/components/Metric";
import { projects } from "@/lib/projects";

/* At a glance. The first block of every case study, so a reader gets the
   problem, my role and the result before the detail. Pulled from
   lib/projects, which takes each line from the case study itself. */
export default function CaseTLDR({ slug }: { slug: string }) {
  const p = projects.find((x) => x.slug === slug);
  if (!p || !p.challenge) return null;
  return (
    <aside className="tldr" aria-labelledby="tldr-h">
      <p id="tldr-h" className="tldr__k">At a glance</p>
      <dl className="tldr__grid">
        <div className="tldr__cell tldr__cell--wide"><dt>Problem</dt><dd>{p.challenge}</dd></div>
        <div className="tldr__cell"><dt>My role</dt><dd>{p.role}</dd></div>
        <div className="tldr__cell"><dt>Context</dt><dd>{p.subtitle} · {p.year}</dd></div>
        {(p.headline || p.metric) && (
          <div className="tldr__cell tldr__cell--result">
            <dt>Result</dt>
            <dd>{p.headline ? <Metric m={p.headline} size="lg" /> : p.metric}</dd>
          </div>
        )}
      </dl>
      <nav className="tldr__jump" aria-label="Jump to">
        <a href="#problem">The problem</a>
        <a href="#research">Research</a>
        <a href="#iterations">Iterations</a>
        <a href="#beforeafter">Before and after</a>
      </nav>
    </aside>
  );
}
