"use client";

import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { CursorMagicSelection02Icon, HierarchySquare02Icon, AiBrain01Icon, DashboardSquare02Icon } from "@hugeicons/core-free-icons";
import { Reveal } from "@/components/Reveal";
import { PageHero, SectionHead, Band, Arrow } from "@/components/Expressive";
import { PRINCIPLES, TOOLS } from "@/lib/site";
import SectionRail from "@/components/SectionRail";

/* ─── Data ──────────────────────────────────────────────── */
const ABOUT_SECTIONS = [
  { n: "01", id: "story-heading",  label: "Story" },
  { n: "02", id: "focus-heading",  label: "Focus" },
  { n: "03", id: "known-heading",  label: "Known for" },
  { n: "04", id: "worked-heading", label: "Experience" },
  { n: "05", id: "side-heading",   label: "After hours" },
];

const aboutImages = [
  { src: "/about/about1.png", alt: "About image 1" },
  { src: "/about/about2.png", alt: "About image 2" },
  { src: "/about/about3.png", alt: "About image 3" },
  { src: "/about/about4.png", alt: "About image 4" },
  { src: "/about/about6.png", alt: "About image 5" },
  { src: "/about/about7.png", alt: "About image 6" },
];

const GLANCE_BADGES = [
  "9+ Years Experience",
  "Senior Product Designer @ Genea",
  "Enterprise SaaS · Security · Fintech",
  "Design Systems Advocate",
  "Human × AI Explorer",
  "Builder of Internal Design Tools",
];

const CAPABILITIES = [
  {
    label: "UX Craft",
    sub:   "Interaction Design · Design Systems · Accessibility",
  },
  {
    label: "Systems Thinking",
    sub:   "Enterprise SaaS · Information Architecture · Product Strategy",
  },
  {
    label: "Human × AI",
    sub:   "Prompt Design · AI Workflows · Internal Tools",
  },
  {
    label: "Design Operations",
    sub:   "Process Improvement · Collaboration · Scalability",
  },
];

/* Where I've worked — reviewers look for company names 81% of the time. */
const TIMELINE = [
  { date: "2022 — Now",  org: "Genea",            role: "Senior Product Designer" },
  { date: "2020 — 2022", org: "Ripple Design",    role: "Senior UI/UX Designer"   },
  { date: "2018 — 2020", org: "TriCore InfoTech", role: "UI / UX Designer"        },
  { date: "2017 — 2018", org: "DesignNBuy",       role: "Graphic Designer"        },
];

const KNOWN_FOR = [
  "Simplifying complex enterprise workflows",
  "Building scalable design systems",
  "Bridging design and engineering",
  "Improving design operations",
  "Shipping practical AI-powered solutions",
  "Turning ambiguity into direction",
];

const SIDE_PROJECTS = [
  { name: "Panorama",                desc: "Life visualization — Figma Make-a-thon 2026"      },
  { name: "Bloom & Bond",            desc: "Pregnancy wellness PWA — React + Tailwind"         },
  { name: "AI Design Experiments",   desc: "Prototyping AI-native interfaces with Claude"      },
  { name: "Internal Workflow Tools", desc: "Design operations & team productivity"             },
];

/* ─── Style constants ───────────────────────────────────── */
const DISPLAY = "var(--font-display)";
const MONO    = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";
const CAP_ICONS = [CursorMagicSelection02Icon, HierarchySquare02Icon, AiBrain01Icon, DashboardSquare02Icon];
const TILTS = [-4, 3, -2, 5, -3, 2];
const SEC = "px-5 md:px-[42px] pt-24 md:pt-36";

