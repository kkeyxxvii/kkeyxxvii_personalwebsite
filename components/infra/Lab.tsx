"use client";

import { useState } from "react";
import DotField from "@/components/infra/DotField";
import PixelWave from "@/components/infra/PixelWave";
import ConnectedSpaces from "@/components/infra/ConnectedSpaces";
import SystemIntelligence from "@/components/infra/SystemIntelligence";

/* The lab: small, working pieces of the site's own interaction design.
   Each one is something the portfolio itself uses, isolated so it can
   be poked at. */

/* ── Design token explorer ─────────────────────────
   The portfolio's own tokens, traced from component to primitive. */
type Tier = { name: string; value: string; swatch?: string };
const TOKENS: { id: string; label: string; use: string; chain: { dark: Tier[]; light: Tier[] } }[] = [
  {
    id: "cta", label: "button.primary.bg", use: "Filled call to action",
    chain: {
      dark:  [{ name: "button.primary.bg", value: "→ accent.default" }, { name: "accent.default", value: "→ aqua.500" }, { name: "aqua.500", value: "#7CE3D2", swatch: "#7CE3D2" }],
      light: [{ name: "button.primary.bg", value: "→ accent.default" }, { name: "accent.default", value: "→ aqua.500" }, { name: "aqua.500", value: "#7CE3D2", swatch: "#7CE3D2" }],
    },
  },
  {
    id: "cta-text", label: "button.primary.fg", use: "Label on the filled CTA",
    chain: {
      dark:  [{ name: "button.primary.fg", value: "→ on.accent" }, { name: "on.accent", value: "→ navy.950" }, { name: "navy.950", value: "#080D17", swatch: "#080D17" }],
      light: [{ name: "button.primary.fg", value: "→ on.accent" }, { name: "on.accent", value: "→ navy.950" }, { name: "navy.950", value: "#080D17", swatch: "#080D17" }],
    },
  },
  {
    id: "link", label: "text.accent", use: "Aqua meaning, as text",
    chain: {
      dark:  [{ name: "text.accent", value: "→ aqua.500" }, { name: "aqua.500", value: "#7CE3D2 · 12.8:1", swatch: "#7CE3D2" }],
      light: [{ name: "text.accent", value: "→ aqua.800" }, { name: "aqua.800", value: "#0A6E61 · 5.7:1", swatch: "#0A6E61" }],
    },
  },
  {
    id: "line", label: "diagram.link", use: "Connection lines in diagrams",
    chain: {
      dark:  [{ name: "diagram.link", value: "→ electric.600" }, { name: "electric.600", value: "#2271EA", swatch: "#2271EA" }],
      light: [{ name: "diagram.link", value: "→ electric.600" }, { name: "electric.600", value: "#2271EA", swatch: "#2271EA" }],
    },
  },
  {
    id: "surface", label: "surface.card", use: "Every content surface",
    chain: {
      dark:  [{ name: "surface.card", value: "→ navy.900" }, { name: "navy.900", value: "#111C2B", swatch: "#111C2B" }],
      light: [{ name: "surface.card", value: "→ white" }, { name: "white", value: "#FFFFFF", swatch: "#FFFFFF" }],
    },
  },
  {
    id: "muted", label: "text.secondary", use: "Supporting copy",
    chain: {
      dark:  [{ name: "text.secondary", value: "→ slate.300" }, { name: "slate.300", value: "#A2AFBE · 7.7:1", swatch: "#A2AFBE" }],
      light: [{ name: "text.secondary", value: "→ slate.700" }, { name: "slate.700", value: "#3D4A5C · 8.4:1", swatch: "#3D4A5C" }],
    },
  },
];
const TIERS = ["Component", "Semantic", "Primitive"];

