"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/projects";

/* Connected spaces.
   An abstract floor plan that explains the access-control ecosystem:
   a credential is presented at the entrance, the cloud checks the rule,
   doors change state, the elevator lights the permitted floor, the
   parking gate opens. It explains; it is not a working security app.

   Hover (or focus) the plan to play the journey once; hover any node to
   see just that device and its link to the cloud. Every node is also a
   button with a plain description, so the story works without a mouse.
   Reduced motion: the journey shows its final state without animating. */

type NodeId = "cloud" | "entrance" | "credential" | "office" | "meeting" | "server" | "elevator" | "parking";

const NODES: { id: NodeId; x: number; y: number; label: string; note: string; kind: "cloud" | "door" | "lift" | "gate" | "card" }[] = [
  { id: "cloud",      x: 480, y: 64,  kind: "cloud", label: "Cloud platform",   note: "Holds every person, credential and rule, and decides each request in real time." },
  { id: "entrance",   x: 480, y: 452, kind: "door",  label: "Main entrance",    note: "The reader checks the presented credential against the building's rules." },
  { id: "credential", x: 600, y: 452, kind: "card",  label: "Employee credential", note: "A mobile or badge credential, provisioned once and valid only where its rules allow." },
  { id: "office",     x: 260, y: 300, kind: "door",  label: "Office door",      note: "Unlocks for the tenant's own staff during working hours." },
  { id: "meeting",    x: 400, y: 214, kind: "door",  label: "Meeting room",     note: "Shared space; access follows the booking rather than the badge alone." },
  { id: "server",     x: 712, y: 300, kind: "door",  label: "Restricted room",  note: "Stays locked unless the person holds a specific, time-bound permission." },
  { id: "elevator",   x: 588, y: 214, kind: "lift",  label: "Elevator bank",    note: "Lights only the floors this person is allowed to reach." },
  { id: "parking",    x: 168, y: 430, kind: "gate",  label: "Parking gate",     note: "Opens for permitted vehicles and the people who drive them." },
];

/* Orthogonal cloud links, drawn like conduit in a plan */
const LINK: Record<Exclude<NodeId, "cloud">, string> = {
  entrance:   "M480 92 V452",
  credential: "M480 92 V140 H640 V452 H600",
  office:     "M480 92 V140 H260 V300",
  meeting:    "M480 92 V140 H400 V214",
  server:     "M480 92 V140 H712 V300",
  elevator:   "M480 92 V140 H588 V214",
  parking:    "M480 92 V140 H168 V430",
};
/* The person's path through the building */
const JOURNEY = "M600 452 H480 V380 H588 V214";
/* Access points that a real case study is about: hover one to see the
   UX problem it posed, with a way into the study. */
const WORK: Partial<Record<NodeId, string>> = {
  cloud: "custom-dashboard", entrance: "genea-io-rules", office: "genea-io-rules", server: "genea-io-rules",
};
/* Order the journey lights things up */
const SEQUENCE: NodeId[][] = [["credential"], ["entrance"], ["cloud"], ["office", "meeting", "elevator"], ["parking"]];

