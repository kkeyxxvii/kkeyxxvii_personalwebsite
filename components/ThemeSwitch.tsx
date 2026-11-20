"use client";

import { useEffect, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Sun03Icon, Moon02Icon, ComputerIcon } from "@hugeicons/core-free-icons";

export type ThemePref = "light" | "dark" | "system";
const KEY = "theme";
const OPTIONS: { id: ThemePref; label: string; icon: typeof Sun03Icon }[] = [
  { id: "light",  label: "Light",  icon: Sun03Icon   },
  { id: "dark",   label: "Dark",   icon: Moon02Icon  },
  { id: "system", label: "System", icon: ComputerIcon },
];

const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

/* The inline script in <head> has already set data-theme before first
   paint; this only changes it afterwards. */
function apply(pref: ThemePref, animate: boolean) {
  const root = document.documentElement;
  const dark = pref === "dark" || (pref === "system" && systemDark());
  if (animate) {
    root.classList.add("theme-switching");
    window.setTimeout(() => root.classList.remove("theme-switching"), 400);
  }
  root.dataset.theme = dark ? "dark" : "light";
}

export default function ThemeSwitch() {
  const [pref, setPref] = useState<ThemePref>("system");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    let saved: ThemePref = "system";
    try {
      const v = localStorage.getItem(KEY);
      if (v === "light" || v === "dark" || v === "system") saved = v;
    } catch { /* storage blocked: stay on system */ }
    setPref(saved);
  }, []);

  /* While on System, follow the OS as it changes. */
  useEffect(() => {
    if (pref !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => apply("system", true);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [pref]);

  function choose(next: ThemePref) {
    setPref(next);
    try { localStorage.setItem(KEY, next); } catch { /* not persisted this visit */ }
    apply(next, true);
  }

  /* Radio-group keyboard model: arrows move and select. */
  function onKey(e: React.KeyboardEvent, i: number) {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1
               : e.key === "ArrowLeft"  || e.key === "ArrowUp"   ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const n = (i + step + OPTIONS.length) % OPTIONS.length;
    choose(OPTIONS[n].id);
    refs.current[n]?.focus();
  }

  const index = OPTIONS.findIndex((o) => o.id === pref);

  return (
    <div role="radiogroup" aria-label="Colour theme" className="theme-switch">
      <span aria-hidden="true" className="theme-switch__thumb" style={{ transform: `translateX(${index * 100}%)` }} />
      {OPTIONS.map((o, i) => (
        <button
          key={o.id}
          ref={(el) => { refs.current[i] = el; }}
          type="button"
          role="radio"
          aria-checked={pref === o.id}
          aria-label={`${o.label} theme`}
          title={o.label}
          tabIndex={pref === o.id ? 0 : -1}
          onClick={() => choose(o.id)}
          onKeyDown={(e) => onKey(e, i)}
          className="theme-switch__opt"
        >
          <HugeiconsIcon icon={o.icon} size={15} strokeWidth={1.8} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
