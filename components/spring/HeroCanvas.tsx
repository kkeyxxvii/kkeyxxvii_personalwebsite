"use client";

import { useEffect, useRef, useState } from "react";

/* Hero canvas. The server renders the hero as a static diagram: four tiles
   wired into the avatar. After hydration this component turns the tiles and
   the avatar into objects you can pick up and move, FigJam-style, while the
   dashed connectors re-route every frame.

   Rules
   · Movable: elements marked [data-obj] (the tiles and the avatar card).
     The headline, intro, buttons and stats never move.
   · Safe zone: an object dropped on the text column slides out of the way.
   · Pointer Events for mouse, pen and touch. Touch needs a 200 ms press, so
     a quick swipe still scrolls the page. Off below 768 px.
   · Keyboard: Tab to an object, arrows move 16 px (Shift: 64), Enter or
     Space picks up and drops, Escape returns it to where it was.
   · Positions persist in localStorage; Reset clears them. */

const KEY = "kk:hero-canvas:v1";
const SEEN = "kk:hero-canvas:moved";
const GRID = 24;          // the pixel field's pitch, so drops land on the dots
const STEP = 16;
const BIG_STEP = 64;
const GAP = 16;           // breathing room kept around the text column
const PRESS_MS = 200;
const SLOP = 8;           // px of finger travel that cancels a long-press
const SETTLE_MS = 150;
const SLIDE_MS = 280;

type Obj = {
  el: HTMLElement;
  id: string;
  label: string;
  bx: number; by: number;   // untransformed top-left inside the hero
  w: number; h: number;
  dx: number; dy: number;   // current offset
};

type Rect = { l: number; t: number; r: number; b: number };

const hit = (a: Rect, b: Rect) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;

function readSaved(): Record<string, [number, number]> {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}