/* ══════════════════════════════════════════════════════════ */
export default function AboutContent() {
  return (
    <div>
      <PageHero
        index="03"
        id="about-headline"
        label="About · Senior Product Designer"
        size="xl"
        orb="left"
        lines={[
          <span key="a">Curiosity drives</span>,
          <span key="b" className="lg:pl-[8vw] inline-block">the work.</span>,
          <b key="c">Clarity drives</b>,
          <b key="d" className="heat-text lg:pl-[8vw] inline-block">the design.</b>,
        ]}
        aside={
          <figure className="tile spot float overflow-hidden" style={{ margin: 0, padding: 10, "--rot": "3deg" } as CSSProperties}>
            <div className="relative w-full overflow-hidden" style={{ aspectRatio: "4 / 5", borderRadius: 20 }}>
              <Image src={aboutImages[0].src} alt="Kartikey Panchal" fill className="object-cover" sizes="(min-width: 1024px) 22vw, 90vw" priority />
            </div>
            <figcaption className="kicker flex items-center justify-between" style={{ padding: "12px 6px 4px" }}>
              <span>Ahmedabad, IN</span><span>GMT+5:30</span>
            </figcaption>
          </figure>
        }
        lede={
          <>
            Senior Product Designer, 9 years in enterprise SaaS and security. Currently at{" "}
            <strong style={{ fontWeight: 600, color: "var(--ink)" }}>Genea</strong>, designing access control software
            trusted by enterprise teams across North America. Previously Ripple Design, TriCore InfoTech, DesignNBuy.
          </>
        }
      />

      {/* ── Photo strip: off-axis, straightens under the pointer ── */}
      <section aria-label="Photos" className="photo-strip">
        <div className="flex gap-6 overflow-x-auto px-5 md:px-[42px] py-10" style={{ scrollbarWidth: "none" }}>
          {aboutImages.slice(1).map((img, i) => (
            <div
              key={img.src}
              className="photo-card relative shrink-0 overflow-hidden"
              style={{ width: "clamp(200px, 22vw, 300px)", aspectRatio: "4 / 5", "--tilt": `${TILTS[i % TILTS.length]}deg` } as CSSProperties}
            >
              <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="300px" />
            </div>
          ))}
        </div>
      </section>

      {/* Contextual toolbar: follows the reader through the long page */}
      <SectionRail label="About sections" items={ABOUT_SECTIONS} className="ctx-toolbar--inset" />

      {/* ── Story ─────────────────────────────────────────── */}
      <section aria-labelledby="story-heading" className={SEC}>
        <SectionHead num="01" id="story-heading" kicker="The story" title={<>From graphics to <b>systems</b></>} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-10 pt-14">
          <p className="display lg:col-span-7" style={{ margin: 0, fontSize: "var(--display-m)", lineHeight: 1.18, letterSpacing: "-0.03em", maxWidth: "24ch" }}>
            I take high-stakes operational workflows — access control, compliance, analytics — and make them{" "}
            <b className="heat-text">safe to run at speed.</b>
          </p>
          <Reveal targets="children" className="lg:col-span-5 flex flex-col gap-5" style={{ fontFamily: DISPLAY, fontSize: 17, lineHeight: 1.6, color: "var(--ink-2)" }}>
            <p style={{ margin: 0 }}>
              Over the last 9+ years, I&apos;ve evolved from graphic design to UX, product design, and systems
              thinking — helping transform complex workflows into experiences that feel simple, intuitive, and scalable.
            </p>
            <p style={{ margin: 0 }}>
              Recent work cut misconfiguration errors 62%, support tickets 34%, and delete misclicks 90%.
            </p>
            <p style={{ margin: 0 }}>
              Looking for senior and staff product design roles at AI-forward product companies —
              ideally enterprise SaaS, security, or developer tooling.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── At a glance, as the band ───────────────────────── */}
      <div className="pt-16 md:pt-24">
        <Band items={GLANCE_BADGES} ghost={KNOWN_FOR} />
      </div>

      {/* ── Focus: bento ──────────────────────────────────── */}
      <section aria-labelledby="focus-heading" className={SEC}>
        <SectionHead num="02" id="focus-heading" kicker="Focus" title={<>Where I go <b>deep</b></>} />
        <Reveal as="ul" targets="children" className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-12" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {CAPABILITIES.map(({ label, sub }, i) => (
            <li key={label} className={`tile spot tile--lift p-8 flex flex-col gap-12 ${i === 2 ? "tile--heat" : ""}`} style={{ minHeight: 230 }}>
              <div className="flex items-start justify-between">
                <span className="icon-disc"><HugeiconsIcon icon={CAP_ICONS[i]} size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                <span className="tnum" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.14em", opacity: 0.7 }}>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <h3 style={{ margin: 0, fontFamily: DISPLAY, fontSize: "clamp(1.8rem, 3vw, 2.6rem)", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1 }}>{label}</h3>
                <p style={{ margin: "12px 0 0", fontFamily: DISPLAY, fontSize: 15, lineHeight: 1.5, color: i === 2 ? "inherit" : "var(--ink-2)", opacity: i === 2 ? 0.86 : 1 }}>{sub}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </section>

      {/* ── Known for + principles ───────────────────────── */}
      <section aria-labelledby="known-heading" className={SEC}>
        <SectionHead num="03" id="known-heading" kicker="Known for, and how" title={<>What people <b>count on</b></>} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-14 pt-12">
          {[{ t: "Known for", list: KNOWN_FOR }, { t: "Design principles", list: PRINCIPLES }].map(({ t, list }) => (
            <div key={t}>
              <h3 className="kicker" style={{ margin: "0 0 10px" }}>{t}</h3>
              <Reveal as="ol" targets="children" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                {list.map((item, i) => (
                  <li key={item} className="principle flex items-baseline gap-5 py-5" style={{ borderTop: "1px solid var(--line)" }}>
                    <span className="tnum principle__n" style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.12em" }}>{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ fontFamily: DISPLAY, fontSize: "clamp(19px, 1.7vw, 24px)", fontWeight: 500, letterSpacing: "-0.022em", lineHeight: 1.2, color: "var(--ink)" }}>{item}</span>
                  </li>
                ))}
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* ── Where I've worked ────────────────────────────── */}
      <section aria-labelledby="worked-heading" className={SEC}>
        <SectionHead
          num="04" id="worked-heading" kicker="Experience" title={<>Where I&apos;ve <b>worked</b></>}
          action={<Link href="/resume" className="btn btn--ghost" style={{ minHeight: 44, padding: "10px 18px" }} data-magnetic>Full résumé <Arrow size={14} /></Link>}
        />
        <Reveal as="ol" targets="children" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {TIMELINE.map(({ date, org, role }) => (
            <li key={org} className="xp-row">
              <Link href="/resume" className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-1 items-baseline px-2 md:px-5 py-6" aria-label={`${role} at ${org}, ${date} — see résumé`}>
                <span className="md:col-span-2 tnum" style={{ fontFamily: MONO, fontSize: 12, letterSpacing: "0.08em", color: "var(--ink-2)" }}>{date}</span>
                <span className="md:col-span-6"><span className="xp-co" style={{ fontFamily: DISPLAY, fontSize: "clamp(1.8rem, 3.8vw, 3.4rem)", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1, color: "var(--ink)" }}>{org}</span></span>
                <span className="md:col-span-4" style={{ fontFamily: DISPLAY, fontSize: 16, color: "var(--ink-2)" }}>{role}</span>
              </Link>
            </li>
          ))}
        </Reveal>
        <div style={{ borderTop: "1px solid var(--line)" }} />
      </section>

      {/* ── Tools + side projects ────────────────────────── */}
      <section aria-labelledby="side-heading" className={`${SEC} pb-8`}>
        <SectionHead num="05" id="side-heading" kicker="After hours" title={<>Side projects &amp; <b>tools</b></>} />
        <Reveal as="ul" targets="children" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-12" style={{ listStyle: "none", margin: 0, padding: 0 }}>
          {SIDE_PROJECTS.map(({ name, desc }, i) => (
            <li key={name} className={`tile spot tile--lift p-7 flex flex-col justify-between gap-10 ${i === 0 ? "tile--ink" : ""}`} style={{ minHeight: 220 }}>
              <span className="tnum" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: "0.14em", opacity: 0.7 }}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 style={{ margin: 0, fontFamily: DISPLAY, fontSize: 24, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.05 }}>{name}</h3>
                <p style={{ margin: "10px 0 0", fontFamily: DISPLAY, fontSize: 14.5, lineHeight: 1.45, color: i === 0 ? "inherit" : "var(--ink-2)", opacity: i === 0 ? 0.78 : 1 }}>{desc}</p>
              </div>
            </li>
          ))}
        </Reveal>
        <ul className="flex flex-wrap gap-3 pt-10" style={{ listStyle: "none", margin: 0, padding: 0 }} aria-label="Tools">
          {TOOLS.map((t) => (
            <li key={t} className="tile tile--lift" style={{ fontFamily: DISPLAY, fontSize: 17, fontWeight: 500, letterSpacing: "-0.02em", color: "var(--ink)", padding: "12px 20px", borderRadius: 999 }}>{t}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
