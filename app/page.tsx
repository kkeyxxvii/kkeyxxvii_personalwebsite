"use client";

import Link from "next/link";
import Image from "next/image";
import { Rise, Reveal } from "@/components/Reveal";
import ProjectTile from "@/components/ProjectTile";
import { visibleProjects } from "@/lib/projects";
import { EXPERIENCE, PRINCIPLES } from "@/lib/site";

const MONO    = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";
const DISPLAY = "var(--font-bdo), var(--font-inter), system-ui, sans-serif";

/* Four, not all: the archive at /work holds the rest. */
const SELECTED = visibleProjects.slice(0, 4);

/* Capabilities, each tied to work that is actually in the portfolio. */
const EXPERTISE: { name: string; note: string }[] = [
  { name: "Product Strategy",       note: "Deciding what the problem is before deciding what the screen is." },
  { name: "Enterprise UX",          note: "Access control, analytics and admin tooling for facility and security teams." },
  { name: "Interaction Design",     note: "Stepped flows, drag-and-drop, and states that say what will happen next." },
  { name: "Design Systems",         note: "Shared foundations and components that hold across products." },
  { name: "AI-powered Experiences", note: "Agent builders and automations people can trust without reading a manual." },
  { name: "UX Research",            note: "Audits, usability sessions and support data, read together." },
  { name: "Design Architecture",    note: "Information architecture that matches how operators already think." },
  { name: "Accessibility",          note: "WCAG 2.1 AA as a starting constraint, not a final check." },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <h2
      style={{
        margin: 0, fontFamily: MONO, fontSize: 11, fontWeight: 400, color: "var(--ink)",
        letterSpacing: "0.16em", textTransform: "uppercase", whiteSpace: "nowrap",
      }}
    >
      {children}
    </h2>
  );
}

const SECTION = "px-5 md:px-[42px] pt-20 md:pt-28";
const RULE = { borderBottom: "1px solid rgba(var(--ink-rgb),0.08)", paddingBottom: 14 } as const;

