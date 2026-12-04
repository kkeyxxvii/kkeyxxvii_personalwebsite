import { useSyncExternalStore } from "react";
import { visibleProjects } from "@/lib/projects";

/* Which case studies this visitor has read to the end.
   Kept in this browser only (localStorage) — it is a convenience for the
   reader, never sent anywhere. Every read and write is guarded: private
   windows and blocked storage simply mean nothing is remembered. */

const KEY = "kp-read-v1";
const EVT = "kp-progress";
const EMPTY: string[] = [];
let cache: string[] | null = null;

function load(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(v) ? v.filter((s): s is string => typeof s === "string") : [];
  } catch {
    return [];
  }
}

function getRead(): string[] {
  if (cache === null) cache = load();
  return cache;
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; cb(); } };
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", onStorage);   // other tabs
  return () => { window.removeEventListener(EVT, cb); window.removeEventListener("storage", onStorage); };
}

/** Marks a case study as read. Returns true only the first time. */
export function markRead(slug: string): boolean {
  const cur = getRead();
  if (cur.includes(slug)) return false;
  cache = [...cur, slug];
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* not remembered */ }
  window.dispatchEvent(new Event(EVT));
  clearPlace(slug);
  return true;
}

export const TOTAL_STUDIES = visibleProjects.length;

/** Counts only published studies, so a hidden one never skews the total. */
export function countRead(list: string[]) {
  return visibleProjects.filter((p) => list.includes(p.slug)).length;
}

/** Studies read right now, outside React (e.g. in a scroll handler). */
export function readCountNow() {
  return countRead(getRead());
}

/** The list of read slugs. Empty on the server and during hydration. */
export function useReadList(): string[] {
  return useSyncExternalStore(subscribe, getRead, () => EMPTY);
}

/* ── Where the reader stopped (unfinished studies) ──────────────
   Zeigarnik: an unfinished task stays on the mind, so the site offers
   a way back in. Stored per study as a 0–1 position plus a timestamp;
   cleared once the study is read to the end. Same guards as above. */
export type Place = { p: number; t: number };
type Places = Record<string, Place>;
const PKEY = "kp-place-v1";
const EMPTY_PLACES: Places = {};
let pcache: Places | null = null;

function loadPlaces(): Places {
  try {
    const v = JSON.parse(localStorage.getItem(PKEY) || "{}");
    if (!v || typeof v !== "object" || Array.isArray(v)) return {};
    const out: Places = {};
    for (const [k, x] of Object.entries(v as Record<string, Place>)) {
      if (x && typeof x.p === "number" && typeof x.t === "number") out[k] = { p: x.p, t: x.t };
    }
    return out;
  } catch {
    return {};
  }
}
function getPlaces(): Places {
  if (pcache === null) pcache = loadPlaces();
  return pcache;
}
function subscribePlaces(cb: () => void) {
  const onStorage = (e: StorageEvent) => { if (e.key === PKEY) { pcache = null; cb(); } };
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", onStorage);
  return () => { window.removeEventListener(EVT, cb); window.removeEventListener("storage", onStorage); };
}
function writePlaces(next: Places) {
  pcache = next;
  try { localStorage.setItem(PKEY, JSON.stringify(next)); } catch { /* not remembered */ }
  window.dispatchEvent(new Event(EVT));
}

/** Saves the reading position. Ignores the very top and the very end. */
export function savePlace(slug: string, p: number) {
  const cur = getPlaces();
  if (p < 0.05 || p >= 0.98) return;
  if (cur[slug] && Math.abs(cur[slug].p - p) < 0.02) return;   // no churn for tiny moves
  writePlaces({ ...cur, [slug]: { p: Math.round(p * 1000) / 1000, t: Date.now() } });
}

export function clearPlace(slug: string) {
  const cur = getPlaces();
  if (!cur[slug]) return;
  const { [slug]: _gone, ...rest } = cur;
  void _gone;
  writePlaces(rest);
}

export function placeNow(slug: string): Place | undefined {
  return getPlaces()[slug];
}

/** All saved places. Empty on the server and during hydration. */
export function usePlaces(): Places {
  return useSyncExternalStore(subscribePlaces, getPlaces, () => EMPTY_PLACES);
}

/** The most recently opened study that is started but not finished. */
export function useUnfinished() {
  const places = usePlaces();
  const read = useReadList();
  let best: { project: (typeof visibleProjects)[number]; place: Place } | null = null;
  for (const project of visibleProjects) {
    const place = places[project.slug];
    if (!place || read.includes(project.slug)) continue;
    if (!best || place.t > best.place.t) best = { project, place };
  }
  return best;
}
