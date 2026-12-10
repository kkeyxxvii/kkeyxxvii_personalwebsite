"use client";

import { useEffect, useRef } from "react";

/* Hero background: a quiet grid of tiny square pixels on Off White.
   Pixels near the pointer grow into Aqua and Electric Blue squares and
   fade back as it moves on, leaving a short trail. With reduced motion
   or on touch screens the grid stays still. */

const CELL = 24;          // grid pitch in CSS px
const RADIUS = 150;       // pointer reach in CSS px
const DECAY = 0.9;        // per-frame fade

export default function HeroPixelField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || window.matchMedia("(hover: none)").matches;

    let w = 0, h = 0, cols = 0, rows = 0, dpr = 1;
    let heat = new Float32Array(0);
    let hue = new Uint8Array(0);
    let raf = 0;
    let px = -1e4, py = -1e4, inside = false;

    const dark = () => document.documentElement.dataset.theme === "dark";

    const resize = () => {
      const r = host.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      cols = Math.ceil(w / CELL) + 1; rows = Math.ceil(h / CELL) + 1;
      heat = new Float32Array(cols * rows);
      hue = new Uint8Array(cols * rows);
      for (let i = 0; i < hue.length; i++) hue[i] = ((i * 2654435761) >>> 0) % 5 < 2 ? 1 : 0; // ~40% blue, rest aqua
      draw();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const base = dark() ? "rgba(245,246,243,0.10)" : "rgba(146,152,155,0.32)";
      const ox = (w % CELL) / 2, oy = (h % CELL) / 2;
      let active = false;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          const x = ox + c * CELL, y = oy + r * CELL;
          if (inside) {
            const d = Math.hypot(x - px, y - py);
            if (d < RADIUS) { const t = 1 - d / RADIUS; heat[i] = Math.max(heat[i], t * t); }
          }
          const v = heat[i];
          if (v > 0.02) {
            active = true;
            const s = 2 + v * (CELL - 8);
            ctx.globalAlpha = 0.25 + v * 0.75;
            ctx.fillStyle = hue[i] ? "#2271EA" : "#7CE3D2";
            ctx.fillRect(x - s / 2, y - s / 2, s, s);
            ctx.globalAlpha = 1;
            heat[i] = v * DECAY;
          } else {
            heat[i] = 0;
            ctx.fillStyle = base;
            ctx.fillRect(x - 1, y - 1, 2, 2);
          }
        }
      }
      return active;
    };

    const loop = () => {
      raf = draw() || inside ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top; inside = true; kick();
    };
    const onLeave = () => { inside = false; px = py = -1e4; kick(); };

    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const mo = new MutationObserver(() => draw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    if (!still) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="sh__field" aria-hidden="true" />;
}
