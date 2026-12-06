"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/* KKEYXXVII — the signature wordmark.
   Every glyph is drawn from straight strokes on a 100-unit cap height, so
   the lettering is custom and geometric rather than a font with a shadow.
   Depth is real CSS 3D: each letter is a stack of masked layers pushed
   back along Z, with a chrome face and a sheen that travels on hover.
   No WebGL, no libraries. */

type Glyph = { w: number; d: string };

const STROKE = 17;
const G: Record<string, Glyph> = {
  K: { w: 66, d: "M8.5 0V100M62 0L15 54M27 41L64 100" },
  E: { w: 56, d: "M56 8.5H8.5V91.5H56M8.5 50H48" },
  Y: { w: 70, d: "M4 0L35 52L66 0M35 50V100" },
  X: { w: 70, d: "M4 0L66 100M66 0L4 100" },
  V: { w: 72, d: "M3 0L36 98L69 0" },
  I: { w: 17, d: "M8.5 0V100" },
};

const WORD = "KKEYXXVII".split("");
const GAP = 13;   // letter spacing, glyph units

function mask(g: Glyph) {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-6 -6 ${g.w + 12} 112'>` +
    `<path d='${g.d}' fill='none' stroke='black' stroke-width='${STROKE}' stroke-linejoin='miter' stroke-miterlimit='3'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const MASKS: Record<string, string> = Object.fromEntries(Object.entries(G).map(([k, g]) => [k, mask(g)]));
/* Each letter's x offset in glyph units, and the word's total width. */
const OFFSETS: number[] = [];
const TOTAL = WORD.reduce((acc, ch, i) => {
  OFFSETS[i] = acc;
  return acc + G[ch].w + 12 + (i < WORD.length - 1 ? GAP - 12 : 0);
}, 0);

type Props = {
  /** Cap height in px. */
  size?: number;
  /** Extrusion layers; more reads deeper. */
  depth?: number;
  className?: string;
  /** Shrink to a compact mark once the page scrolls. */
  compactOnScroll?: boolean;
  /** Follow the pointer with a small perspective turn. */
  tilt?: boolean;
};

export default function Wordmark3D({ size = 22, depth = 6, className = "", compactOnScroll = false, tilt = true }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let px = 0, py = 0;

    const apply = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const nx = Math.max(-1, Math.min(1, (px - cx) / (window.innerWidth * 0.5)));
      const ny = Math.max(-1, Math.min(1, (py - cy) / (window.innerHeight * 0.5)));
      el.style.setProperty("--ry", `${nx * 8}deg`);
      el.style.setProperty("--rx", `${-ny * 6}deg`);
      el.style.setProperty("--sx", `${50 + nx * 40}%`);
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onScroll = () => {
      el.toggleAttribute("data-compact", window.scrollY > 48);
    };

    if (tilt && !calm) window.addEventListener("pointermove", onMove, { passive: true });
    if (compactOnScroll) {
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [tilt, compactOnScroll]);

  return (
    <span
      ref={ref}
      role="img"
      aria-label="KKEYXXVII"
      className={`k3d ${className}`}
      style={{ "--h": `${size}px`, "--tw": TOTAL } as CSSProperties}
    >
      <span className="k3d__scene" aria-hidden="true">
        <span className="k3d__word">
          {WORD.map((ch, i) => {
            const g = G[ch];
            const ox = OFFSETS[i];
            const style = {
              "--w": g.w + 12,
              "--ox": ox,
              "--i": i,
              WebkitMaskImage: MASKS[ch],
              maskImage: MASKS[ch],
            } as CSSProperties;
            return (
              <span key={i} className="k3d__l" style={{ "--w": g.w + 12, "--i": i } as CSSProperties}>
                {Array.from({ length: depth }, (_, k) => (
                  <span key={k} className="k3d__side" style={{ ...style, "--k": depth - k } as CSSProperties} />
                ))}
                <span className="k3d__face" style={style} />
                <span className="k3d__sheen" style={style} />
              </span>
            );
          })}
        </span>
      </span>
    </span>
  );
}
