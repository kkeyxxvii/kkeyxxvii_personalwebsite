import type { Metadata } from "next";
import Link from "next/link";
import { EDUCATION, EMAIL, EXPERIENCE, LINKEDIN, LOCATION, RESUME_PDF, SITE_URL, TOOLS } from "@/lib/site";
import { visibleProjects } from "@/lib/projects";
import { PageHero, Arrow } from "@/components/Expressive";
import SectionRail from "@/components/SectionRail";

export const metadata: Metadata = {
  title: "Résumé — Kartikey Panchal",
  description: "Résumé of Kartikey Panchal, Senior Product Designer II: Genea, Ripple Design, TriCore InfoTech and DesignNBuy. Enterprise SaaS, design systems and Human × AI.",
  alternates: { canonical: "/resume" },
};

const MONO    = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";
const DISPLAY = "var(--font-display)";
const line    = { borderTop: "1px solid rgba(var(--ink-rgb),0.08)" } as const;

const SECTIONS = [
  { n: "01", id: "summary",    label: "Summary" },
  { n: "02", id: "experience", label: "Experience" },
  { n: "03", id: "projects",   label: "Selected projects" },
  { n: "04", id: "tools",      label: "Tools" },
  { n: "05", id: "volunteering", label: "Volunteering" },
  { n: "06", id: "education",  label: "Education" },
  { n: "07", id: "contact",    label: "Contact" },
];
const idFor = (n: string) => SECTIONS.find((s) => s.n === n)!.id;

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={idFor(n)} data-rail-section className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-6 py-14 md:py-20" style={line}>
      <div className="md:col-span-3">
        <div className="md:sticky md:top-40 xl:top-28 flex md:flex-col items-baseline md:items-start gap-4">
          <span className="sec-num outline-text" aria-hidden="true" style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}>{n}</span>
          <h2 style={{ margin: 0, fontFamily: DISPLAY, fontSize: 22, fontWeight: 600, letterSpacing: "-0.025em", color: "var(--ink)" }}>
            {title}
          </h2>
        </div>
      </div>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

