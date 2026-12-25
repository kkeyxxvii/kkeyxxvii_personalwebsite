import Image from "next/image";
import Link from "next/link";
import { EXPERIENCE } from "@/lib/site";
import { NOTES, readableNotes } from "@/lib/notes";
import FunGrid from "@/components/editorial/FunGrid";
import Moments from "@/components/Moments";

/* The lower half of home: About (warm paper, photo + ruled journey),
   Fun (three experiment tiles) and Notes (an FAQ-style ruled list). */

const EXPERTISE = ["Enterprise SaaS", "Access control", "Design systems", "AI-assisted design", "Interaction design", "Prototyping"];

export function About() {
  return (
    <section className="ab2" aria-labelledby="ab2-h">
      <div className="sw-wrap ab2__grid">
        <div className="ab2__copy">
          <p className="sk">About</p>
          <h2 id="ab2-h" className="ab2__h">The thinking behind the pixels.</h2>
          <p className="ab2__p">
            I&apos;m a Senior Product Designer II with 9+ years of experience creating digital products,
            simplifying complex workflows, and building scalable design systems. I connect product strategy,
            user experience, visual design and technology.
          </p>
          <ol className="ab2__journey">
            {EXPERIENCE.slice(0, 4).map((r) => (
              <li key={r.company}>
                <span className="tnum">{r.years.replace(" — ", "–")}</span>
                <b>{r.company}</b>
                <em>{r.title}</em>
              </li>
            ))}
          </ol>
          <ul className="ab2__tags">{EXPERTISE.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="ab2__ctas">
            <Link href="/about" className="sb sb--dark">More about me</Link>
            <Link href="/resume" className="sb sb--light">Résumé</Link>
          </div>
        </div>
        <figure className="ab2__photo" data-tex="e">
          <Image src="/about/about-stage.jpg" alt="Kartikey Panchal speaking on stage at Genea Fun Fest 2025" width={1200} height={1200} sizes="(min-width: 900px) 44vw, 90vw" />
          <figcaption><span className="ab2__dot" aria-hidden="true" />Ahmedabad, India</figcaption>
        </figure>
      </div>

      {/* Off the screen: a few highlights from Config India and Genea Fun Fest */}
      <div className="sw-wrap ab2__moments">
        <div className="ab2__mhead">
          <div>
            <p className="sk">Off the screen</p>
            <h3 className="ab2__mh">Config India, Genea Fun Fest and the people in between.</h3>
          </div>
          <Link href="/about#moments" className="sb sb--light">All photos</Link>
        </div>
        <Moments highlights label="Highlights from events" />
      </div>
    </section>
  );
}

export function Fun() {
  return (
    <section className="fn2" aria-labelledby="fn2-h">
      <div className="sw-wrap">
        <div className="fn2__head">
          <div>
            <p className="sk">Fun</p>
            <h2 id="fn2-h" className="fn2__h">Beyond the product. Into experimentation.</h2>
          </div>
          <Link href="/fun" className="sb sb--light">All experiments</Link>
        </div>
        <FunGrid only={["01", "02", "03"]} />
      </div>
    </section>
  );
}

export function Notes() {
  const readable = new Set(readableNotes().map((n) => n.slug));
  return (
    <section className="nt2" aria-labelledby="nt2-h">
      <div className="sw-wrap nt2__grid">
        <div>
          <h2 id="nt2-h" className="nt2__h">Notes</h2>
          <p className="nt2__p">Thoughts, ideas, and things I&apos;ve learned.</p>
          <Link href="/notes" className="sb sb--light">All notes</Link>
        </div>
        <ul className="nt2__list">
          {NOTES.map((n) => {
            const open = readable.has(n.slug);
            const inner = (<><span className="nt2__t">{n.title}</span><span className="nt2__k">{open ? n.topic : "Coming soon"}</span><span className="nt2__go" aria-hidden="true">{open ? "→" : ""}</span></>);
            return (
              <li key={n.slug}>
                {open ? <Link href={`/notes/${n.slug}`} className="nt2__row">{inner}</Link> : <div className="nt2__row is-soon">{inner}</div>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