export function TokenExplorer() {
  const [id, setId] = useState(TOKENS[0].id);
  const [mode, setMode] = useState<"dark" | "light">("dark");
  const t = TOKENS.find((x) => x.id === id)!;
  const chain = t.chain[mode];
  return (
    <div className="tokx">
      <div className="tokx__bar">
        <div role="radiogroup" aria-label="Token" className="tokx__list">
          {TOKENS.map((x) => (
            <button key={x.id} type="button" role="radio" aria-checked={x.id === id} className="tokx__tok" onClick={() => setId(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
        <div role="radiogroup" aria-label="Theme" className="tokx__modes">
          {(["dark", "light"] as const).map((m) => (
            <button key={m} type="button" role="radio" aria-checked={mode === m} className="tokx__mode" onClick={() => setMode(m)}>{m}</button>
          ))}
        </div>
      </div>
      <ol className="tokx__chain" aria-label={`${t.label} resolves to`}>
        {chain.map((c, i) => (
          <li key={c.name} style={{ "--i": i } as React.CSSProperties}>
            <span className="tokx__tier">{TIERS[chain.length === 3 ? i : i + 1]}</span>
            <span className="tokx__name">{c.name}</span>
            <span className="tokx__val">
              {c.swatch && <span className="tokx__sw" style={{ background: c.swatch }} aria-hidden="true" />}
              {c.value}
            </span>
          </li>
        ))}
      </ol>
      <p className="tokx__use">{t.use}</p>
    </div>
  );
}

/* ── Door lock micro-interaction ───────────────── */
const DOORS = ["Main entrance", "Level 04 office", "Server room"];
function Doors() {
  const [open, setOpen] = useState<boolean[]>([false, true, false]);
  return (
    <ul className="doors">
      {DOORS.map((d, i) => (
        <li key={d}>
          <button
            type="button"
            className="door"
            aria-pressed={open[i]}
            onClick={() => setOpen((o) => o.map((v, k) => (k === i ? !v : v)))}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="door__lock">
              <rect x="5" y="11" width="14" height="10" rx="2.5" />
              <path className="door__shackle" d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            <span className="door__name">{d}</span>
            <span className="door__state">{open[i] ? "Unlocked" : "Locked"}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default function Lab() {
  return (
    <section id="lab" aria-labelledby="lab-heading" className="px-5 md:px-8 pb-24 scroll-mt-24">
      <h2 id="lab-heading" className="kicker" style={{ margin: "0 0 20px" }}>Lab · interaction experiments</h2>
      <div className="lab">
        <article className="lab__cell lab__cell--wide">
          <header><span className="lab__k">01 · Type</span><h3>Pixel Wave</h3></header>
          <PixelWave as="p" className="lab__pw" lines={["Hover to see", "the pixels."]} />
          <p className="lab__d">Geist Sans by default. Near the pointer, characters cycle through Geist Pixel&apos;s shapes and settle back, keeping their width so nothing reflows.</p>
        </article>

        <article className="lab__cell lab__cell--field">
          <header><span className="lab__k">02 · Field</span><h3>Dotted cursor field</h3></header>
          <div className="lab__field"><DotField /></div>
          <p className="lab__d">Canvas, no library. Runs only while dots are moving, and drifts on its own on touch screens.</p>
        </article>

        <article className="lab__cell">
          <header><span className="lab__k">03 · Motion</span><h3>Magnetic buttons</h3></header>
          <div className="lab__mag">
            <button type="button" className="btn btn--heat">Primary</button>
            <button type="button" className="btn btn--ghost">Secondary</button>
          </div>
          <p className="lab__d">The button leans toward the pointer and springs back on leave.</p>
        </article>

        <article className="lab__cell">
          <header><span className="lab__k">04 · State</span><h3>Door lock</h3></header>
          <Doors />
          <p className="lab__d">One tap, three signals: the shackle, the colour and the word all change, so state never relies on colour alone.</p>
        </article>

        <article className="lab__cell lab__cell--full">
          <header><span className="lab__k">05 · Systems</span><h3>Design token explorer</h3></header>
          <TokenExplorer />
        </article>

        <article className="lab__cell lab__cell--full">
          <header><span className="lab__k">06 · Spaces</span><h3>Connected building</h3></header>
          <ConnectedSpaces />
        </article>

        <article className="lab__cell lab__cell--full">
          <header><span className="lab__k">07 · Workflows</span><h3>From tangle to one decision</h3></header>
          <SystemIntelligence />
        </article>
      </div>
    </section>
  );
}
