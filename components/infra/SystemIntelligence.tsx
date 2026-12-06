"use client";

import { useEffect, useRef, useState } from "react";

/* System intelligence.
   Seven inputs an operator has to reconcile, first as a tangle of
   crossing paths, then routed through one interface layer into a single
   clear decision. It runs once when it comes into view and can be
   toggled. Illustrative only: no data, no numbers.
   Reduced motion: the two states swap without animating. */

const W = 960, H = 420;
const INPUTS = ["Credentials", "Schedules", "Door rules", "Alarms", "Visitors", "Elevators", "Integrations"];
const OUT = { x: 880, y: 210 };
const LAYER = { x: 560, y0: 126, y1: 294 };
const y0 = (i: number) => 54 + i * 52;

/* Each path is a cubic: [sx, sy, c1x, c1y, c2x, c2y, ex, ey] */
const TANGLE = INPUTS.map((_, i) => {
  const flip = INPUTS.length - 1 - i;
  return [150, y0(i), 380, y0(flip) + (i % 2 ? 40 : -40), 600, y0((i * 3) % 7), OUT.x - 40, OUT.y];
});
const SIMPLE = INPUTS.map((_, i) => {
  const ly = LAYER.y0 + 14 + (i * (LAYER.y1 - LAYER.y0 - 28)) / (INPUTS.length - 1);
  return [150, y0(i), 360, y0(i), 420, ly, LAYER.x - 2, ly];
});
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const d = (p: number[]) => `M${p[0]} ${p[1]} C${p[2]} ${p[3]} ${p[4]} ${p[5]} ${p[6]} ${p[7]}`;

export default function SystemIntelligence() {
  const [simple, setSimple] = useState(false);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const fig = useRef<HTMLElement>(null);
  const t = useRef(0);
  const played = useRef(false);

  /* Animate the path geometry between the two states */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = t.current, to = simple ? 1 : 0;
    const apply = (k: number) => {
      t.current = k;
      const e = ease(k);
      paths.current.forEach((el, i) => {
        if (!el) return;
        const p = TANGLE[i].map((v, j) => v + (SIMPLE[i][j] - v) * e);
        el.setAttribute("d", d(p));
      });
      fig.current?.style.setProperty("--t", e.toFixed(3));
    };
    if (reduce) { apply(to); return; }
    let raf = 0;
    const start = performance.now(), dur = 1100;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / dur);
      apply(from + (to - from) * k);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [simple]);

  /* Play once when the figure is well into view */
  useEffect(() => {
    const el = fig.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !played.current) {
        played.current = true;
        window.setTimeout(() => setSimple(true), 500);
        io.disconnect();
      }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => { played.current = true; setSimple((v) => !v); };

  return (
    <figure ref={fig} className="sysi" data-simple={simple || undefined} style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="sysi__svg" role="img" aria-labelledby="sysi-t">
        <title id="sysi-t">
          {simple
            ? "Seven inputs routed through one interface layer into a single clear decision."
            : "Seven inputs, credentials, schedules, door rules, alarms, visitors, elevators and integrations, crossing each other on the way to a decision."}
        </title>
        {INPUTS.map((label, i) => (
          <g key={label} className="sysi__in" transform={`translate(0 ${y0(i)})`}>
            <text x="134" y="4" textAnchor="end">{label}</text>
            <circle cx="150" r="4" />
          </g>
        ))}
        {INPUTS.map((label, i) => (
          <path key={label} ref={(el) => { paths.current[i] = el; }} d={d(TANGLE[i])} className="sysi__p" style={{ "--i": i } as React.CSSProperties} />
        ))}
        <g className="sysi__layer">
          <rect x={LAYER.x} y={LAYER.y0} width="150" height={LAYER.y1 - LAYER.y0} rx="14" />
          <text x={LAYER.x + 75} y={(LAYER.y0 + LAYER.y1) / 2 - 6} textAnchor="middle">INTERFACE</text>
          <text x={LAYER.x + 75} y={(LAYER.y0 + LAYER.y1) / 2 + 12} textAnchor="middle">+ DESIGN SYSTEM</text>
          <path d={`M${LAYER.x + 150} ${OUT.y} H${OUT.x - 40}`} className="sysi__trunk" />
        </g>
        <g className="sysi__out" transform={`translate(${OUT.x} ${OUT.y})`}>
          <circle r="34" />
          <circle r="34" className="sysi__ring" />
          <text y="4" textAnchor="middle">DECIDE</text>
        </g>
      </svg>
      <figcaption className="sysi__cap">
        <p className="sysi__state" aria-live="polite">
          <span className="sysi__k">{simple ? "With a clear model" : "Without one"}</span>
          {simple
            ? "One place to see every input, one consistent pattern for every rule, one decision the operator can trust."
            : "Every input configured on its own screen, in its own words, and the operator reconciles them in their head."}
        </p>
        <button type="button" className="btn btn--ghost" aria-pressed={simple} onClick={toggle} style={{ minHeight: 44, padding: "10px 18px" }}>
          {simple ? "Show the complexity" : "Simplify"}
        </button>
      </figcaption>
    </figure>
  );
}
