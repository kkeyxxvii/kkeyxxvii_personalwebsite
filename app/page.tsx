import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Building06Icon, CursorMagicSelection02Icon, Layers01Icon, AiBrain01Icon,
  Search02Icon, HierarchySquare02Icon, UniversalAccessIcon, Target02Icon, Location01Icon,
} from "@hugeicons/core-free-icons";
import { Reveal } from "@/components/Reveal";
import ProjectTile from "@/components/ProjectTile";
import { ContinueReading } from "@/components/Progress";
import { Lines, SectionHead, Band, CountUp, LocalClock, Arrow } from "@/components/Expressive";
import { visibleProjects } from "@/lib/projects";
import { EXPERIENCE, PRINCIPLES, TOOLS } from "@/lib/site";

const MONO    = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";
const DISPLAY = "var(--font-display)";

/* Four, not all: the archive at /work holds the rest. */
const SELECTED = visibleProjects.slice(0, 4);

/* Every number here comes from the résumé or the content model. */
const STATS = [
  { n: 9,  s: "+", label: "Years designing products" },
  { n: 20, s: "+", label: "Projects delivered end to end" },
  { n: visibleProjects.length, s: "", label: "Published case studies" },
  { n: 3,  s: "",  label: "Designers onboarded & mentored" },
];

/* Capabilities, each tied to work that is actually in the portfolio. */
const EXPERTISE = [
  { name: "Product Strategy",       note: "Deciding what the problem is before deciding what the screen is.", icon: Target02Icon, cls: "b-wide b-tall tile--heat", hero: true },
  { name: "Enterprise UX",          note: "Access control, analytics and admin tooling for facility and security teams.", icon: Building06Icon, cls: "" },
  { name: "Interaction Design",     note: "Stepped flows, drag-and-drop, and states that say what happens next.", icon: CursorMagicSelection02Icon, cls: "" },
  { name: "Design Systems",         note: "Shared foundations and components that hold across products.", icon: Layers01Icon, cls: "" },
  { name: "AI-powered Experiences", note: "Agent builders and automations people can trust without a manual.", icon: AiBrain01Icon, cls: "tile--ink" },
  { name: "UX Research",            note: "Audits, usability sessions and support data, read together.", icon: Search02Icon, cls: "" },
  { name: "Design Architecture",    note: "Information architecture that matches how operators already think.", icon: HierarchySquare02Icon, cls: "" },
  { name: "Accessibility",          note: "WCAG 2.1 AA as a starting constraint, not a final check.", icon: UniversalAccessIcon, cls: "b-wide" },
];

