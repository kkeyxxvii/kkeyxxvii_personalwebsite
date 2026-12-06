"use client";

import { useState } from "react";

/* Expertise: six disciplines set as large type. Hover or focus a row to
   open its description; on wide screens a preview panel beside the list
   shows a small motif for the row. On touch screens every description
   is simply open. */

const ITEMS = [
  { t: "Product Design",      d: "From a blank problem to a shipped product: framing, flows, prototypes and the details that make it feel finished." },
  { t: "Enterprise SaaS",     d: "Nine years of software for operators: access control, security, dashboards and data-dense admin tools." },
  { t: "UX Architecture",     d: "Information architecture, permissions and states for systems with many roles, rules and edge cases." },
  { t: "Design Systems",      d: "Primitive, semantic and component tokens; components teams can build with, and documentation they read." },
  { t: "Interaction Design",  d: "Motion and micro-interactions that explain state, so people know what happened and what happens next." },
  { t: "AI Innovation",       d: "AI agents and automation people can understand, steer and trust, without needing an engineer." },
];

function Motif({ i }: { i: number }) {
  /* One small, abstract drawing per discipline: no data, just a cue */
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const };
  return (
    <svg viewBox="0 0 200 150" className="xp__motif" aria-hidden="true">
      {i === 0 && <><rect x="30" y="30" width="140" height="90" rx="10" {...common} /><path d="M30 52h140M48 72h60M48 88h90M48 104h40" {...common} /></>}
      {i === 1 && <>{[0, 1, 2, 3].map((k) => <rect key={k} x={30 + k * 37} y={110 - k * 18 - 20} width="26" height={20 + k * 18} rx="4" {...common} />)}<path d="M26 120h150" {...common} /></>}
      {i === 2 && <><circle cx="100" cy="30" r="10" {...common} />{[50, 100, 150].map((x) => <g key={x}><path d={`M100 40 V60 H${x} V80`} {...common} /><rect x={x - 16} y="80" width="32" height="22" rx="4" {...common} /></g>)}<path d="M50 102v16m100-16v16" {...common} /></>}
      {i === 3 && <>{[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={34 + c * 36} y={28 + r * 34} width="26" height="24" rx={r === 0 ? 12 : 5} {...common} />))}</>}
      {i === 4 && <><path d="M30 110 C70 110 70 40 110 40 S150 110 170 110" {...common} /><circle cx="110" cy="40" r="7" className="xp__dot" /></>}
      {i === 5 && <><circle cx="100" cy="75" r="16" {...common} />{[0, 60, 120, 180, 240, 300].map((a) => { const r = (a * Math.PI) / 180; return <g key={a}><path d={`M${100 + Math.cos(r) * 22} ${75 + Math.sin(r) * 22} L${100 + Math.cos(r) * 52} ${75 + Math.sin(r) * 52}`} {...common} /><circle cx={100 + Math.cos(r) * 58} cy={75 + Math.sin(r) * 58} r="5" {...common} /></g>; })}</>}
    </svg>
  );
}

export default function Expertise() {
  const [on, setOn] = useState(0);
  return (
    <div className="xp">
      <ol className="xp__list">
        {ITEMS.map((it, i) => (
          <li key={it.t}>
            <div
              className="xp__row"
              tabIndex={0}
              data-on={on === i || undefined}
              onPointerEnter={() => setOn(i)}
              onFocus={() => setOn(i)}
            >
              <span className="xp__n tnum">{String(i + 1).padStart(2, "0")}</span>
              <span className="xp__t">{it.t}</span>
              <p className="xp__d">{it.d}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="xp__preview" aria-hidden="true">
        <span className="xp__pk tnum">{String(on + 1).padStart(2, "0")} / 06</span>
        <div className="xp__stage" key={on}><Motif i={on} /></div>
        <span className="xp__pt">{ITEMS[on].t}</span>
      </div>
    </div>
  );
}
