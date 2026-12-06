"use client";

import { useEffect, useRef } from "react";

/* A network that assembles as the reader reaches the end of the page:
   nodes appear in order, and each link draws once both of its ends
   exist. Progress follows scroll, so it never plays to an empty room.
   Reduced motion: the finished network, drawn once. */

const W = 1200, H = 420;

/* Deterministic layout: no Math.random, so server and client agree */
function layout() {
  const pts: { x: number; y: number; hub: boolean }[] = [];
  let s = 7;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const cols = 9;
  for (let i = 0; i < cols; i++) {
    const n = i % 3 === 1 ? 3 : 2;
    for (let j = 0; j < n; j++) {
      pts.push({
        x: 70 + (i / (cols - 1)) * (W - 140) + (rnd() - 0.5) * 60,
        y: 60 + ((j + 0.5) / n) * (H - 120) + (rnd() - 0.5) * 70,
        hub: i === 4 && j === 1,
      });
    }
  }
  /* Order nodes from the edges toward the centre hub */
  const order = pts.map((p, i) => ({ i, d: Math.abs(p.x - W / 2) })).sort((a, b) => b.d - a.d).map((o) => o.i);
  const rank = new Array(pts.length);
  order.forEach((idx, r) => { rank[idx] = r; });
  const edges: [number, number][] = [];
  pts.forEach((p, i) => {
    const near = pts
      .map((q, j) => ({ j, d: Math.hypot(p.x - q.x, p.y - q.y) }))
      .filter((o) => o.j > i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    near.forEach((o) => { if (o.d < 330) edges.push([i, o.j]); });
  });
  return { pts, rank, edges };
}

const LAYOUT = layout();

export default function ClosingNetwork() {
  const ref = useRef<SVGSVGElement>(null);
  const { pts, rank, edges } = LAYOUT;

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const set = (p: number) => svg.style.setProperty("--p", p.toFixed(3));
    if (reduce) { set(1); return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = svg.getBoundingClientRect();
      const vh = window.innerHeight;
      /* 0 as the network enters the viewport, 1 at the very end of the
         page, so the last scroll is what completes it */
      const startY = r.top + window.scrollY - vh;
      const endY = document.documentElement.scrollHeight - vh;
      const span = Math.max(1, endY - startY);
      set(Math.min(1, Math.max(0, (window.scrollY - startY) / span)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  const n = pts.length;
  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="cnet" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {edges.map(([a, b], k) => {
        const at = Math.max(rank[a], rank[b]) / n;
        return (
          <line
            key={k} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y} pathLength={1}
            className={pts[a].hub || pts[b].hub ? "cnet__e cnet__e--hub" : "cnet__e"}
            style={{ "--at": at.toFixed(3) } as React.CSSProperties}
          />
        );
      })}
      {pts.map((p, i) => (
        <g key={i} className={p.hub ? "cnet__n cnet__n--hub" : "cnet__n"} style={{ "--at": (rank[i] / n).toFixed(3) } as React.CSSProperties}>
          <circle cx={p.x} cy={p.y} r={p.hub ? 9 : 4} />
          {p.hub && <circle className="cnet__ring" cx={p.x} cy={p.y} r={22} />}
        </g>
      ))}
    </svg>
  );
}
