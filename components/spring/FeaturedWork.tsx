import Link from "next/link";
import { ProjectCard } from "@/components/ProjectTile";
import { projects } from "@/lib/projects";

/* Selected work. Only published case studies, strongest first, each
   read in the order a hiring manager scans: the problem, my role, the
   result, then the link. Everything comes from lib/projects, which
   takes it from each case study. */

const FEATURED = ["genea-io-rules", "house-of-agents", "custom-dashboard", "irdai"];

export default function FeaturedWork() {
  const list = FEATURED.map((id) => projects.find((p) => p.id === id)!).filter(Boolean);
  return (
    <section id="work" className="fw" aria-labelledby="fw-h">
      <div className="sw-wrap">
        <header className="fw__head">
          <p className="sk">Selected work</p>
          <h2 id="fw-h" className="fw__h">Four case studies, problem to result.</h2>
          <Link href="/work" className="sb sb--light fw__all">All work</Link>
        </header>

        <ol className="fw__list">
          {list.map((p, i) => (
            <li key={p.id} className="fw__item">
              <Link href={p.slug} className="fw__media" data-cursor="Read" aria-hidden="true" tabIndex={-1}>
                <ProjectCard project={p} />
              </Link>
              <div className="fw__body">
                <p className="fw__meta"><span className="tnum">0{i + 1}</span>{p.subtitle} · {p.year}</p>
                <h3 className="fw__t"><Link href={p.slug}>{p.title}</Link></h3>
                <dl className="fw__facts">
                  <div><dt>Problem</dt><dd>{p.challenge}</dd></div>
                  <div><dt>Role</dt><dd>{p.role}</dd></div>
                  <div className="fw__result"><dt>Result</dt><dd>{p.metric}</dd></div>
                </dl>
                <Link href={p.slug} className="fw__go">Read the case study <span aria-hidden="true">→</span></Link>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
