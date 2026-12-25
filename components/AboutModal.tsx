"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "@/lib/motion";
import { useEffect, useState } from "react";
import { useChatContext } from "./ChatContext";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, ArrowExpand01Icon, ArrowShrink01Icon, ArrowUpRight01Icon } from "@hugeicons/core-free-icons";

/* About — same system as the rest of the site: golden columns,
   hairline rules, Geist display + mono labels, square outline
   controls, one easing curve. Styles live in editorial.css (.abt*). */

const EASE: number[] = [0.22, 1, 0.36, 1];

const TIMELINE = [
  { date: "2022 — Now",  org: "Genea",                      role: "Senior Product Designer II" },
  { date: "2020 — 2022", org: "Ripple Design",              role: "Senior UI/UX Designer" },
  { date: "2018 — 2020", org: "TriCore InfoTech",           role: "UI / UX Designer" },
  { date: "2017 — 2018", org: "DesignNBuy",                 role: "Graphic Designer" },
  { date: "2016 — 2017", org: "Mangalam IT",                role: "Associate" },
  { date: "2012 — 2015", org: "Gujarat Technological Uni.", role: "Computer Engineering", edu: true },
];

const BIO = [
  "Senior Product Designer II, 9 years in enterprise SaaS and security.",
  "At Genea since 2022, designing access control software trusted by enterprise teams across North America. Previously Ripple Design, TriCore InfoTech, DesignNBuy.",
  "I take high-stakes operational workflows — access control, compliance, analytics — and make them safe to run at speed. Recent work cut misconfiguration errors 62% and support tickets 34%.",
  "Looking for senior and staff product design roles at AI-forward product companies.",
];

const CAPABILITIES = [
  { label: "UX Craft",         sub: "Interaction · Systems · A11y" },
  { label: "Systems Thinking", sub: "SaaS · IA · Product Strategy" },
  { label: "Human × AI",       sub: "Prompts · Workflows · Tools" },
  { label: "Design Ops",       sub: "Process · Collab · Scale" },
];

const GLANCE = [
  { value: "9+", label: "Years" },
  { value: "5",  label: "Companies" },
  { value: "3",  label: "Disciplines" },
];

const KNOWN_FOR = [
  "Simplifying complex enterprise workflows",
  "Building scalable design systems",
  "Bridging design and engineering",
  "Improving design operations",
  "Shipping practical AI-powered solutions",
  "Turning ambiguity into direction",
];

const Icon = ({ icon }: { icon: typeof Cancel01Icon }) => (
  <HugeiconsIcon icon={icon} size={18} strokeWidth={1.6} color="currentColor" aria-hidden="true" />
);

function Ctrl({ onClick, label, icon, className = "" }: { onClick: () => void; label: string; icon: typeof Cancel01Icon; className?: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label} className={`abt__ctrl ${className}`}>
      <Icon icon={icon} />
    </button>
  );
}