export default function Home() {
  return (
    <div>

      {/* ── Hero ────────────────────────────────────────────── */}
      <section aria-labelledby="hero-heading" className="heat-stage grain px-5 md:px-[42px] pt-10 md:pt-16 pb-16 md:pb-24">
        <div className="heat-orb" aria-hidden="true" style={{ right: "-14%", top: "-26%" }} />

        <div className="relative" style={{ zIndex: 1 }}>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-16 rise">
            <p className="kicker flex items-center gap-3" style={{ margin: 0 }}>
              <span className="chip" style={{ padding: "4px 10px" }}>Portfolio ’26</span>
              Senior Product Designer — Enterprise SaaS × AI
            </p>
            <p className="kicker flex items-center gap-2" style={{ margin: 0 }}>
              <span className="live-dot" aria-hidden="true" /> Available for new roles
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-12 items-end">
            <h1 id="hero-heading" className="display lg:col-span-9" style={{ margin: 0, fontSize: "clamp(3rem, 8.6vw, 9.75rem)" }}>
              <Lines
                lines={[
                  <span key="d">Designing</span>,
                  <span key="m" className="lg:pl-[11vw] inline-flex items-center gap-[0.18em]">
                    <b>meaningful</b>
                    <span className="avatar-disc" aria-hidden="true">
                      <Image src="/images/kkeyxxvii_avatar.svg" alt="" width={96} height={96} priority />
                    </span>
                  </span>,
                  <span key="x">digital experiences</span>,
                  <span key="i" className="lg:pl-[6vw] inline-block">at the intersection of</span>,
                  <b key="h" className="heat-text">Human × AI.</b>,
                ]}
              />
            </h1>

            {/* The "now" card breaks the grid on purpose: it is the one
                thing on the first screen that is about today. */}
            <aside aria-label="Right now" className="lg:col-span-3 rise" style={{ "--rise-delay": "520ms" } as CSSProperties}>
              <div className="tile spot float p-6" style={{ "--rot": "-2.5deg" } as CSSProperties}>
                <p className="kicker flex items-center justify-between" style={{ margin: "0 0 18px" }}>
                  <span>Now</span>
                  <span className="flex items-center gap-1"><LocalClock /> IST</span>
                </p>
                <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: 20, lineHeight: 1.3, letterSpacing: "-0.015em", color: "var(--ink)" }}>
                  Senior Product Designer at{" "}
                  <Link href="https://genea.com" target="_blank" rel="noopener noreferrer" className="u-mark" style={{ fontWeight: 600 }}>Genea</Link>,
                  designing access control for enterprise security teams.
                </p>
                <p className="flex items-center gap-2" style={{ margin: "18px 0 0", fontFamily: MONO, fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--ink-3)" }}>
                  <HugeiconsIcon icon={Location01Icon} size={13} strokeWidth={2} aria-hidden="true" /> Ahmedabad, India · Remote-friendly
                </p>
              </div>
            </aside>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-12 mt-14 md:mt-20">
            <div className="lg:col-span-5 rise" style={{ "--rise-delay": "620ms" } as CSSProperties}>
              <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: "clamp(17px, 1.55vw, 21px)", lineHeight: 1.5, color: "var(--ink-2)", maxWidth: "40ch" }}>
                I&apos;m Kartikey Panchal. For 9+ years I&apos;ve turned complex enterprise SaaS —
                access control, analytics, AI agents — into products people can operate with confidence.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link href="#work" className="btn btn--heat" data-magnetic>See the work <Arrow /></Link>
                <Link href="/resume" className="btn btn--ghost" data-magnetic>Résumé</Link>
              </div>
              {/* Returning visitors only: the unfinished study comes first,
                  where attention already is. */}
              <div className="mt-8" style={{ maxWidth: 460 }}><ContinueReading /></div>
            </div>

            <dl className="lg:col-span-6 lg:col-start-7 grid grid-cols-2 gap-x-6 gap-y-8 rise-children" style={{ margin: 0, "--rise-delay": "700ms" } as CSSProperties}>
              {STATS.map((s) => (
                <div key={s.label} style={{ borderTop: "1px solid var(--line-strong)", paddingTop: 14 }}>
                  <dd style={{ margin: 0, fontFamily: DISPLAY, fontSize: "clamp(2.6rem, 5vw, 4.5rem)", fontWeight: 600, letterSpacing: "-0.055em", lineHeight: 0.95, color: "var(--ink)" }}>
                    <CountUp to={s.n} suffix={s.s} />
                  </dd>
                  <dt style={{ marginTop: 8, fontFamily: MONO, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ink-3)" }}>{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── The band: the one diagonal on the page ──────────── */}
      <Band
        items={["Enterprise SaaS", "Product Strategy", "Design Systems", "Human × AI", "Interaction Design", "Accessibility", "UX Research"]}
        ghost={TOOLS.map((t) => t)}
      />

      {/* ── Selected work ───────────────────────────────────── */}
      <section id="work" aria-labelledby="work-heading" className="px-5 md:px-[42px] pt-16 md:pt-24 scroll-mt-20">
        <SectionHead
          num="01"
          id="work-heading"
          kicker={`${visibleProjects.length} case studies · 2020 — 2026`}
          title={<>Selected <b>work</b></>}
          action={<Link href="/work" className="btn btn--ghost" style={{ minHeight: 44, padding: "10px 18px" }} data-magnetic>All work <Arrow size={14} /></Link>}
        />

        <Reveal targets="children" className="grid grid-cols-1 sm:grid-cols-12 gap-x-8 gap-y-20 pt-12">
          {SELECTED.map((project, i) => (
            <ProjectTile
              key={project.id}
              project={project}
              index={i}
              feature={i % 4 === 0 || i % 4 === 3}
              /* 7/5 then 5/7, with the right-hand column dropped so the
                 grid reads as a zigzag rather than a table. */
              className={[
                [0, 3].includes(i % 4) ? "sm:col-span-7" : "sm:col-span-5",
                i % 2 === 1 ? "sm:mt-36" : "",
              ].join(" ")}
            />
          ))}
        </Reveal>
      </section>

      {/* ── Experience ──────────────────────────────────────── */}
      <section aria-labelledby="exp-heading" className="px-5 md:px-[42px] pt-28 md:pt-40">
        <SectionHead
          num="02"
          id="exp-heading"
          kicker="Nine years, four teams"
          title={<>Where I&apos;ve <b>worked</b></>}
          action={<Link href="/resume" className="btn btn--ghost" style={{ minHeight: 44, padding: "10px 18px" }} data-magnetic>Full résumé <Arrow size={14} /></Link>}
        />
        <Reveal as="ol" targets="children" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {EXPERIENCE.slice(0, 4).map((r) => (
            <li key={r.company} className="xp-row">
              <Link
                href="/resume"
                className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-2 items-baseline px-2 md:px-5 py-7 md:py-9"
                aria-label={`${r.title} at ${r.company}, ${r.years} — see résumé`}
              >
                <span className="md:col-span-2 tnum" style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.08em", color: "var(--ink-2)" }}>{r.years}</span>
                <span className="md:col-span-6">
                  <span className="xp-co" style={{ fontFamily: DISPLAY, fontSize: "clamp(2rem, 5.2vw, 4.75rem)", fontWeight: 500, letterSpacing: "-0.045em", lineHeight: 1, color: "var(--ink)" }}>
                    {r.company}
                  </span>
                </span>
                <span className="md:col-span-3" style={{ fontFamily: DISPLAY, fontSize: 16, color: "var(--ink-2)" }}>{r.title}</span>
                <span className="hidden md:flex md:col-span-1 justify-end" style={{ color: "var(--ink)" }}><Arrow size={22} /></span>
              </Link>
            </li>
          ))}
        </Reveal>
        <div style={{ borderTop: "1px solid var(--line)" }} />
      </section>

      {/* ── Expertise: bento ────────────────────────────────── */}
      <section aria-labelledby="expertise-heading" className="px-5 md:px-[42px] pt-28 md:pt-40">
        <SectionHead num="03" id="expertise-heading" kicker="Eight disciplines, one practice" title={<>What I <b>bring</b></>} />
        <Reveal as="ul" targets="children" className="bento pt-12" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {EXPERTISE.map((e, i) => (
            <li key={e.name} className={`tile spot tile--lift p-7 flex flex-col justify-between gap-10 ${e.cls}`} style={{ minHeight: 210 }}>
              <div className="flex items-start justify-between gap-4">
                <span className="icon-disc"><HugeiconsIcon icon={e.icon} size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                <span className="tnum" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.14em", opacity: 0.7 }}>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <h3 style={{
                  margin: 0, fontFamily: DISPLAY, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1,
                  fontSize: e.hero ? "clamp(2.4rem, 4.6vw, 4.5rem)" : 24,
                }}>
                  {e.name}
                </h3>
                <p style={{ margin: "12px 0 0", fontFamily: DISPLAY, fontSize: e.hero ? 19 : 15, lineHeight: 1.45, opacity: e.cls.includes("tile--") ? 0.86 : 1, color: e.cls.includes("tile--") ? "inherit" : "var(--ink-2)", maxWidth: "34ch" }}>
                  {e.note}
                </p>
              </div>
            </li>
          ))}
        </Reveal>
      </section>

      {/* ── Philosophy ──────────────────────────────────────── */}
      <section aria-labelledby="philosophy-heading" className="px-5 md:px-[42px] pt-28 md:pt-40">
        <SectionHead num="04" kicker="Design philosophy" title={<>How I <b>work</b></>} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-14 pt-14">
          <div className="lg:col-span-7">
            <p
              id="philosophy-heading"
              role="heading"
              aria-level={2}
              className="display lg:sticky lg:top-28"
              style={{ margin: 0, fontSize: "var(--display-xl)", maxWidth: "11ch" }}
            >
              Good design makes complexity feel <b className="heat-text">simple.</b>
            </p>
          </div>
          <Reveal as="ol" targets="children" className="lg:col-span-5" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {PRINCIPLES.map((p, i) => (
              <li key={p} className="principle flex items-baseline gap-5 py-6" style={{ borderTop: "1px solid var(--line)" }}>
                <span className="tnum principle__n" style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.12em" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{ fontFamily: DISPLAY, fontSize: "clamp(20px, 2vw, 28px)", fontWeight: 500, letterSpacing: "-0.025em", lineHeight: 1.15, color: "var(--ink)" }}>{p}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

    </div>
  );
}
