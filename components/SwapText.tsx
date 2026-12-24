"use client";

import { cssMs } from "@/lib/css-ms";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

/* transitions.dev · Text states swap (04). When `text` changes, the old
   label exits up with a blur, the new one enters from below. The CSS
   lives in app/transitions.css under .t-text-swap. */
type Phase = "" | "is-exit" | "is-enter-start";

export default function SwapText({ text }: { text: string }) {
  const [shown, setShown] = useState(text);
  const [target, setTarget] = useState(text);
  const [phase, setPhase] = useState<Phase>("");
  const el = useRef<HTMLSpanElement>(null);

  /* A new label starts the exit (derived during render, not in an effect) */
  if (text !== target) { setTarget(text); setPhase("is-exit"); }

  useEffect(() => {
    if (phase === "is-exit") {
      const dur = cssMs("--text-swap-dur", 150);
      const t = window.setTimeout(() => { setShown(target); setPhase("is-enter-start"); }, dur);
      return () => window.clearTimeout(t);
    }
  }, [phase, target]);

  /* The new label is in its enter-start pose: force a reflow, then release
     it so it transitions back to rest (the skill's step 3). React state
     catches up on the next tick. */
  useLayoutEffect(() => {
    const node = el.current;
    if (phase !== "is-enter-start" || !node) return;
    void node.offsetHeight;
    node.classList.remove("is-enter-start");
    const t = window.setTimeout(() => setPhase(""), 0);
    return () => window.clearTimeout(t);
  }, [phase]);

  return <span ref={el} className={`t-text-swap${phase ? ` ${phase}` : ""}`}>{shown}</span>;
}
