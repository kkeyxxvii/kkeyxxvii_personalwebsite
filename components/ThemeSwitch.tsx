"use client";

import { useSyncExternalStore } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Sun03Icon, Moon02Icon } from "@hugeicons/core-free-icons";

/* One button, one click: light ↔ dark.
   The inline script in <head> sets data-theme before first paint (it still
   honours an older saved "system" choice); this reads that value and flips
   it, saving the explicit choice. */

const KEY = "theme";
type Theme = "light" | "dark";

function read(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

export default function ThemeSwitch() {
  const theme = useSyncExternalStore<Theme>(subscribe, read, () => "light");
  const next: Theme = theme === "dark" ? "light" : "dark";

  function toggle() {
    const root = document.documentElement;
    root.classList.add("theme-switching");
    window.setTimeout(() => root.classList.remove("theme-switching"), 400);
    root.dataset.theme = next;
    try { localStorage.setItem(KEY, next); } catch { /* not persisted this visit */ }
  }

  return (
    <button
      type="button"
      className="theme-toggle t-icon-swap"
      data-mode={theme}
      data-state={theme === "dark" ? "b" : "a"}
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      {/* transitions.dev icon swap: the icon shows where a click takes you */}
      <span className="t-icon" data-icon="a" aria-hidden="true">
        <HugeiconsIcon icon={Moon02Icon} size={16} strokeWidth={1.8} />
      </span>
      <span className="t-icon" data-icon="b" aria-hidden="true">
        <HugeiconsIcon icon={Sun03Icon} size={16} strokeWidth={1.8} />
      </span>
    </button>
  );
}