export default function Home() {
  return (
    <div>

      {/* ── Hero ────────────────────────────────────────────── */}
      <div className="px-5 md:px-[42px] pt-14 md:pt-[88px] pb-9 md:pb-12">
        {/* Staggers in scan order: avatar, role line, proof line, history */}
        <Rise targets="children" className="flex flex-col items-center text-center">
          {/* Avatar */}
          <div style={{ flexShrink: 0, lineHeight: 0, marginBottom: 20 }}>
            <Image
              src="/images/kkeyxxvii_avatar.svg"
              alt="Kartikey Panchal"
              width={48}
              height={48}
              className="theme-invert"
              style={{ width: 48, height: 48, objectFit: "contain", display: "block" }}
              priority
            />
          </div>

          <h1
            className="mb-6"
            style={{
              fontFamily:    DISPLAY,
              fontSize:      "clamp(2rem, 6.2vw, 4.5rem)",
              fontWeight:    300,
              lineHeight:    1.04,
              letterSpacing: "-0.035em",
              color:         "var(--ink)",
              maxWidth:      "min(1040px, 100%)",
            }}
          >
            Designing meaningful digital experiences at the intersection of{" "}
            <em className="not-italic u-mark" style={{ fontWeight: 600 }}>Human × AI</em>.
          </h1>

          {/* Role, level and years stay in the first screen: this is the line a
              reviewer matches against the job title. */}
          <p
            style={{
              margin:     "0 0 22px",
              fontFamily: DISPLAY,
              fontSize:   "clamp(15px, 1.5vw, 19px)",
              fontWeight: 400,
              lineHeight: 1.5,
              color:      "var(--ink-2)",
              maxWidth:   "min(640px, 100%)",
            }}
          >
            I&apos;m Kartikey Panchal, a{" "}
            <strong style={{ fontWeight: 600, color: "var(--ink)" }}>Senior Product Designer</strong>{" "}
            with 9+ years of experience transforming complex enterprise SaaS products into
            intuitive, scalable experiences. Currently at{" "}
            <Link
              href="https://genea.com"
              target="_blank"
              rel="noopener noreferrer"
              className="u-mark-soft"
              style={{ color: "var(--ink)" }}
            >
              Genea
            </Link>.
          </p>

          <ul
            aria-label="Focus areas"
            className="flex flex-wrap items-center justify-center gap-2"
            style={{ listStyle: "none", padding: 0, margin: "0 0 26px" }}
          >
            {["Enterprise SaaS", "Product Strategy", "Design Systems", "Human × AI"].map((t) => (
              <li
                key={t}
                style={{
                  fontFamily:    MONO,
                  fontSize:      11,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color:         "var(--ink)",
                  padding:       "7px 14px",
                  borderRadius:  999,
                  border:        "1px solid rgba(var(--ink-rgb),0.12)",
                }}
              >
                {t}
              </li>
            ))}
          </ul>

          {/* Experience pills — compact centered row */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {[
              { year: "2022 — Now",  company: "Genea",          url: "https://genea.com"  },
              { year: "2020 — 2022", company: "Ripple Design",   url: "#"                  },
              { year: "2018 — 2020", company: "TriCore InfoTech", url: "#"                 },
              { year: "2017 — 2018", company: "DesignNBuy",      url: "#"                  },
            ].map((exp, i) => {
              const meta = { fontFamily: MONO, fontSize: 11, letterSpacing: "0.06em" } as const;
              return (
                <span key={i} className="flex items-baseline gap-2 py-1">
                  <span style={{ ...meta, color: "var(--ink-4)" }}>{exp.year}</span>
                  {/* Only Genea has somewhere to go. The rest were links to "#" —
                      focusable, announced as links, and leading nowhere. */}
                  {exp.url === "#" ? (
                    <span style={{ ...meta, color: "var(--ink-2)" }}>{exp.company}</span>
                  ) : (
                    <Link
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-underline transition-colors duration-300"
                      style={{ ...meta, color: "var(--ink-2)", padding: "6px 0" }}
                    >
                      {exp.company}
                    </Link>
                  )}
                </span>
              );
            })}
          </div>

          <a href="#work" className="scroll-cue" aria-label="Scroll to selected work">
            <span>Scroll</span>
            <span className="scroll-cue__line" aria-hidden="true" />
          </a>
        </Rise>
      </div>


      {/* ── Selected work ───────────────────────────────────── */}
      <section id="work" aria-labelledby="work-heading" className="px-5 md:px-[42px] scroll-mt-20">
        <div className="flex items-center justify-between gap-4" style={RULE}>
          <span id="work-heading"><Eyebrow>Selected Work</Eyebrow></span>
          <Link href="/work" className="contact-btn" style={{ minHeight: 34, padding: "7px 14px" }}>
            All work · {visibleProjects.length}
          </Link>
        </div>

        <Reveal targets="children" className="grid grid-cols-1 sm:grid-cols-12 gap-x-6 gap-y-14 pt-4">
          {SELECTED.map((project, i) => (
            <ProjectTile
              key={project.id}
              project={project}
              index={i}
              /* Rows alternate 7/5 and 5/7; every frame stays 4:3. */
              className={[0, 3].includes(i % 4) ? "sm:col-span-7" : "sm:col-span-5"}
            />
          ))}
        </Reveal>
      </section>

      {/* ── Experience ──────────────────────────────────────── */}
      <section aria-labelledby="exp-heading" className={SECTION}>
        <div style={RULE}><span id="exp-heading"><Eyebrow>Experience</Eyebrow></span></div>
        <Reveal as="ol" targets="children" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {EXPERIENCE.slice(0, 4).map((r) => (
            <li
              key={r.company}
              className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-1 py-6"
              style={{ borderBottom: "1px solid rgba(var(--ink-rgb),0.08)" }}
            >
              <span className="md:col-span-3" style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.06em", color: "var(--ink-2)", paddingTop: 6 }}>
                {r.years}
              </span>
              <span className="md:col-span-5" style={{ fontFamily: DISPLAY, fontSize: "clamp(1.25rem, 2.4vw, 2rem)", fontWeight: 500, letterSpacing: "-0.02em", color: "var(--ink)", lineHeight: 1.15 }}>
                {r.company}
              </span>
              <span className="md:col-span-4" style={{ fontFamily: DISPLAY, fontSize: 15, color: "var(--ink-2)", paddingTop: 6 }}>
                {r.title}
              </span>
            </li>
          ))}
        </Reveal>
        <p style={{ margin: "18px 0 0" }}>
          <Link href="/resume" className="u-mark" style={{ fontFamily: DISPLAY, fontSize: 15, color: "var(--ink)" }}>
            Full résumé
          </Link>
        </p>
      </section>

      {/* ── Expertise ───────────────────────────────────────── */}
      <section aria-labelledby="expertise-heading" className={SECTION}>
        <div style={RULE}><span id="expertise-heading"><Eyebrow>Expertise</Eyebrow></span></div>
        <Reveal as="ul" targets="children" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {EXPERTISE.map((e, i) => (
            <li key={e.name} className="py-6" style={{ borderBottom: "1px solid rgba(var(--ink-rgb),0.08)" }}>
              <span className="tnum" style={{ display: "block", fontFamily: MONO, fontSize: 10, letterSpacing: "0.14em", color: "var(--ink-3)", marginBottom: 12 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 style={{ margin: 0, fontFamily: DISPLAY, fontSize: 19, fontWeight: 600, letterSpacing: "-0.015em", color: "var(--ink)" }}>
                {e.name}
              </h3>
              <p style={{ margin: "8px 0 0", fontFamily: DISPLAY, fontSize: 14, lineHeight: 1.5, color: "var(--ink-2)", maxWidth: "32ch" }}>
                {e.note}
              </p>
            </li>
          ))}
        </Reveal>
      </section>

      {/* ── Philosophy ──────────────────────────────────────── */}
      <section aria-labelledby="philosophy-heading" className={`${SECTION} pb-24 md:pb-32`}>
        <div style={RULE}><Eyebrow>Design Philosophy</Eyebrow></div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-10 pt-10">
          <p
            id="philosophy-heading"
            role="heading"
            aria-level={2}
            className="md:col-span-7"
            style={{ margin: 0, fontFamily: DISPLAY, fontSize: "clamp(1.9rem, 4.6vw, 3.5rem)", fontWeight: 300, lineHeight: 1.06, letterSpacing: "-0.032em", color: "var(--ink)", maxWidth: "14ch" }}
          >
            Good design makes complexity feel <span style={{ fontWeight: 600 }}>simple.</span>
          </p>
          <Reveal as="ol" targets="children" className="md:col-span-5" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {PRINCIPLES.map((p, i) => (
              <li key={p} className="flex items-baseline gap-4 py-3" style={{ borderBottom: "1px solid rgba(var(--ink-rgb),0.08)" }}>
                <span className="tnum" style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.14em", color: "var(--ink-3)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{ fontFamily: DISPLAY, fontSize: 17, color: "var(--ink)" }}>{p}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

    </div>
  );
}
