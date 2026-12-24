"use client";

/* Native motion primitives, built on the browser's Web Animations API and
   IntersectionObserver. No animation library.

   Covers exactly what the site uses: initial / animate / exit / whileInView
   (once, with margin) / whileHover / whileTap on any element, keyframe
   arrays, repeat and repeatType, and AnimatePresence in default and "wait"
   modes. Anything outside that surface is not implemented on purpose. */

import {
  Children, Fragment, createContext, createElement, forwardRef, isValidElement,
  useContext, useEffect, useLayoutEffect, useReducer, useRef, useState,
  type ComponentPropsWithoutRef, type CSSProperties, type ForwardRefExoticComponent,
  type JSX, type ReactElement, type ReactNode, type Ref, type RefAttributes, type RefObject,
} from "react";

type Value = number | string;
export type Target = { [key: string]: Value | Value[] };

export interface Transition {
  duration?: number;
  delay?: number;
  ease?: string | number[];
  repeat?: number;
  repeatType?: "loop" | "reverse" | "mirror";
  repeatDelay?: number;
}

export interface MotionProps {
  initial?: Target | false;
  animate?: Target;
  exit?: Target;
  whileInView?: Target;
  whileHover?: Target;
  whileTap?: Target;
  viewport?: { once?: boolean; margin?: string; amount?: number };
  transition?: Transition;
  /** Optional timing for `exit` only (e.g. a quicker close than open). */
  exitTransition?: Transition;
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const TRANSFORM = new Set(["x", "y", "scale", "scaleX", "scaleY", "rotate"]);
const DEFAULTS: Record<string, Value> = { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rotate: 0, opacity: 1 };

const NAMED_EASE: Record<string, string> = {
  linear:    "linear",
  easeIn:    "cubic-bezier(0.42, 0, 1, 1)",
  easeOut:   "cubic-bezier(0, 0, 0.58, 1)",
  easeInOut: "cubic-bezier(0.42, 0, 0.58, 1)",
};
const toEasing = (e?: string | number[]) =>
  Array.isArray(e) ? `cubic-bezier(${e.join(", ")})` : (e && NAMED_EASE[e]) || "cubic-bezier(0.25, 0.1, 0.25, 1)";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* `background` is a shorthand the browser cannot interpolate; a plain
   colour value is animated as background-color instead. */
const cssKey = (k: string, v: Value) =>
  k === "background" && typeof v === "string" && !/gradient|url\(/.test(v) ? "backgroundColor" : k;

const withUnit = (k: string, v: Value): string => {
  if (typeof v !== "number") return v;
  if (k === "rotate") return `${v}deg`;
  if (k === "opacity" || k.startsWith("scale")) return `${v}`;
  return `${v}px`;
};

function transformOf(vals: Record<string, Value>): string {
  const p: string[] = [];
  if (vals.x !== undefined || vals.y !== undefined) p.push(`translate(${withUnit("x", vals.x ?? 0)}, ${withUnit("y", vals.y ?? 0)})`);
  if (vals.scale  !== undefined) p.push(`scale(${vals.scale})`);
  if (vals.scaleX !== undefined) p.push(`scaleX(${vals.scaleX})`);
  if (vals.scaleY !== undefined) p.push(`scaleY(${vals.scaleY})`);
  if (vals.rotate !== undefined) p.push(`rotate(${withUnit("rotate", vals.rotate)})`);
  return p.length ? p.join(" ") : "none";
}

const lastOf  = (v: Value | Value[]) => (Array.isArray(v) ? v[v.length - 1] : v);
const firstOf = (v: Value | Value[]) => (Array.isArray(v) ? v[0] : v);

/* Transform parts are tracked separately so animating `scale` alone keeps
   the element's current translate, the way framer-motion's values did. */
function frameCss(vals: Record<string, Value>, keys: string[]): Record<string, string> {
  const out: Record<string, string> = {};
  let hasTransform = false;
  for (const k of keys) {
    if (TRANSFORM.has(k)) { hasTransform = true; continue; }
    out[cssKey(k, vals[k])] = withUnit(k, vals[k]);
  }
  if (hasTransform) {
    const t: Record<string, Value> = {};
    for (const k of TRANSFORM) if (vals[k] !== undefined) t[k] = vals[k];
    out.transform = transformOf(t);
  }
  return out;
}

function buildFrames(target: Target, state: Record<string, Value>): Keyframe[] {
  const keys = Object.keys(target);
  const len = Math.max(1, ...keys.map((k) => (Array.isArray(target[k]) ? (target[k] as Value[]).length : 1)));
  const frames: Keyframe[] = [];
  for (let i = 0; i < len; i++) {
    const merged: Record<string, Value> = { ...state };
    for (const k of keys) {
      const v = target[k];
      merged[k] = Array.isArray(v) ? v[Math.round((i * (v.length - 1)) / Math.max(1, len - 1))] : v;
    }
    frames.push(frameCss(merged, keys) as Keyframe);
  }
  return frames;
}

/** Inline style for a target's first frame — used for the server render. */
function staticStyle(target: Target): CSSProperties {
  const vals: Record<string, Value> = {};
  for (const k of Object.keys(target)) vals[k] = firstOf(target[k]);
  return frameCss(vals, Object.keys(target)) as CSSProperties;
}

type Slot = { anim?: Animation };

function play(
  el: HTMLElement, target: Target, t: Transition | undefined,
  state: Record<string, Value>, slot: Slot, onDone?: () => void,
) {
  const frames = buildFrames(target, state);
  for (const k of Object.keys(target)) state[k] = lastOf(target[k]);

  // Hand over from whatever is running on this channel without a jump.
  if (slot.anim) {
    try { slot.anim.commitStyles(); } catch { /* element not rendered */ }
    slot.anim.cancel();
    slot.anim = undefined;
  }

  const loops = t?.repeat === Infinity || (t?.repeat ?? 0) > 0;
  if (reducedMotion()) {
    Object.assign(el.style, loops ? frames[0] : frames[frames.length - 1]);
    onDone?.();
    return;
  }

  const duration = (t?.duration ?? 0.35) * 1000;
  let total = duration;
  let keyframes = frames;
  const segmentEase = toEasing(t?.ease);

  if (frames.length > 1) {
    // Framer eases each segment of a keyframe array, not the whole run.
    keyframes = frames.map((f) => ({ ...f, easing: segmentEase }));
    if (loops && t?.repeatDelay) {
      total = duration + t.repeatDelay * 1000;
      const span = duration / total;
      keyframes = keyframes.map((f, i) => ({ ...f, offset: (i / (keyframes.length - 1)) * span }));
      keyframes.push({ ...keyframes[keyframes.length - 1], offset: 1 });
    }
  }

  const anim = el.animate(keyframes, {
    duration:   total,
    delay:      (t?.delay ?? 0) * 1000,
    easing:     frames.length > 1 ? "linear" : segmentEase,
    iterations: loops ? (t!.repeat === Infinity ? Infinity : t!.repeat! + 1) : 1,
    direction:  t?.repeatType === "reverse" || t?.repeatType === "mirror" ? "alternate" : "normal",
    fill:       loops ? "none" : "both",
  });
  slot.anim = anim;

  if (!loops) {
    anim.onfinish = () => {
      try { anim.commitStyles(); } catch { /* element not rendered */ }
      anim.cancel();
      if (slot.anim === anim) slot.anim = undefined;
      onDone?.();
    };
  }
}

/* ── Presence ─────────────────────────────────────────────── */
interface PresenceApi { register(id: number): void; unregister(id: number): void; done(id: number): void }
const PresenceContext = createContext<{ isPresent: boolean; api: PresenceApi } | null>(null);
let uid = 0;

function PresenceChild({ isPresent, onExitComplete, children }: {
  isPresent: boolean; onExitComplete: () => void; children?: ReactNode;
}) {
  const pending = useRef(new Set<number>());
  const present = useRef(isPresent);
  const complete = useRef(onExitComplete);
  present.current = isPresent;
  complete.current = onExitComplete;

  const api = useRef<PresenceApi>({
    register:   (id) => { pending.current.add(id); },
    unregister: (id) => { pending.current.delete(id); },
    done: (id) => {
      pending.current.delete(id);
      if (!present.current && pending.current.size === 0) complete.current();
    },
  }).current;

  useEffect(() => {
    if (!isPresent && pending.current.size === 0) onExitComplete();
  }, [isPresent, onExitComplete]);

  return createElement(PresenceContext.Provider, { value: { isPresent, api } }, children);
}

const keyOf = (el: ReactElement) => String(el.key ?? "");

/** Keeps removed children mounted until their `exit` animation finishes.
    mode="wait" holds the incoming child until the outgoing one is gone. */
export function AnimatePresence({ children, mode }: { children?: ReactNode; mode?: "wait" | "sync" | "popLayout" }) {
  const current = Children.toArray(children).filter(isValidElement) as ReactElement[];
  const previous = useRef<ReactElement[]>([]);
  const exiting = useRef(new Map<string, ReactElement>());
  const [, rerender] = useReducer((n: number) => n + 1, 0);

  const currentKeys = new Set(current.map(keyOf));
  for (const el of previous.current) {
    const k = keyOf(el);
    if (!currentKeys.has(k) && !exiting.current.has(k)) exiting.current.set(k, el);
  }
  for (const k of currentKeys) exiting.current.delete(k);

  useIsoLayoutEffect(() => { previous.current = current; });

  const finish = (k: string) => {
    if (exiting.current.delete(k)) rerender();
  };

  // Same key as when it was present, so React keeps the instance and the
  // exit plays on the element the visitor was looking at.
  const leaving = [...exiting.current.entries()].map(([k, el]) =>
    createElement(PresenceChild, { key: k, isPresent: false, onExitComplete: () => finish(k) }, el));
  const staying = current.map((el) =>
    createElement(PresenceChild, { key: keyOf(el), isPresent: true, onExitComplete: () => {} }, el));

  const out = mode === "wait" && leaving.length ? leaving : [...staying, ...leaving];
  return createElement(Fragment, null, out);
}

/* ── useInView ───────────────────────────────────────────── */
export function useInView(ref: RefObject<Element | null>, opts: { once?: boolean; margin?: string; amount?: number } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (opts.once) io.disconnect();
      } else if (!opts.once) setInView(false);
    }, { rootMargin: opts.margin ?? "0px", threshold: opts.amount ?? 0 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, opts.once, opts.margin, opts.amount]);
  return inView;
}

