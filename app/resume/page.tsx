import type { Metadata } from "next";
import Link from "next/link";
import { EDUCATION, EMAIL, EXPERIENCE, LINKEDIN, LOCATION, RESUME_PDF, TOOLS } from "@/lib/site";
import { visibleProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Résumé — Kartikey Panchal",
  description: "Résumé of Kartikey Panchal, Senior Product Designer: Genea, Ripple Design, TriCore InfoTech and DesignNBuy. Enterprise SaaS, design systems and Human × AI.",
  alternates: { canonical: "/resume" },
};

const MONO    = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";
const DISPLAY = "var(--font-bdo), var(--font-inter), system-ui, sans-serif";
const line    = { borderTop: "1px solid rgba(var(--ink-rgb),0.08)" } as const;

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-4 py-10" style={line}>
      <h2 className="md:col-span-3" style={{ margin: 0, fontFamily: MONO, fontSize: 11, fontWeight: 400, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ink)" }}>
        {title}
      </h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

/* Content mirrors the résumé PDF in /public — update both together. */
export default function ResumePage() {
  return (
    <div className="px-5 md:px-[42px] pt-14 md:pt-24 pb-24">
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pb-12">
        <div>
          <p style={{ margin: "0 0 18px", fontFamily: MONO, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ink-2)" }}>Résumé</p>
          <h1 style={{ margin: 0, fontFamily: DISPLAY, fontSize: "clamp(2rem, 6.2vw, 4.5rem)", fontWeight: 300, lineHeight: 1.04, letterSpacing: "-0.035em", color: "var(--ink)" }}>
            Kartikey <span style={{ fontWeight: 600 }}>Panchal</span>
          </h1>
          <p style={{ margin: "14px 0 0", fontFamily: DISPLAY, fontSize: 18, color: "var(--ink-2)" }}>Senior Product Designer · {LOCATION}</p>
        </div>
        <div className="flex flex-wrap gap-3 no-print">
          <a href={RESUME_PDF} download className="contact-btn contact-btn--solid">Download PDF ↓</a>
          <Link href={`mailto:${EMAIL}`} className="contact-btn">{EMAIL}</Link>
        </div>
      </header>

      <Block title="Summary">
        <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: 18, lineHeight: 1.55, color: "var(--ink)", maxWidth: "62ch" }}>
          Senior Product Designer at Genea, leading the evolution of enterprise access control experiences.
          I&apos;ve played a key role in redesigning critical security tools, establishing a scalable design system,
          and aligning cross-functional teams. I also mentor junior designers and help shape the design culture
          of a fast-paced SaaS team.
        </p>
      </Block>

      <Block title="Experience">
        <ol style={{ listStyle: "none", margin: 0, padding: 0 }} className="flex flex-col gap-10">
          {EXPERIENCE.map((r) => (
            <li key={r.company}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 style={{ margin: 0, fontFamily: DISPLAY, fontSize: 21, fontWeight: 600, letterSpacing: "-0.015em", color: "var(--ink)" }}>
                  {r.title} <span style={{ fontWeight: 400, color: "var(--ink-2)" }}>· {r.company}</span>
                </h3>
                <span className="tnum" style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.06em", color: "var(--ink-2)", whiteSpace: "nowrap" }}>{r.years}</span>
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

      <Block title="Selected projects">
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {visibleProjects.map((p) => (
            <li key={p.id} className="py-3" style={{ borderBottom: "1px solid rgba(var(--ink-rgb),0.08)" }}>
              <Link href={p.slug} className="hover-underline" style={{ fontFamily: DISPLAY, fontSize: 16, color: "var(--ink)" }}>{p.title}</Link>
              <span style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.08em", color: "var(--ink-3)" }}> · {p.subtitle} · {p.year}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Tools">
        <ul style={{ listStyle: "none", margin: 0, padding: 0 }} className="flex flex-wrap gap-2">
          {TOOLS.map((t) => (
            <li key={t} style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink)", padding: "7px 14px", borderRadius: 999, border: "1px solid rgba(var(--ink-rgb),0.12)" }}>{t}</li>
          ))}
        </ul>
      </Block>

      <Block title="Volunteering">
        <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: 16, lineHeight: 1.55, color: "var(--ink-2)", maxWidth: "62ch" }}>
          <strong style={{ fontWeight: 600, color: "var(--ink)" }}>Mentor, Uplabs Community · 2022.</strong>{" "}
          Mentored designers, shared best practices and free resources, and contributed design tips and tutorials.
        </p>
      </Block>

      <Block title="Education">
        <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: 16, lineHeight: 1.55, color: "var(--ink-2)" }}>
          <strong style={{ fontWeight: 600, color: "var(--ink)" }}>{EDUCATION.course}</strong> · {EDUCATION.school}, {EDUCATION.place} · <span className="tnum">{EDUCATION.years}</span>
        </p>
      </Block>

      <Block title="Contact">
        <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: 16, lineHeight: 1.8, color: "var(--ink)" }}>
          <Link href={`mailto:${EMAIL}`} className="u-mark">{EMAIL}</Link><br />
          <Link href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="u-mark">linkedin.com/in/kkeyxxvii</Link>
        </p>
      </Block>
    </div>
  );
}
