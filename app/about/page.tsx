import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EXPERIENCE, EDUCATION, EMAIL, LINKEDIN } from "@/lib/site";

export const metadata: Metadata = {
  title: "About | Kartikey Panchal",
  alternates: { canonical: "/about" },
  description: "Senior Product Designer, 9+ years in enterprise SaaS. Currently at Genea. Based in Ahmedabad, India.",
};

/* About — a few short paragraphs in his voice, then the timeline. */
export default function AboutPage() {
  return (
    <div className="page-q about-q">
      <div className="about-q__id">
        <div className="about-q__photo"><Image src="/about/about1.png" alt="Kartikey Panchal" width={72} height={72} /></div>
        <p>Kartikey Panchal<span>Senior Product Designer · KKEYXXVII®</span></p>
      </div>

      <div className="about-q__copy">
        <h1 className="sr-only">About Kartikey Panchal</h1>
        <p>
          I&apos;m a product designer who makes complex things feel simple. For 9+ years I&apos;ve worked on
          enterprise SaaS, most recently cloud access control at Genea: the doors, credentials, schedules and
          rules that let a building behave as intended.
        </p>
        <p>
          I started in graphic design, moved into UI and UX, and found my place in the messy middle of
          enterprise software, where workflows, permissions and edge cases live. I like understanding the
          system before drawing the screen, and design systems that teams actually agree on.
        </p>
        <p>
          Lately I&apos;m exploring AI in the design process, and how to build AI features people can still
          operate and trust. Outside the day job I tinker with pixel type, glassy interfaces and small coded
          experiments; you&apos;ll find some of them in <Link href="/fun" className="q-link">Fun</Link>.
        </p>
        <p>
          Always happy to talk about product work, design systems or a good idea.
          Say hi at <a href={`mailto:${EMAIL}`} className="q-link">{EMAIL}</a> or on{" "}
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="q-link">LinkedIn</a>.
        </p>
      </div>

      <ol className="tl" aria-label="Experience">
        {EXPERIENCE.map((r, i) => (
          <li key={r.company + r.years}>
            <span className={i === 0 ? "tl__y is-now" : "tl__y"}>{i === 0 ? "Now" : r.years.split(" — ")[0]}</span>
            <span className="tl__o">{r.company}<em>{r.title}</em></span>
          </li>
        ))}
        <li className="tl__edu">
          <span className="tl__y">{EDUCATION.years.split(" — ")[0]}</span>
          <span className="tl__o">{EDUCATION.school}<em>{EDUCATION.course}</em></span>
        </li>
      </ol>

      <p className="about-q__more"><Link href="/resume" className="q-link">Full résumé ↗</Link></p>
    </div>
  );
}