export default function ConnectedSpaces() {
  const [focus, setFocus] = useState<NodeId | null>(null);
  const [stage, setStage] = useState(-1);          // -1 idle, 0..n journey
  const timers = useRef<number[]>([]);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ts = timers.current;
    return () => ts.forEach((t) => window.clearTimeout(t));
  }, []);

  const play = () => {
    if (stage >= 0) return;
    timers.current.forEach((t) => window.clearTimeout(t));
    if (reduce.current) { setStage(SEQUENCE.length); return; }
    timers.current = SEQUENCE.map((_, i) => window.setTimeout(() => setStage(i), i * 420));
    timers.current.push(window.setTimeout(() => setStage(SEQUENCE.length), SEQUENCE.length * 420));
  };
  const reset = () => { timers.current.forEach((t) => window.clearTimeout(t)); setStage(-1); setFocus(null); };

  const lit = new Set<NodeId>(focus ? [focus, "cloud"] : SEQUENCE.slice(0, stage + 1).flat());
  const granted = stage >= 3 || focus === "office" || focus === "meeting" || focus === "elevator";
  const active = NODES.find((n) => n.id === focus);
  const work = focus && WORK[focus] ? projects.find((p) => p.id === WORK[focus!]) : undefined;

  return (
    <figure
      className="cspace"
      data-state={stage >= 0 ? "journey" : "idle"}
      onPointerEnter={play}
      onPointerLeave={reset}
      onFocus={play}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) reset(); }}
      style={{ margin: 0 }}
    >
      <svg viewBox="0 0 960 520" className="cspace__svg" role="img" aria-labelledby="cspace-title cspace-desc">
        <title id="cspace-title">How a connected building grants access</title>
        <desc id="cspace-desc">
          An employee presents a credential at the main entrance. The cloud platform checks the rule,
          then unlocks the permitted doors, lights the allowed elevator floors, and opens the parking gate.
          The restricted room stays locked.
        </desc>

        {/* Plan: outer walls, rooms, core */}
        <g className="cspace__plan">
          <rect x="120" y="160" width="720" height="320" rx="6" />
          <path d="M120 260 H330 M330 160 V380 M640 160 V380 M640 260 H840 M330 380 H640" />
          <rect x="540" y="180" width="96" height="70" rx="3" />
          <path d="M440 480 V470 M520 480 V470" />
          <text x="132" y="182">LEVEL 01</text>
          <text x="652" y="182">RESTRICTED</text>
          <text x="132" y="404">P · PARKING</text>
        </g>

        {/* Conduit to the cloud */}
        <g className="cspace__links">
          {(Object.keys(LINK) as Exclude<NodeId, "cloud">[]).map((k) => (
            <path key={k} d={LINK[k]} pathLength={1} data-on={lit.has(k) && lit.has("cloud") ? "true" : undefined} />
          ))}
        </g>
        <path className="cspace__journey" d={JOURNEY} pathLength={1} data-on={stage >= 1 || focus === "entrance" ? "true" : undefined} />

        {/* Nodes */}
        {NODES.map((n) => {
          const on = lit.has(n.id);
          const locked = n.id === "server" || (n.kind === "door" && n.id !== "entrance" && !granted);
          return (
            <g
              key={n.id}
              className={`cspace__node cspace__node--${n.kind}`}
              data-on={on ? "true" : undefined}
              data-locked={n.kind === "door" ? String(locked) : undefined}
              transform={`translate(${n.x} ${n.y})`}
              onPointerEnter={() => setFocus(n.id)}
            >
              {n.kind === "cloud" && <><rect x="-62" y="-26" width="124" height="52" rx="26" /><text y="5">CLOUD</text></>}
              {n.kind === "door" && <><rect x="-16" y="-16" width="32" height="32" rx="7" /><circle r="4.5" /></>}
              {n.kind === "lift" && <><rect x="-16" y="-20" width="32" height="40" rx="6" /><path d="M-6 -6 L0 -12 L6 -6 M-6 6 L0 12 L6 6" /></>}
              {n.kind === "gate" && <><rect x="-16" y="-16" width="32" height="32" rx="7" /><path d="M-9 4 H9" className="cspace__bar" /></>}
              {n.kind === "card" && <><rect x="-22" y="-14" width="44" height="28" rx="5" /><path d="M-14 -4 H2 M-14 4 H8" /></>}
              {n.kind !== "cloud" && <circle className="cspace__pulse" r="22" />}
            </g>
          );
        })}

        {/* Credential card that appears with the journey */}
        <g className="cspace__badge" data-on={lit.has("credential") ? "true" : undefined} transform="translate(660 372)">
          <rect width="168" height="60" rx="10" />
          <text x="14" y="24" className="cspace__badge-k">CREDENTIAL · MOBILE</text>
          <text x="14" y="44">Access granted · L01, L04</text>
        </g>
      </svg>

      {/* The same story as buttons, for keyboard and screen readers */}
      <figcaption className="cspace__legend">
        <ul>
          {NODES.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                className="cspace__key"
                aria-pressed={focus === n.id}
                onPointerEnter={() => setFocus(n.id)}
                onFocus={() => setFocus(n.id)}
                onClick={() => setFocus(focus === n.id ? null : n.id)}
              >
                <span className="cspace__dot" data-on={lit.has(n.id) ? "true" : undefined} aria-hidden="true" />
                {n.label}
              </button>
            </li>
          ))}
        </ul>
        <p className="cspace__note" aria-live="polite">
          {active ? <>
            {active.note}
            {work && (
              <span className="cspace__work">
                <span className="cspace__work-k">From the work · {work.subtitle}</span>
                {work.challenge}{" "}
                <Link href={work.slug} className="u-mark">Read the case study</Link>
              </span>
            )}
          </> : <><span className="cspace__hint--hover">Hover the plan to follow one person from the entrance to their floor.</span><span className="cspace__hint--touch">Tap a device to see what it does.</span></>}
        </p>
      </figcaption>
    </figure>
  );
}