function AboutBody({ size }: { size: "modal" | "full" }) {
  return (
    <div className={`abt abt--${size}`}>
      {/* Aside — portrait, name, focus (column 1 of the golden grid) */}
      <aside className="abt__aside">
        <div className="abt__id">
          <div className="abt__portrait">
            <Image src="/about/about1.png" alt="Kartikey Panchal" fill sizes="(max-width: 899px) 72px, 220px" style={{ objectFit: "cover", objectPosition: "center top" }} />
          </div>
          <p className="abt__name">
            Kartikey Panchal
            <span>Senior Product Designer II</span>
            <span>Enterprise SaaS · Human × AI</span>
          </p>
        </div>
        <div>
          <p className="ed-label abt__k">Focus</p>
          <ul className="abt__focus">
            {CAPABILITIES.map(({ label, sub }) => (
              <li key={label}><b>{label}</b><span>{sub}</span></li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Main */}
      <div className="abt__main">
        <header className="abt__head">
          <p className="ed-label abt__avail"><i aria-hidden="true" />Available for work</p>
          <h2 className="abt__h">
            I design enterprise software that feels <span>inevitable</span> — Human × AI.
          </h2>
          <p className="ed-label">Human judgment. AI acceleration. Better products.</p>
        </header>

        <div className="abt__split">
          <div className="abt__bio">
            {BIO.map((p, i) => <p key={i}>{p}</p>)}
          </div>

          <div>
            <p className="ed-label abt__k">Experience</p>
            <ol className="abt__xp">
              {TIMELINE.map(({ date, org, role, edu }) => (
                <li key={date} className={edu ? "is-edu" : undefined}>
                  <span className="abt__date">{date}</span>
                  <span className="abt__org">{org} <em>/ {role}</em></span>
                </li>
              ))}
            </ol>
            <div className="abt__contact">
              <p>Ahmedabad, India · GMT+5:30 · open to remote</p>
              <a className="ed-link" href="mailto:kkeyxxvii@gmail.com">kkeyxxvii@gmail.com</a>
              <a className="ed-link" href="https://linkedin.com/in/kkeyxxvii" target="_blank" rel="noreferrer">
                LinkedIn <Icon icon={ArrowUpRight01Icon} />
              </a>
            </div>
          </div>
        </div>

        <dl className="abt__glance">
          {GLANCE.map(({ value, label }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
          <p className="ed-label abt__sectors">Enterprise SaaS · Security · Fintech</p>
        </dl>

        <div>
          <p className="ed-label abt__k">Known for</p>
          <ol className="abt__known">
            {KNOWN_FOR.map((item, i) => (
              <li key={item}><span>{String(i + 1).padStart(2, "0")}</span>{item}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default function AboutModal() {
  const { aboutOpen, closeAbout } = useChatContext();
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    document.body.style.overflow = aboutOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [aboutOpen]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") { if (expanded) setExpanded(false); else closeAbout(); } };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [closeAbout, expanded]);

  /* Focus: move into the dialog on open / mode switch, trap Tab,
     return focus to the opener on close. */
  useEffect(() => {
    if (!aboutOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const focusables = () => {
      const d = document.querySelector<HTMLElement>("[data-about-dialog]");
      return { d, items: d ? Array.from(d.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter((el) => el.offsetParent !== null) : [] };
    };
    const t = window.setTimeout(() => { focusables().d?.focus({ preventScroll: true }); }, 30);
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const { d, items } = focusables();
      if (!d || !items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === d)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => { window.clearTimeout(t); document.removeEventListener("keydown", trap); opener?.focus?.({ preventScroll: true }); };
  }, [aboutOpen, expanded]);

  /* Reset to the modal view whenever About closes (adjust-state-on-prop-change pattern). */
  const [wasOpen, setWasOpen] = useState(aboutOpen);
  if (wasOpen !== aboutOpen) { setWasOpen(aboutOpen); if (!aboutOpen) setExpanded(false); }

  return (
    <AnimatePresence>
      {aboutOpen && (expanded ? (
        /* Full screen — reads as a page of the site: nav-height bar, site margins */
        <motion.div
          key="about-full"
          data-about-dialog
          role="dialog"
          aria-modal="true"
          aria-label="About Kartikey Panchal"
          tabIndex={-1}
          className="abt-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <div className="abt-full__bar">
            <p className="abt-full__crumb">
              <button type="button" onClick={closeAbout}>Work</button>
              <span aria-hidden="true">/</span>
              <span className="is-on">About</span>
            </p>
            <p className="abt-full__mid">02 — About</p>
            <div className="abt__ctrls">
              <Ctrl onClick={() => setExpanded(false)} label="Exit full screen" icon={ArrowShrink01Icon} />
              <Ctrl onClick={closeAbout} label="Close about" icon={Cancel01Icon} />
            </div>
          </div>
          <motion.div
            className="abt-full__body"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, ease: EASE }}
          >
            <AboutBody size="full" />
          </motion.div>
        </motion.div>
      ) : (
        /* Modal — flat panel, hairline frame, no glass */
        <motion.div
          key="about-overlay"
          role="presentation"
          className="abt-overlay"
          onClick={closeAbout}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: EASE }}
          exitTransition={{ duration: 0.15, ease: EASE }}
        >
          <motion.section
            key="about-modal"
            data-about-dialog
            role="dialog"
            aria-modal="true"
            aria-label="About Kartikey Panchal"
            tabIndex={-1}
            className="abt-modal"
            onClick={(e) => e.stopPropagation()}
            /* transitions.dev modal: scale up from 0.96 on open (250ms),
               a softer dip back to 0.96 on close (150ms). */
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EASE }}
            exitTransition={{ duration: 0.15, ease: EASE }}
          >
            <div className="abt-modal__bar">
              <p className="ed-label">02 — About</p>
              <div className="abt__ctrls">
                <Ctrl onClick={() => setExpanded(true)} label="Expand to full screen" icon={ArrowExpand01Icon} className="abt__ctrl--wide" />
                <Ctrl onClick={closeAbout} label="Close about" icon={Cancel01Icon} />
              </div>
            </div>
            <div className="abt-modal__body">
              <AboutBody size="modal" />
            </div>
          </motion.section>
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
