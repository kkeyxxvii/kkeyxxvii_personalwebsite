"use client";

import { useEffect, useRef, useState } from "react";

/* Flow lines from every hero tile into the avatar at the centre.
   Positions are measured, so the curves land on the avatar at any size.
   Drawn as a journey map: a dashed route with step markers, and a
   small square walking each route. Each curve leaves its tile vertically, then bends in level with the
   avatar, so it travels round the headline rather than across it. */

type Path = { d: string; key: string; stops: [number, number][] };

export default function HeroFlows() {
  const ref = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [paths, setPaths] = useState<Path[]>([]);

  useEffect(() => {
    const svg = ref.current;
    const host = svg?.parentElement;
    if (!svg || !host) return;

    const measure = () => {
      const me = host.querySelector<HTMLElement>(".sh__me");
      if (!me) return;
      const H = host.getBoundingClientRect();
      const A = me.getBoundingClientRect();
      const ax = A.left - H.left + A.width / 2;
      const ay = A.top - H.top + A.height / 2;
      const r = A.width / 2 + 3; // stop at the avatar frame
      const out: Path[] = [];
      host.querySelectorAll<HTMLElement>(".sh__tile").forEach((t, i) => {
        const T = t.getBoundingClientRect();
        const tx = T.left - H.left + T.width / 2;
        const ty = T.top - H.top + T.height / 2;
        const s = tx < ax ? -1 : 1;           // which side of the avatar
        const ex = ax + s * r;                 // land on the facing edge
        const bend = Math.abs(ex - tx) * 0.55;
        const d = `M ${tx} ${ty} C ${tx} ${ay}, ${ex + s * bend} ${ay}, ${ex} ${ay}`;
        /* Journey stops: evenly spaced waypoints between tile and avatar */
        const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
        probe.setAttribute("d", d);
        const len = probe.getTotalLength();
        const stops = [0.3, 0.55, 0.8].map((f) => {
          const p = probe.getPointAtLength(len * f);
          return [p.x, p.y] as [number, number];
        });
        out.push({ key: String(i), d, stops });
      });
      setBox({ w: H.width, h: H.height });
      setPaths(out);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  return (
    <svg ref={ref} className="sh__rays" viewBox={`0 0 ${box.w || 1} ${box.h || 1}`} aria-hidden="true">
      {paths.map((p, i) => (
        <g key={p.key} className="sh__journey">
          <path id={`sh-route-${i}`} className="sh__ray" d={p.d} />
          {p.stops.map(([x, y], j) => (
            <rect key={j} className="sh__stop" x={x - 3.5} y={y - 3.5} width={7} height={7} />
          ))}
          {/* Traveller: a small square walking the route into the avatar */}
          <rect className="sh__walker" x={-3} y={-3} width={6} height={6}>
            <animateMotion dur="6s" begin={`${i * -1.5}s`} repeatCount="indefinite" rotate="0">
              <mpath href={`#sh-route-${i}`} />
            </animateMotion>
          </rect>
        </g>
      ))}
    </svg>
  );
}
