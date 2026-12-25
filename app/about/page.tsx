import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EXPERIENCE, EDUCATION, EMAIL, LINKEDIN, PRINCIPLES, RESUME_PDF, TOOLS } from "@/lib/site";
import Pixel from "@/components/spring/Pixel";
import Moments from "@/components/Moments";
import LinkedInPass from "@/components/LinkedInPass";
import { PageHeader, SectionHeader, Tag } from "@/components/system";

export const metadata: Metadata = {
  title: "About | Kartikey Panchal",
  alternates: { canonical: "/about" },
  description: "Senior Product Designer II, 9+ years in enterprise SaaS. Currently at Genea. Based in Ahmedabad, India.",
};

/* Résumé highlights, quoted from the résumé data (no new claims). */
const HIGHLIGHTS = EXPERIENCE[0].points.slice(0, 4);
const FOCUS = ["Enterprise SaaS", "Access control", "Design systems", "Design tokens", "AI design workflows", "Agentic experience design", "Prototyping", "Usability research"];

/* About — the shared page header, a few paragraphs in his voice, the
   timeline, then philosophy, skills and selected highlights. */
export default function AboutPage() {
  return (
    <div className="page-q about-q">
      <PageHeader
        meta={["About", "Senior Product Designer II"]}
        title={<>Kartikey Panchal. <span className="heat-text">Systems first, screens second.</span></>}
      />
      <div className="about-q__id">
        <div className="about-q__photo"><Image src="/images/kkey-avatar.png" alt="Kartikey Panchal, illustrated avatar" width={72} height={72} /></div>
        <p>Kartikey Panchal<span>Senior Product Designer II · KKEYXXVII®</span></p>
      </div>

      <div className="about-q__copy">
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
          These days I lead Genea Bolt, our design system, and PRISM, the AI workflow our design team uses from
          PRD to handoff. I&apos;m exploring agentic experience design: how to build AI features people can still
          operate and trust. Outside the day job I tinker with pixel type, glassy interfaces and small coded
          experiments; you&apos;ll find some of them in <Link href="/fun" className="q-link">Fun</Link>.
        </p>
        <p>
          Always happy to talk about product work, design systems or a good idea.
          Say hi at <a href={`mailto:${EMAIL}`} className="q-link">{EMAIL}</a> or on{" "}
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="q-link">LinkedIn</a>.
        </p>
      </div>

      <section className="ds-sect ab-mo" id="moments" aria-labelledby="mo-h">
        <SectionHeader id="mo-h" kicker="Off the screen" title="Config India, Genea Fun Fest and the people in between" />
        <Moments filters label="Photos from events" />
      </section>

      {/* Résumé, highlighted: the one thing a recruiter came for */}
      <section className="ab-cv" aria-labelledby="cv-h">
        <Pixel name="door" size={56} className="ab-cv__glyph" />
        <div className="ab-cv__body">
          <p className="ab-cv__k">Résumé</p>
          <h2 id="cv-h" className="ab-cv__h">9+ years in enterprise SaaS, on one page.</h2>
          <p className="ab-cv__p">Roles, outcomes and tools from Genea, Ripple Design and before.</p>
        </div>
        <div className="ab-cv__ctas">
          <Link href="/resume" className="sb sb--dark">View résumé</Link>
          <a href={RESUME_PDF} download className="sb sb--light">Download PDF</a>
        </div>
      </section>

      <LinkedInPass />

      <SectionHeader kicker="Experience" title="Timeline" />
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

      <section className="ds-sect" aria-labelledby="ph-h">
        <SectionHeader id="ph-h" kicker="Philosophy" title="How I work" />
        <ol className="ds-principles">
          {PRINCIPLES.map((p, i) => (
            <li key={p}><span className="tnum">{String(i + 1).padStart(2, "0")}</span>{p}</li>
          ))}
        </ol>
      </section>

      <section className="ds-sect" aria-labelledby="sk-h">
        <SectionHeader id="sk-h" kicker="Skills" title="Focus and tools" />
        <div className="ds-tags">{FOCUS.map((f) => <Tag key={f}>{f}</Tag>)}</div>
        <div className="ds-tags" style={{ marginTop: 10 }}>{TOOLS.map((t) => <Tag key={t}>{t}</Tag>)}</div>
      </section>

      <section className="ds-sect" aria-labelledby="hi-h">
        <SectionHeader id="hi-h" kicker="Highlights" title="Selected highlights at Genea" />
        <ul className="ds-highlights">{HIGHLIGHTS.map((h) => <li key={h}>{h}</li>)}</ul>
      </section>

    </div>
  );
}
