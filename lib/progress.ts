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
