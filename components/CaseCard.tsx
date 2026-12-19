import Image from "next/image";
import Link from "next/link";
import Metric from "@/components/Metric";
import type { Project } from "@/lib/projects";

/* A finished case study, read in the order a hiring manager scans:
   the real screen, the problem, my role, the result with its evidence,
   then the link. The whole card is one target; the title is the link
   so the accessible name stays short. */
export default function CaseCard({ p, index }: { p: Project; index?: number }) {
  return (
    <article className="cc">
      {p.preview && (
        <div className="cc__media">
          <Image src={p.preview.src} alt={p.preview.alt} fill sizes="(max-width: 899px) 100vw, 40vw" />
        </div>
      )}
      <div className="cc__body">
        <p className="cc__meta">
          {index !== undefined && <span className="tnum">{String(index + 1).padStart(2, "0")}</span>}
          {p.subtitle} · {p.year}
          {p.nda && <span className="cc__nda">NDA · password required</span>}
        </p>
        <h3 className="cc__t"><Link href={p.slug} className="cc__link">{p.title}</Link></h3>
        <dl className="cc__facts">
          <div><dt>Problem</dt><dd>{p.challenge}</dd></div>
          <div><dt>Role</dt><dd>{p.role}</dd></div>
          <div className="cc__result">
            <dt>Result</dt>
            <dd>{p.headline ? <Metric m={p.headline} /> : p.metric}</dd>
          </div>
        </dl>
        <p className="cc__go" aria-hidden="true">Read the case study <span>→</span></p>
      </div>
    </article>
  );
}