/* Content mirrors the résumé PDF in /public — update both together. */
export default function ResumePage() {
  return (
    <div className="pb-24 rz">
      {/* Print-only masthead: the PDF in /public is printed from this page */}
      <header className="rz-print" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- print only, must load eagerly while hidden */}
        <img className="rz-print__photo" src="/images/kkey-photo.jpg" alt="" width={200} height={200} loading="eager" />
        <p className="rz-print__name">Kartikey Panchal</p>
        <p className="rz-print__role">Senior Product Designer II · {LOCATION.split(" · ")[0]}</p>
        <p className="rz-print__links">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={LINKEDIN}>linkedin.com/in/kkeyxxvii</a>
          <a href={SITE_URL}>{SITE_URL.replace("https://", "")}</a>
        </p>
      </header>
      <PageHero
        index="04"
        label="Résumé · Senior Product Designer II"
        size="xxl"
        orb="left"
        lines={[
          <span key="a">Kartikey</span>,
          <b key="b" className="lg:pl-[12vw] inline-block">Panchal<span className="heat-text">.</span></b>,
        ]}
        aside={
          <div className="flex flex-col gap-3 no-print">
            <a href={RESUME_PDF} download className="btn btn--heat">Download PDF <Arrow /></a>
            <Link href={`mailto:${EMAIL}`} className="btn btn--ghost">{EMAIL}</Link>
            <p className="kicker" style={{ margin: "8px 0 0" }}>{LOCATION}</p>
          </div>
        }
      />
      {/* Split view: the section index is a sticky toolbar on compact
          screens and becomes a side panel once there is room for one. */}
      <div className="px-5 md:px-8 xl:grid xl:grid-cols-[232px_minmax(0,1fr)] xl:gap-12">
      <aside className="contents xl:block xl:pt-14">
        <SectionRail split label="Résumé sections" status="On this page" items={SECTIONS} />
      </aside>
      <div className="pt-6 xl:pt-0">
      <Block n="01" title="Summary">
        <p className="display" style={{ margin: 0, fontSize: "clamp(1.5rem, 2.6vw, 2.25rem)", lineHeight: 1.22, letterSpacing: "-0.025em", maxWidth: "30ch" }}>
          Senior Product Designer II at Genea, leading the Genea Bolt design system and PRISM, the AI workflow
          our design team uses from PRD to handoff, while shipping enterprise access control features.
          I mentor designers on design systems and AI, and help shape the culture of a fast-paced SaaS team.
        </p>
      </Block>

      <Block n="02" title="Experience">
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }} className="timeline flex flex-col gap-6">
          {EXPERIENCE.map((r, i) => (
            <li key={r.company} className={`tile spot tile--lift p-6 md:p-8 ${i === 0 ? "timeline__now" : ""}`}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 style={{ margin: 0, fontFamily: DISPLAY, fontSize: "clamp(22px, 2.4vw, 32px)", fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.1, color: "var(--ink)" }}>
                  {r.company} <span style={{ fontWeight: 400, color: "var(--ink-2)" }}>— {r.title}</span>
                </h3>
                <span className={`chip tnum ${i === 0 ? "chip--heat" : ""}`} style={{ whiteSpace: "nowrap" }}>{r.years}</span>
              </div>
              <p style={{ margin: "4px 0 0", fontFamily: DISPLAY, fontSize: 14, color: "var(--ink-3)" }}>{r.place}</p>
              {r.points.length > 0 && (
                <ul style={{ margin: "12px 0 0", paddingLeft: 18 }} className="flex flex-col gap-2">
                  {r.points.map((p) => (
                    <li key={p} style={{ fontFamily: DISPLAY, fontSize: 16, lineHeight: 1.55, color: "var(--ink-2)", maxWidth: "68ch" }}>{p}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </Block>

      <Block n="03" title="Selected projects">
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {visibleProjects.map((p) => (
            <li key={p.id} className="principle py-5" style={{ borderBottom: "1px solid rgba(var(--ink-rgb),0.08)" }}>
              <Link href={p.slug} className="hover-underline" style={{ fontFamily: DISPLAY, fontSize: "clamp(18px, 1.8vw, 24px)", fontWeight: 500, letterSpacing: "-0.02em", color: "var(--ink)" }}>{p.title}</Link>
              <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.08em", color: "var(--ink-3)" }}> · {p.subtitle} · {p.year}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block n="04" title="Tools">
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }} className="flex flex-wrap gap-2">
          {TOOLS.map((t) => (
            <li key={t} className="tile tile--lift" style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 500, letterSpacing: "-0.02em", color: "var(--ink)", padding: "14px 22px", borderRadius: 999 }}>{t}</li>
          ))}
        </ul>
      </Block>

      <Block n="05" title="Volunteering">
        <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: 16, lineHeight: 1.55, color: "var(--ink-2)", maxWidth: "62ch" }}>
          <strong style={{ fontWeight: 600, color: "var(--ink)" }}>Mentor, Uplabs Community · 2022.</strong>{" "}
          Mentored designers, shared best practices and free resources, and contributed design tips and tutorials.
        </p>
      </Block>

      <Block n="06" title="Education">
        <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: 16, lineHeight: 1.55, color: "var(--ink-2)" }}>
          <strong style={{ fontWeight: 600, color: "var(--ink)" }}>{EDUCATION.course}</strong> · {EDUCATION.school}, {EDUCATION.place} · <span className="tnum">{EDUCATION.years}</span>
        </p>
      </Block>

      <Block n="07" title="Contact">
        <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: 16, lineHeight: 1.8, color: "var(--ink)" }}>
          <Link href={`mailto:${EMAIL}`} className="u-mark">{EMAIL}</Link><br />
          <Link href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="u-mark">linkedin.com/in/kkeyxxvii</Link>
        </p>
      </Block>
      </div>
      </div>
    </div>
  );
}
