"use client";

import { useEffect, useRef } from "react";

/* Dotted cursor field.
   A grid of tiny dots that moves away from the pointer and springs back.
   Dots near the pointer light up in aqua, neighbours join with faint
   lines, and a soft electric glow follows the pointer.

   Cost: one canvas, nothing runs while nothing moves. The loop starts on
   pointer movement and stops once every dot has settled; it also stops
   when the field is off screen. On touch devices a slow, invisible
   "pointer" drifts through the field instead. Reduced motion: the grid
   is drawn once and stays still. */

const GAP = 26;           // px between dots
const R = 130;            // pointer reach
const PUSH = 26;          // max displacement
const SPRING = 0.075;
const DAMP = 0.82;

type Palette = { dot: string; aqua: [number, number, number]; glow: string };

function readPalette(el?: Element | null): Palette {
  /* The nearest themed ancestor wins, so the field reads right inside a dark room on a light page. */
  const themed = el?.closest<HTMLElement>("[data-theme]") ?? document.documentElement;
  const dark = themed.dataset.theme !== "light";
  return dark
    ? { dot: "rgba(130,147,168,0.28)", aqua: [124, 227, 210], glow: "rgba(34,113,234,0.16)" }
    : { dot: "rgba(8,13,23,0.16)",     aqua: [10, 110, 97],   glow: "rgba(34,113,234,0.10)" };
}

export default function DotField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    let w = 0, h = 0, cols = 0, rows = 0;
    let ox = new Float32Array(0), oy = new Float32Array(0);
    let x = new Float32Array(0), y = new Float32Array(0);
    let vx = new Float32Array(0), vy = new Float32Array(0);
    let pal = readPalette(canvas);
    let px = -9999, py = -9999, strength = 0, targetStrength = 0;
    let frame = 0, visible = true;
    const t0 = performance.now();

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(w / GAP) + 1; rows = Math.ceil(h / GAP) + 1;
      const n = cols * rows;
      ox = new Float32Array(n); oy = new Float32Array(n);
      x = new Float32Array(n); y = new Float32Array(n);
      vx = new Float32Array(n); vy = new Float32Array(n);
      const offX = (w - (cols - 1) * GAP) / 2, offY = (h - (rows - 1) * GAP) / 2;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i;
        ox[k] = x[k] = offX + i * GAP;
        oy[k] = y[k] = offY + j * GAP;
      }
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const s = strength;
      if (s > 0.01) {
        const g = ctx.createRadialGradient(px, py, 0, px, py, R * 1.6);
        g.addColorStop(0, pal.glow); g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalAlpha = s; ctx.fillStyle = g;
        ctx.fillRect(px - R * 1.6, py - R * 1.6, R * 3.2, R * 3.2);
        ctx.globalAlpha = 1;
      }
      /* Idle dots in one batch */
      ctx.fillStyle = pal.dot;
      ctx.beginPath();
      const near: number[] = [];
      for (let k = 0; k < ox.length; k++) {
        const dx = ox[k] - px, dy = oy[k] - py;
        if (s > 0.01 && dx * dx + dy * dy < R * R) { near.push(k); continue; }
        ctx.rect(x[k] - 0.8, y[k] - 0.8, 1.6, 1.6);
      }
      ctx.fill();
      if (!near.length) return;

      /* Lines between lit neighbours, then the lit dots on top */
      const [ar, ag, ab] = pal.aqua;
      ctx.lineWidth = 0.6;
      for (const k of near) {
        const d = Math.hypot(ox[k] - px, oy[k] - py) / R;
        const a = (1 - d) * s;
        const i = k % cols;
        for (const m of [i + 1 < cols ? k + 1 : -1, k + cols < ox.length ? k + cols : -1]) {
          if (m < 0) continue;
          const dm = Math.hypot(ox[m] - px, oy[m] - py) / R;
          if (dm >= 0.62 || d >= 0.62) continue;
          ctx.strokeStyle = `rgba(${ar},${ag},${ab},${(a * 0.35).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(x[k], y[k]); ctx.lineTo(x[m], y[m]); ctx.stroke();
        }
      }
      for (const k of near) {
        const d = Math.hypot(ox[k] - px, oy[k] - py) / R;
        const a = 0.25 + (1 - d) * 0.75 * s;
        const size = 1.6 + (1 - d) * 1.4 * s;
        ctx.fillStyle = `rgba(${ar},${ag},${ab},${a.toFixed(3)})`;
        ctx.fillRect(x[k] - size / 2, y[k] - size / 2, size, size);
      }
    };

    const step = () => {
      frame = 0;
      if (!visible) return;
      if (coarse && !reduce) {
        /* Ambient: a slow, wandering point instead of a finger */
        const t = (performance.now() - t0) / 1000;
        px = w * (0.5 + 0.34 * Math.sin(t * 0.21));
        py = h * (0.5 + 0.3 * Math.sin(t * 0.33 + 1.2));
        targetStrength = 0.55;
      }
      strength += (targetStrength - strength) * 0.08;
      let moving = Math.abs(targetStrength - strength) > 0.005;
      const s = strength;
      for (let k = 0; k < ox.length; k++) {
        let fx = (ox[k] - x[k]) * SPRING, fy = (oy[k] - y[k]) * SPRING;
        if (s > 0.01) {
          const dx = ox[k] - px, dy = oy[k] - py;
          const d2 = dx * dx + dy * dy;
          if (d2 < R * R && d2 > 0.01) {
            const d = Math.sqrt(d2), f = (1 - d / R) ** 2 * PUSH * s;
            fx += ((ox[k] + (dx / d) * f) - x[k]) * 0.12;
            fy += ((oy[k] + (dy / d) * f) - y[k]) * 0.12;
          }
        }
        vx[k] = (vx[k] + fx) * DAMP; vy[k] = (vy[k] + fy) * DAMP;
        x[k] += vx[k]; y[k] += vy[k];
        if (!moving && (Math.abs(vx[k]) > 0.02 || Math.abs(vy[k]) > 0.02)) moving = true;
      }
      draw();
      if (moving || coarse) frame = requestAnimationFrame(step);
    };
    const wake = () => { if (!frame && visible && !reduce) frame = requestAnimationFrame(step); };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
      targetStrength = px >= -R && py >= -R && px <= w + R && py <= h + R ? 1 : 0;
      wake();
    };
    const onLeave = () => { targetStrength = 0; wake(); };

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) wake(); });
    io.observe(canvas);
    const ro = new ResizeObserver(() => build());
    ro.observe(canvas);
    const mo = new MutationObserver(() => { pal = readPalette(canvas); draw(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    build();
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      if (coarse) wake();
    }
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect(); ro.disconnect(); mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`dot-field ${className}`} />;
}
