"use client";

import { useEffect } from "react";
import { useReadList, countRead, TOTAL_STUDIES } from "@/lib/progress";

/* Progress and reward primitives. One accent (brand blue) for progress,
   green only for "complete". Every indicator carries text or an
   accessible label, so nothing depends on colour. Styles: app/liquid.css
   (section "Progress & rewards"). */

/* ── Drawn checkmark: the one success glyph used everywhere ── */
export function Check({ size = 16, draw = false }: { size?: number; draw?: boolean }) {
  return (
    <svg className={`pg-check ${draw ? "pg-check--draw" : ""}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 12.5 10 17.5 19 7" pathLength={1} />
    </svg>
  );
}

/* ── Ring: value 0–1. Complete rings turn into a check ───── */
export function ProgressRing({ value, size = 28, label }: { value: number; size?: number; label: string }) {
  const v = Math.max(0, Math.min(1, value));
  const done = v >= 1;
  return (
    <span className={`pg-ring ${done ? "is-done" : ""}`} role="img" aria-label={label} style={{ width: size, height: size }}>
      <svg viewBox="0 0 36 36" width={size} height={size} aria-hidden="true">
        <circle className="pg-ring__track" cx="18" cy="18" r="15.5" />
        <circle className="pg-ring__bar" cx="18" cy="18" r="15.5" pathLength={1} style={{ strokeDashoffset: 1 - v }} />
      </svg>
      {done && <Check size={Math.round(size * 0.5)} />}
    </span>
  );
}

/* ── Segmented bar: one segment per milestone ─────────────── */
export function Segments({ done, total, label }: { done: number; total: number; label: string }) {
  return (
    <span className="pg-segs" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-valuetext={`${done} of ${total}`}>
      {Array.from({ length: total }, (_, i) => <span key={i} className="pg-seg" data-on={i < done} style={{ "--i": i, "--n": total } as React.CSSProperties} />)}
    </span>
  );
}

/* ── Marker on a project tile once its study has been read ── */
export function ReadMarker({ slug }: { slug: string }) {
  const read = useReadList().includes(slug);
  if (!read) return null;
  return (
    <span className="chip pg-read">
      <Check size={12} /> Read
    </span>
  );
}

/* ── Tally for the work archive ───────────────────────────── */
export function ReadingTally() {
  const n = countRead(useReadList());
  const all = n === TOTAL_STUDIES;
  return (
    <div className="pg-tally" aria-live="polite">
      <div className="flex items-center justify-between gap-3">
        <span className="kicker" style={{ margin: 0 }}>
          {n === 0 ? "Your reading" : all ? "All read" : "Read so far"}
        </span>
        <span className="pg-tally__n tnum">
          {all ? <><Check size={13} /> {n} of {TOTAL_STUDIES}</> : <>{n} of {TOTAL_STUDIES}</>}
        </span>
      </div>
      <Segments done={n} total={TOTAL_STUDIES} label="Case studies read" />
      {n === 0 && <p className="pg-tally__hint">Finish a case study and it is ticked off here.</p>}
    </div>
  );
}

/* ── Completion toast with an optional micro-celebration ──── */
export type Completion = { count: number; total: number };

export function CompletionToast({ done, onClose }: { done: Completion; onClose: () => void }) {
  const all = done.count >= done.total;

  useEffect(() => {
    const t = window.setTimeout(onClose, all ? 9000 : 6500);
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", esc);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", esc); };
  }, [all, onClose]);

  return (
    <div className="pg-toast glass" role="status" aria-live="polite">
      <span className={`pg-toast__badge ${all ? "is-all" : ""}`}>
        <Check size={20} draw />
        {all && <span className="pg-burst" aria-hidden="true">{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}</span>}
      </span>
      <span className="flex-1 min-w-0">
        <span className="pg-toast__title">{all ? "Every case study read" : "Case study complete"}</span>
        <span className="pg-toast__sub tnum">
          {all ? "Thank you for taking the time — that's the whole archive." : `${done.count} of ${done.total} read`}
        </span>
        {!all && <Segments done={done.count} total={done.total} label="Case studies read" />}
      </span>
      <button type="button" className="pg-toast__close" onClick={onClose} aria-label="Dismiss">
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
    </div>
  );
}
