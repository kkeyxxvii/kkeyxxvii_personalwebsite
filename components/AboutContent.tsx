"use client";

import Link from "next/link";
import Image from "next/image";
import { Rise, Reveal } from "@/components/Reveal";
import { PRINCIPLES, TOOLS } from "@/lib/site";

/* ─── Data ──────────────────────────────────────────────── */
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
const MONO = "font-[family-name:var(--font-ibm-mono,var(--font-geist-mono),monospace)]";

/** Thin hairline between sections */
const DIVIDER = "border-t border-[rgba(var(--ink-rgb),0.07)]";

/* ─── Section label ─────────────────────────────────────── */
function SectionLabel({ children }: { children: string }) {
  return (
    <p className={`text-[11px] tracking-[0.14em] uppercase text-[color:var(--ink-3)] mb-6 ${MONO}`}>
      {children}
    </p>
  );
}

/* ══════════════════════════════════════════════════════════ */
export default function AboutContent() {
  return (
    /** Outer page wrapper — sets horizontal rhythm */
    <div className="px-6 md:px-10">

      {/** ── Max-width container — centres all content ── */}
      <div className="max-w-2xl">

        {/* ════════════════════════════════════════════
            § HERO
        ════════════════════════════════════════════ */}
        <section aria-labelledby="about-headline">
          <Rise className="pt-24 pb-3">
            <h1
              id="about-headline"
              className="text-[clamp(1.75rem,3.5vw,3.25rem)] leading-[1.15] font-normal text-[color:var(--ink)] font-[family-name:var(--font-geist-sans)]"
            >
              Curiosity drives the work. <span style={{ fontWeight: 600 }}>Clarity drives the design.</span>
            </h1>
          </Rise>

          <Rise className="pb-14" delay={120}>
            <p className="text-sm text-[color:var(--ink-2)] leading-relaxed mb-3">
              Senior Product Designer, 9 years in enterprise SaaS and security. Currently at <strong className="font-medium text-[color:var(--ink)]">Genea</strong>, designing
              access control software trusted by enterprise teams across North America.
              Previously Ripple Design, TriCore InfoTech, DesignNBuy.
            </p>
            <p className={`text-xs tracking-[0.14em] uppercase text-[color:var(--ink-3)] ${MONO}`}>
              Ahmedabad, India · GMT+5:30 · open to remote
            </p>
          </Rise>
        </section>

        {/* ════════════════════════════════════════════
            § ABOUT
        ════════════════════════════════════════════ */}
        <section aria-label="About Kartikey" className={`${DIVIDER} py-14`}>
          <SectionLabel>About</SectionLabel>
          <Reveal targets="children" className="space-y-4">
              <p className="text-sm text-[color:var(--ink-2)] leading-relaxed">
                Senior Product Designer at{" "}
                <strong className="font-medium text-[color:var(--ink)]">Genea</strong>,
                building access control and security products trusted by enterprise teams across North America.
              </p>
              <p className="text-sm text-[color:var(--ink-2)] leading-relaxed">
                Over the last 9+ years, I&apos;ve evolved from graphic design to UX, product design, and systems
                thinking — helping transform complex workflows into experiences that feel simple, intuitive, and scalable.
              </p>
              <p className="text-sm text-[color:var(--ink-2)] leading-relaxed">
                I take high-stakes operational workflows — access control, compliance, analytics — and make them
                safe to run at speed. Recent work cut misconfiguration errors 62%, support tickets 34%, and
                delete misclicks 90%.
              </p>
              <p className="text-sm text-[color:var(--ink-2)] leading-relaxed">
                Looking for senior and staff product design roles at AI-forward product companies —
                ideally enterprise SaaS, security, or developer tooling.
              </p>

          </Reveal>
        </section>

        {/* ════════════════════════════════════════════
            § WHERE I'VE WORKED
        ════════════════════════════════════════════ */}
        <Reveal>
          <section aria-label="Experience" className={`${DIVIDER} py-14`}>
            <SectionLabel>Where I&apos;ve Worked</SectionLabel>
            <div className="flex flex-col gap-4">
              {TIMELINE.map(({ date, org, role }) => (
                <div
                  key={org}
                  className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 pb-3"
                  style={{ borderBottom: "1px solid rgba(var(--ink-rgb),0.07)" }}
                >
                  <span className={`text-[12px] uppercase text-[color:var(--ink-3)] shrink-0 ${MONO}`}>{date}</span>
                  <p className="text-[15px] font-light text-[color:var(--ink)] leading-snug">
                    {org} <span className="text-[color:var(--ink-3)]">/ {role}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* ════════════════════════════════════════════
            § AT A GLANCE
        ════════════════════════════════════════════ */}
        <Reveal>
          <section aria-label="At a Glance" className={`${DIVIDER} py-14`}>
            <SectionLabel>At a Glance</SectionLabel>
            <div className="flex flex-wrap gap-2">
              {GLANCE_BADGES.map((badge) => (
                <span
                  key={badge}
                  className={`text-[12px] text-[color:var(--ink-2)] font-light px-3 py-1.5 rounded-full ${MONO}`}
                  style={{
                    border:     "0.5px solid rgba(var(--ink-rgb),0.12)",
                    background: "var(--surface-2)",
                    letterSpacing: "0.01em",
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </section>
        </Reveal>

        {/* ════════════════════════════════════════════
            § FOCUS
        ════════════════════════════════════════════ */}
        <Reveal>
          <section aria-label="Focus areas" className={`${DIVIDER} py-14`}>
            <SectionLabel>Focus</SectionLabel>
            <div className="flex flex-col gap-5">
              {CAPABILITIES.map(({ label, sub }) => (
                <div key={label}>
                  <p className={`text-[11px] tracking-[0.1em] uppercase text-[color:var(--ink)] font-medium mb-1 ${MONO}`}>
                    {label}
                  </p>
                  <p className="text-[13px] text-[color:var(--ink-3)] font-light leading-relaxed">{sub}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* ════════════════════════════════════════════
            § KNOWN FOR
        ════════════════════════════════════════════ */}
        <Reveal>
          <section aria-label="Known For" className={`${DIVIDER} py-14`}>
            <SectionLabel>Known For</SectionLabel>
            <div className="flex flex-col gap-3">
              {KNOWN_FOR.map((item, i) => (
                <div key={item} className="flex items-start gap-3">
                  <span className={`text-[10px] text-[color:var(--ink-4)] pt-[3px] shrink-0 tabular-nums ${MONO}`}>
                    0{i + 1}
                  </span>
                  <span className="text-[14px] text-[color:var(--ink-2)] font-light leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* ════════════════════════════════════════════
            § PRINCIPLES + TOOLS
        ════════════════════════════════════════════ */}
        <Reveal>
          <section aria-label="Design principles" className={`${DIVIDER} py-14`}>
            <SectionLabel>Design Principles</SectionLabel>
            <ol className="flex flex-col gap-3">
              {PRINCIPLES.map((item, i) => (
                <li key={item} className="flex items-start gap-3">
                  <span className={`text-[10px] text-[color:var(--ink-3)] pt-[3px] shrink-0 tabular-nums ${MONO}`}>0{i + 1}</span>
                  <span className="text-[15px] text-[color:var(--ink)] leading-snug">{item}</span>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        <Reveal>
          <section aria-label="Tools" className={`${DIVIDER} py-14`}>
            <SectionLabel>Tools</SectionLabel>
            <ul className="flex flex-wrap gap-2">
              {TOOLS.map((t) => (
                <li key={t} className={`text-[12px] text-[color:var(--ink)] px-3 py-1.5 rounded-full ${MONO}`} style={{ border: "1px solid rgba(var(--ink-rgb),0.12)" }}>
                  {t}
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* ════════════════════════════════════════════
            § SIDE PROJECTS
        ════════════════════════════════════════════ */}
        <Reveal>
          <section aria-label="Side Projects" className={`${DIVIDER} py-14`}>
            <SectionLabel>Side Projects</SectionLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SIDE_PROJECTS.map(({ name, desc }) => (
                <div
                  key={name}
                  className="px-4 py-3.5 rounded-xl"
                  style={{ border: "0.5px solid rgba(var(--ink-rgb),0.10)", background: "var(--surface-2)" }}
                >
                  <p className="text-[13px] font-medium text-[color:var(--ink)] mb-1">{name}</p>
                  <p className="text-[12px] text-[color:var(--ink-3)] font-light leading-snug">{desc}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

      </div>{/* /max-w container */}

      {/* ════════════════════════════════════════════
          § PHOTO GALLERY  (full-bleed, outside container)
      ════════════════════════════════════════════ */}
      <Reveal>
        <section aria-label="Photos" className={`${DIVIDER} py-14`}>
          <div className="max-w-2xl mb-6">
            <SectionLabel>Photos</SectionLabel>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-6 px-6 md:-mx-10 md:px-10">
            {aboutImages.map((img, i) => (
              <div
                key={i}
                className="relative shrink-0 w-[200px] h-[240px] rounded-lg overflow-hidden bg-[var(--surface-2)]"
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="200px" />
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ════════════════════════════════════════════
          § CONTACT
      ════════════════════════════════════════════ */}
      <div className="max-w-2xl">
        <Reveal>
          <section aria-label="Contact" className={`${DIVIDER} py-14 pb-24`}>
            <SectionLabel>Contact</SectionLabel>
            <p className="text-sm text-[color:var(--ink-2)] leading-relaxed mb-3">
              Open to senior and staff design roles at product-led, AI-forward companies.
              Based in Ahmedabad, India (GMT+5:30), open to remote.
            </p>
            <div className="flex flex-col gap-1">
              <Link
                href="mailto:kkeyxxvii@gmail.com"
                className="text-sm underline underline-offset-2 font-medium text-[color:var(--ink)] hover:text-[#FF2929] transition-colors w-fit"
              >
                kkeyxxvii@gmail.com
              </Link>
              <Link
                href="https://www.linkedin.com/in/kkeyxxvii"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm underline underline-offset-2 font-medium text-[color:var(--ink)] hover:text-[#FF2929] transition-colors w-fit"
              >
                linkedin.com/in/kkeyxxvii
              </Link>
            </div>
          </section>
        </Reveal>
      </div>

    </div>
  );
}