/* ── motion.<tag> ───────────────────────────────────────── */
type Tags = keyof JSX.IntrinsicElements;
type MotionComponent<T extends Tags> = ForwardRefExoticComponent<
  Omit<ComponentPropsWithoutRef<T>, keyof MotionProps> & MotionProps & RefAttributes<Element>
>;

function assignRef<T>(ref: Ref<T> | undefined, value: T) {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as { current: T }).current = value;
}

function create(tag: string) {
  const Component = forwardRef<HTMLElement, MotionProps & Record<string, unknown>>(function Motion(props, forwarded) {
    const {
      initial, animate, exit, whileInView, whileHover, whileTap, viewport, transition, exitTransition,
      style, onPointerEnter, onPointerLeave, onPointerDown, onPointerUp, ...rest
    } = props as MotionProps & {
      style?: CSSProperties;
      onPointerEnter?: (e: PointerEvent) => void; onPointerLeave?: (e: PointerEvent) => void;
      onPointerDown?: (e: PointerEvent) => void;  onPointerUp?: (e: PointerEvent) => void;
    } & Record<string, unknown>;

    const el = useRef<HTMLElement | null>(null);
    const presence = useContext(PresenceContext);

    // Starting values: `initial`, or — with initial={false} — straight to `animate`.
    const start = initial === false ? animate : initial;
    const [startStyle] = useState<CSSProperties>(() => (start ? staticStyle(start) : {}));
    const state = useRef<Record<string, Value>>({});
    const main = useRef<Slot>({}).current;
    const gesture = useRef<Slot>({}).current;
    const snapshot = useRef<Target | null>(null);
    const mounted = useRef(false);
    const animateKey = animate ? JSON.stringify(animate) : "";

    useIsoLayoutEffect(() => {
      if (start) for (const k of Object.keys(start)) state.current[k] = firstOf(start[k]);
    }, []);

    // animate: on mount (unless initial={false}) and whenever it changes
    useEffect(() => {
      const node = el.current;
      if (!node || !animate) return;
      if (!mounted.current && initial === false) return;
      play(node, animate, transition, state.current, main);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [animateKey]);

    useEffect(() => {
      mounted.current = true;
      return () => {
        mounted.current = false;
        main.anim?.cancel();
        gesture.anim?.cancel();
        if (start) for (const k of Object.keys(start)) state.current[k] = firstOf(start[k]);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // whileInView — every use on the site is once:true
    useEffect(() => {
      const node = el.current;
      if (!node || !whileInView) return;
      const io = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        play(node, whileInView, transition, state.current, main);
        if (viewport?.once !== false) io.disconnect();
      }, { rootMargin: viewport?.margin ?? "0px", threshold: viewport?.amount ?? 0 });
      io.observe(node);
      return () => io.disconnect();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // exit, when an AnimatePresence parent removes this subtree
    const exitId = useRef(0);
    useEffect(() => {
      if (!presence || !exit) return;
      const id = (exitId.current = ++uid);
      presence.api.register(id);
      return () => presence.api.unregister(id);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [presence?.api, !!exit]);

    useEffect(() => {
      if (!presence || presence.isPresent || !exit) return;
      const node = el.current;
      if (!node) { presence.api.done(exitId.current); return; }
      play(node, exit, exitTransition ?? transition, state.current, main, () => presence.api.done(exitId.current));
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [presence?.isPresent]);

    // Gestures return to exactly what was there before they started.
    const capture = (g: Target) => {
      const node = el.current!;
      const cs = getComputedStyle(node);
      const back: Target = {};
      for (const k of Object.keys(g)) {
        back[k] = TRANSFORM.has(k) || k === "opacity"
          ? (state.current[k] ?? DEFAULTS[k])
          : cs.getPropertyValue(cssKey(k, String(lastOf(g[k]))).replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`));
      }
      return back;
    };
    const enterGesture = (g?: Target) => {
      if (!g || !el.current) return;
      snapshot.current ??= capture(g);
      play(el.current, g, transition, { ...state.current }, gesture);
    };
    const leaveGesture = () => {
      if (!snapshot.current || !el.current) return;
      play(el.current, snapshot.current, transition, { ...state.current }, gesture);
      snapshot.current = null;
    };

    return createElement(tag, {
      ...rest,
      ref: (node: HTMLElement | null) => { el.current = node; assignRef(forwarded, node); },
      style: { ...style, ...startStyle },
      onPointerEnter: (e: PointerEvent) => { onPointerEnter?.(e); enterGesture(whileHover); },
      onPointerLeave: (e: PointerEvent) => { onPointerLeave?.(e); leaveGesture(); },
      onPointerDown:  (e: PointerEvent) => { onPointerDown?.(e); if (whileTap) enterGesture(whileTap); },
      onPointerUp:    (e: PointerEvent) => { onPointerUp?.(e); if (whileTap) leaveGesture(); },
    });
  });
  Component.displayName = `motion.${tag}`;
  return Component;
}

const cache = new Map<string, ReturnType<typeof create>>();
export const motion = new Proxy({} as { [K in Tags]: MotionComponent<K> }, {
  get(_, tag: string) {
    if (!cache.has(tag)) cache.set(tag, create(tag));
    return cache.get(tag);
  },
});
