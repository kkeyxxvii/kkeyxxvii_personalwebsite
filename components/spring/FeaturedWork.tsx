import Link from "next/link";
import CaseCard from "@/components/CaseCard";
import { COMING_NEXT, projects } from "@/lib/projects";

/* Selected work = finished work. Four published case studies, strongest
   first (serial position: the first and last are remembered best). Work
   without a write-up waits in a short text list after them, so nothing
   on the homepage leads to an empty page. */

const FEATURED = ["genea-io-rules", "house-of-agents", "custom-dashboard", "irdai"];

export default function FeaturedWork() {
  const list = FEATURED.map((id) => projects.find((p) => p.id === id)!).filter(Boolean);
  return (
    <section id="work" className="fw" aria-labelledby="fw-h">
      <div className="sw-wrap">
        <header className="fw__head">
          <p className="sk">Selected work</p>
          <h2 id="fw-h" className="fw__h">Four case studies, problem to result</h2>
          <Link href="/work" className="sb sb--light fw__all">All work</Link>
        </header>

        <ol className="fw__list">
          {list.map((p, i) => <li key={p.id}><CaseCard p={p} index={i} /></li>)}
        </ol>

        <aside className="fw-next" aria-labelledby="fw-next-h">
          <h3 id="fw-next-h" className="fw-next__h">Coming next</h3>
          <p className="fw-next__sub">Real projects; the case studies are still being written.</p>
          <ul>
            {COMING_NEXT.map((c) => (
              <li key={c.t}><b>{c.t}</b><span className="fw-next__c">{c.c}</span><span className="fw-next__d">{c.d}</span></li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
