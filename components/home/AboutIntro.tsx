import Image from "next/image";
import Link from "next/link";
import { EXPERIENCE } from "@/lib/site";
import Scene from "./Scene";

/* 05 · About. Split layout: a framed photograph that drifts slightly
   with scroll on the left; the introduction, journey and expertise on
   the right. Employers and roles come straight from the résumé data. */

const EXPERTISE = ["Enterprise SaaS", "Access control", "Design systems", "AI-assisted design", "Interaction design", "Prototyping"];

export default function AboutIntro() {
  const journey = EXPERIENCE.slice(0, 4);
  return (
    <Scene className="sect ab" aria-labelledby="ab-h">
      <div className="wrap ab__grid">
        <figure className="ab__photo">
          <div className="ab__frame">
            <Image src="/about/about2.png" alt="Kartikey Panchal at a desk, mid-conversation" width={200} height={200} sizes="(min-width: 1024px) 34vw, 90vw" />
          </div>
          <figcaption className="ab__tag lg lg--sm"><span className="frag__dot" />Ahmedabad, India</figcaption>
        </figure>

        <div className="ab__copy">
          <p className="kicker">About</p>
          <h2 id="ab-h" className="sect__h">The thinking behind <span className="heat-text">the pixels.</span></h2>
          <p className="ab__p">
            I&apos;m a Senior Product Designer II with 9+ years of experience creating digital products, simplifying
            complex workflows, and building scalable design systems.
          </p>
          <p className="ab__p">
            I enjoy connecting product strategy, user experience, visual design, and technology to create
            meaningful experiences.
          </p>

          <div className="ab__cols">
            <div>
              <h3 className="ab__k">Selected experience</h3>
              <ol className="ab__journey">
                {journey.map((r) => (
                  <li key={r.company}><span className="tnum">{r.years.replace(" — ", "–")}</span><b>{r.company}</b><em>{r.title}</em></li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="ab__k">Expertise</h3>
              <ul className="ds-tags">{EXPERTISE.map((t) => <li key={t} className="ds-tag">{t}</li>)}</ul>
              <h3 className="ab__k" style={{ marginTop: 28 }}>Philosophy</h3>
              <p className="ab__phil">Understand the system before designing the interface.</p>
            </div>
          </div>

          <div className="ds-actions">
            <Link href="/about" className="btn btn--primary">More about me</Link>
            <Link href="/resume" className="btn btn--secondary">Résumé</Link>
          </div>
        </div>
      </div>
    </Scene>
  );
}