export default function HeroCanvas() {
  const svgRef = useRef<SVGSVGElement>(null);
  const youRef = useRef<HTMLSpanElement>(null);
  const selRef = useRef<HTMLSpanElement>(null);
  const api = useRef<{ reset: () => void } | null>(null);
  const [on, setOn] = useState(false);          // canvas behaviour active (≥768 px)
  const [moved, setMoved] = useState(false);    // any object off its origin
  const [hint, setHint] = useState(false);      // first-visit caption
  const [say, setSay] = useState("");           // polite live region

  useEffect(() => {
    const svg = svgRef.current;
    const host = svg?.closest<HTMLElement>(".sh");
    if (!svg || !host) return;

    const mqWide = window.matchMedia("(min-width: 768px)");
    const mqCalm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let objs: Obj[] = [];
    let enabled = false;
    let raf = 0;
    let animUntil = 0;
    let sayTimer = 0;
    let held: Obj | null = null;

    const announce = (msg: string, delay = 0) => {
      window.clearTimeout(sayTimer);
      /* A zero-width toggle makes a repeated message count as new text */
      sayTimer = window.setTimeout(() => setSay((prev) => (prev === msg ? `${msg}\u200B` : msg)), delay);
    };

    /* ── geometry ─────────────────────────────────── */
    const offsetIn = (el: HTMLElement) => {
      let x = 0, y = 0, n: HTMLElement | null = el;
      while (n && n !== host) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
      return { x, y };
    };
    const box = (o: Obj, dx = o.dx, dy = o.dy): Rect =>
      ({ l: o.bx + dx, t: o.by + dy, r: o.bx + dx + o.w, b: o.by + dy + o.h });

    /* The text column: everything that carries the message */
    const safeZone = (): Rect | null => {
      const H = host.getBoundingClientRect();
      const parts = host.querySelectorAll<HTMLElement>(".sh__eyebrow, .sh__h, .sh__lede, .sh__ctas, .sh__proof");
      if (!parts.length) return null;
      const z = { l: Infinity, t: Infinity, r: -Infinity, b: -Infinity };
      parts.forEach((p) => {
        const R = p.getBoundingClientRect();
        z.l = Math.min(z.l, R.left - H.left); z.t = Math.min(z.t, R.top - H.top);
        z.r = Math.max(z.r, R.right - H.left); z.b = Math.max(z.b, R.bottom - H.top);
      });
      return { l: z.l - GAP, t: z.t - GAP, r: z.r + GAP, b: z.b + GAP };
    };

    /* Keep an object fully inside the hero, clear of its white ring */
    const clamp = (o: Obj, dx: number, dy: number) => {
      const ring = 12;
      const W = host.clientWidth, Hh = host.clientHeight;
      return {
        dx: Math.min(Math.max(dx, ring - o.bx), W - ring - o.w - o.bx),
        dy: Math.min(Math.max(dy, ring - o.by), Hh - ring - o.h - o.by),
      };
    };

    /* If it lands on the text, slide it to the nearest clear side */
    const resolve = (o: Obj, dx: number, dy: number) => {
      const z = safeZone();
      let p = clamp(o, dx, dy);
      if (!z || !hit(box(o, p.dx, p.dy), z)) return { ...p, pushed: false };
      const b = box(o, p.dx, p.dy);
      const options = [
        { dx: p.dx - (b.r - z.l), dy: p.dy },
        { dx: p.dx + (z.r - b.l), dy: p.dy },
        { dx: p.dx, dy: p.dy - (b.b - z.t) },
        { dx: p.dx, dy: p.dy + (z.b - b.t) },
      ].map((c, i) => {
        const k = clamp(o, c.dx, c.dy);
        const ok = !hit(box(o, k.dx, k.dy), z);
        /* Prefer the sides: above and below the text sit the avatar and the stats */
        const weight = i < 2 ? 1 : 2.2;
        return { ...k, cost: Math.hypot(k.dx - p.dx, k.dy - p.dy) * weight + (ok ? 0 : 1e6) };
      }).sort((a, b2) => a.cost - b2.cost);
      p = { dx: options[0].dx, dy: options[0].dy };
      return { ...p, pushed: true };
    };

    const snap = (o: Obj, dx: number, dy: number) => {
      const W = host.clientWidth, Hh = host.clientHeight;
      const ox = (W % GRID) / 2, oy = (Hh % GRID) / 2;
      const cx = o.bx + dx + o.w / 2, cy = o.by + dy + o.h / 2;
      return {
        dx: dx + (ox + Math.round((cx - ox) / GRID) * GRID - cx),
        dy: dy + (oy + Math.round((cy - oy) / GRID) * GRID - cy),
      };
    };

    /* ── connectors ───────────────────────────────── */
    const NS = "http://www.w3.org/2000/svg";
    type Route = { tile: Obj; path: SVGPathElement; stops: SVGRectElement[] };
    let routes: Route[] = [];

    const buildRoutes = () => {
      svg.replaceChildren();
      routes = objs.filter((o) => o.id !== "avatar").map((tile, i) => {
        const g = document.createElementNS(NS, "g");
        g.setAttribute("class", "sh__journey");
        const path = document.createElementNS(NS, "path");
        path.setAttribute("id", `sh-route-${i}`);
        path.setAttribute("class", "sh__ray");
        g.appendChild(path);
        const stops = [0, 1, 2].map(() => {
          const r = document.createElementNS(NS, "rect");
          r.setAttribute("class", "sh__stop");
          r.setAttribute("width", "7"); r.setAttribute("height", "7");
          g.appendChild(r);
          return r;
        });
        /* A small square walking each route into the avatar */
        const walker = document.createElementNS(NS, "rect");
        walker.setAttribute("class", "sh__walker");
        for (const [k, v] of [["x", "-3"], ["y", "-3"], ["width", "6"], ["height", "6"]]) walker.setAttribute(k, v);
        const motion = document.createElementNS(NS, "animateMotion");
        motion.setAttribute("dur", "6s");
        motion.setAttribute("begin", `${i * -1.5}s`);
        motion.setAttribute("repeatCount", "indefinite");
        const mpath = document.createElementNS(NS, "mpath");
        mpath.setAttribute("href", `#sh-route-${i}`);
        motion.appendChild(mpath); walker.appendChild(motion); g.appendChild(walker);
        svg.appendChild(g);
        return { tile, path, stops };
      });
    };

    /* Selection outline + corner handles around the held object */
    const drawSel = () => {
      const sel = selRef.current;
      if (!sel) return;
      if (!held) { sel.hidden = true; return; }
      const b = box(held);
      const pad = held.id === "avatar" ? 9 : 12;
      sel.style.translate = `${b.l - pad}px ${b.t - pad}px`;
      sel.style.width = `${b.r - b.l + pad * 2}px`;
      sel.style.height = `${b.b - b.t + pad * 2}px`;
      sel.hidden = false;
    };
    const hold = (o: Obj | null) => {
      if (held && held !== o) held.el.classList.remove("is-held");
      held = o;
      o?.el.classList.add("is-held");
      drawSel();
    };

    const draw = () => {
      drawSel();
      const me = objs.find((o) => o.id === "avatar");
      if (!me) return;
      svg.setAttribute("viewBox", `0 0 ${host.clientWidth} ${host.clientHeight}`);
      const ax = me.bx + me.dx + me.w / 2, ay = me.by + me.dy + me.h / 2;
      const r = me.w / 2 + 3;
      for (const { tile, path, stops } of routes) {
        const tx = tile.bx + tile.dx + tile.w / 2, ty = tile.by + tile.dy + tile.h / 2;
        const s = tx < ax ? -1 : 1;
        const ex = ax + s * r;
        const bend = Math.abs(ex - tx) * 0.55;
        path.setAttribute("d", `M ${tx} ${ty} C ${tx} ${ay}, ${ex + s * bend} ${ay}, ${ex} ${ay}`);
        const len = path.getTotalLength();
        [0.3, 0.55, 0.8].forEach((f, j) => {
          const p = path.getPointAtLength(len * f);
          stops[j].setAttribute("x", String(p.x - 3.5));
          stops[j].setAttribute("y", String(p.y - 3.5));
        });
      }
    };

    /* Redraw every frame while something is moving or settling */
    const tick = () => {
      draw();
      raf = performance.now() < animUntil ? requestAnimationFrame(tick) : 0;
    };
    const animate = (ms: number) => {
      animUntil = Math.max(animUntil, performance.now() + (mqCalm.matches ? 0 : ms + 40));
      if (!raf) raf = requestAnimationFrame(tick);
    };

    /* ── state ────────────────────────────────────── */
    const place = (o: Obj, dx: number, dy: number, ms = 0) => {
      o.dx = dx; o.dy = dy;
      const d = mqCalm.matches ? 0 : ms;
      o.el.style.transition = `translate ${d}ms cubic-bezier(.2, 0, 0, 1), scale 150ms ease-out, box-shadow 150ms ease-out, transform 200ms ease-out`;
      o.el.style.translate = dx || dy ? `${dx}px ${dy}px` : "";
    };
    /* Last moved sits on top of the other tiles (still under the text column) */
    let stack: Obj[] = [];
    const raise = (o: Obj) => {
      if (o.id === "avatar") return;
      stack = [...stack.filter((x) => x !== o), o];
      stack.forEach((x, i) => { x.el.style.zIndex = String(2 + i); });
    };

    const save = () => {
      const anyMoved = objs.some((o) => Math.abs(o.dx) > 0.5 || Math.abs(o.dy) > 0.5);
      setMoved(anyMoved);
      try {
        if (anyMoved) localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(objs.map((o) => [o.id, [o.dx, o.dy]]))));
        else localStorage.removeItem(KEY);
      } catch { /* private mode: layout just won't persist */ }
    };
    const firstMove = () => {
      setHint(false);
      try { sessionStorage.setItem(SEEN, "1"); } catch { /* ignore */ }
    };

    const measure = () => {
      for (const o of objs) {
        const p = offsetIn(o.el);
        o.bx = p.x; o.by = p.y; o.w = o.el.offsetWidth; o.h = o.el.offsetHeight;
      }
    };
    /* After a resize, saved offsets may land on the text: settle them again */
    const relayout = () => {
      if (!enabled) return;
      measure();
      for (const o of objs) { const p = resolve(o, o.dx, o.dy); place(o, p.dx, p.dy); }
      draw();
    };

    /* ── pointer ──────────────────────────────────── */
    let drag: { o: Obj; id: number; px: number; py: number; dx0: number; dy0: number; x: number; y: number } | null = null;
    let press: { o: Obj; id: number; x: number; y: number; timer: number } | null = null;

    const showYou = (x: number, y: number, touch: boolean) => {
      const you = youRef.current;
      if (!you) return;
      const H = host.getBoundingClientRect();
      you.style.translate = `${x - H.left + 14}px ${y - H.top + (touch ? -44 : 16)}px`;
      you.hidden = false;
    };

    const begin = (o: Obj, e: PointerEvent) => {
      drag = { o, id: e.pointerId, px: e.clientX, py: e.clientY, dx0: o.dx, dy0: o.dy, x: e.clientX, y: e.clientY };
      try { o.el.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
      hold(o);
      raise(o);
      o.el.classList.add("is-dragging");
      host.classList.add("is-dragging");
      showYou(e.clientX, e.clientY, e.pointerType === "touch");
    };

    const onDown = (e: PointerEvent) => {
      if (!enabled || e.button !== 0) return;
      const o = objs.find((x) => x.el === e.currentTarget);
      if (!o) return;
      if (e.pointerType === "touch") {
        /* Long-press to lift; any real travel first means the user is scrolling */
        press = { o, id: e.pointerId, x: e.clientX, y: e.clientY,
          timer: window.setTimeout(() => { if (press) { begin(press.o, e); press = null; } }, PRESS_MS) };
        return;
      }
      e.preventDefault(); // no text selection or native image drag
      begin(o, e);
    };

    const onMove = (e: PointerEvent) => {
      if (press && e.pointerId === press.id && Math.hypot(e.clientX - press.x, e.clientY - press.y) > SLOP) {
        window.clearTimeout(press.timer); press = null;
      }
      if (!drag || e.pointerId !== drag.id) return;
      drag.x = e.clientX; drag.y = e.clientY;
      const { o } = drag;
      const p = clamp(o, drag.dx0 + drag.x - drag.px, drag.dy0 + drag.y - drag.py);
      place(o, p.dx, p.dy);
      showYou(e.clientX, e.clientY, e.pointerType === "touch");
      if (!raf) raf = requestAnimationFrame(tick);
      animUntil = performance.now() + 16;
    };

    const end = (e: PointerEvent) => {
      if (press && e.pointerId === press.id) { window.clearTimeout(press.timer); press = null; }
      if (!drag || e.pointerId !== drag.id) return;
      const { o } = drag;
      const travelled = Math.hypot(drag.x - drag.px, drag.y - drag.py) > 2;
      drag = null;
      o.el.classList.remove("is-dragging");
      hold(null);
      host.classList.remove("is-dragging");
      if (youRef.current) youRef.current.hidden = true;
      if (!travelled) return;
      const s = snap(o, o.dx, o.dy);
      const p = resolve(o, s.dx, s.dy);
      place(o, p.dx, p.dy, p.pushed ? SLIDE_MS : SETTLE_MS);
      animate(p.pushed ? SLIDE_MS : SETTLE_MS);
      save(); firstMove();
      announce(p.pushed ? `${o.label} moved, and slid clear of the text` : `${o.label} moved`);
    };

    /* Once a long-press has lifted an object, stop the page from scrolling */
    const onTouchMove = (e: TouchEvent) => { if (drag) e.preventDefault(); };

    /* ── keyboard ─────────────────────────────────── */
    const focusStart = new Map<Obj, { dx: number; dy: number }>();

    const onFocus = (e: FocusEvent) => {
      const o = objs.find((x) => x.el === e.currentTarget);
      if (o) focusStart.set(o, { dx: o.dx, dy: o.dy });
    };
    const onBlur = (e: FocusEvent) => {
      const o = objs.find((x) => x.el === e.currentTarget);
      if (o) focusStart.delete(o);
      if (o && held === o) { hold(null); announce(`${o.label} dropped`); }
    };

    const onKey = (e: KeyboardEvent) => {
      if (!enabled) return;
      const o = objs.find((x) => x.el === e.currentTarget);
      if (!o) return;
      if (!focusStart.has(o)) focusStart.set(o, { dx: o.dx, dy: o.dy });
      const step = e.shiftKey ? BIG_STEP : STEP;
      const dir: Record<string, [number, number]> = {
        ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step],
      };
      if (dir[e.key]) {
        e.preventDefault();
        const [mx, my] = dir[e.key];
        const p = resolve(o, o.dx + mx, o.dy + my);
        place(o, p.dx, p.dy, p.pushed ? SLIDE_MS : 90);
        animate(p.pushed ? SLIDE_MS : 90);
        save(); firstMove();
        announce(p.pushed ? `${o.label} moved, kept clear of the text` : `${o.label} moved`, 500);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const lift = held !== o;
        hold(lift ? o : null);
        if (lift) raise(o);
        announce(lift ? `${o.label} picked up. Arrow keys move it, Enter drops it.` : `${o.label} dropped`);
      } else if (e.key === "Escape") {
        const start = focusStart.get(o);
        if (!start || (start.dx === o.dx && start.dy === o.dy)) return;
        e.preventDefault();
        hold(null);
        place(o, start.dx, start.dy, SLIDE_MS);
        animate(SLIDE_MS);
        save();
        announce(`${o.label} returned`);
      }
    };

    /* ── enhance / restore ────────────────────────── */
    const els = Array.from(host.querySelectorAll<HTMLElement>("[data-obj]"));

    const enhance = () => {
      enabled = true;
      setOn(true);
      const saved = readSaved();
      objs = els.map((el) => ({
        el, id: el.dataset.obj!, label: el.dataset.label || "Object",
        bx: 0, by: 0, w: 0, h: 0, dx: 0, dy: 0,
      }));
      measure();
      for (const o of objs) {
        const el = o.el;
        el.classList.add("sh-obj");
        el.removeAttribute("aria-hidden");
        el.setAttribute("role", "button");
        el.setAttribute("tabindex", "0");
        el.setAttribute("aria-label", `${o.label}, movable`);
        el.setAttribute("aria-describedby", "sh-canvas-help");
        el.addEventListener("pointerdown", onDown);
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerup", end);
        el.addEventListener("pointercancel", end);
        el.addEventListener("keydown", onKey);
        el.addEventListener("focus", onFocus);
        el.addEventListener("blur", onBlur);
        el.querySelectorAll("img").forEach((img) => { img.draggable = false; });
        const s = saved[o.id];
        if (s) { const p = resolve(o, s[0], s[1]); place(o, p.dx, p.dy); }
      }
      buildRoutes();
      draw();
      const anyMoved = objs.some((o) => o.dx || o.dy);
      setMoved(anyMoved);
      let seen = false;
      try { seen = sessionStorage.getItem(SEEN) === "1"; } catch { /* ignore */ }
      setHint(!anyMoved && !seen);
    };

    const restore = () => {
      enabled = false;
      hold(null);
      setOn(false); setHint(false); setMoved(false);
      for (const o of objs) {
        const el = o.el;
        el.classList.remove("sh-obj", "is-held", "is-dragging");
        el.style.translate = ""; el.style.transition = ""; el.style.zIndex = "";
        for (const a of ["role", "tabindex", "aria-label", "aria-describedby"]) el.removeAttribute(a);
        if (o.id !== "avatar") el.setAttribute("aria-hidden", "true");
        el.removeEventListener("pointerdown", onDown);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerup", end);
        el.removeEventListener("pointercancel", end);
        el.removeEventListener("keydown", onKey);
        el.removeEventListener("focus", onFocus);
        el.removeEventListener("blur", onBlur);
      }
      objs = []; stack = [];
      svg.replaceChildren();
    };

    const sync = () => { if (mqWide.matches) { if (!enabled) enhance(); } else if (enabled) restore(); };
    sync();
    document.fonts?.ready.then(relayout);
    const ro = new ResizeObserver(relayout);
    ro.observe(host);
    mqWide.addEventListener("change", sync);
    host.addEventListener("touchmove", onTouchMove, { passive: false });

    api.current = {
      reset: () => {
        hold(null);
        for (const o of objs) place(o, 0, 0, SLIDE_MS);
        animate(SLIDE_MS);
        save();
        announce("Layout reset");
        objs[0]?.el.focus({ preventScroll: true });
      },
    };

    return () => {
      ro.disconnect();
      mqWide.removeEventListener("change", sync);
      host.removeEventListener("touchmove", onTouchMove);
      cancelAnimationFrame(raf);
      window.clearTimeout(sayTimer);
      if (press) window.clearTimeout(press.timer);
      if (enabled) restore();
    };
  }, []);

  return (
    <>
      <svg ref={svgRef} className="sh__rays" aria-hidden="true" />
      <span ref={selRef} className="sh__sel" hidden aria-hidden="true"><i /><i /><i /><i /></span>
      <span ref={youRef} className="sh__you" hidden aria-hidden="true">You</span>
      <p id="sh-canvas-help" className="sh__sr">
        Arrow keys move it, Shift with an arrow moves further, Enter or Space picks it up and drops it, Escape puts it back.
      </p>
      <p className="sh__sr" aria-live="polite">{say}</p>
      {on && (hint || moved) && (
        <div className="sh__tools">
          {moved ? (
            <button type="button" className="sh__reset" onClick={() => api.current?.reset()}>Reset layout</button>
          ) : (
            <p className="sh__hint" aria-hidden="true"><span className="sh__hint-i" />Drag the pieces, it&apos;s a canvas</p>
          )}
        </div>
      )}
    </>
  );
}
