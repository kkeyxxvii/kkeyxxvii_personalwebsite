"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "@/components/Progress";

export type RailItem = { id: string; label: string; n?: string };

/* Contextual navigation for long pages. One component, two postures:
   compact — a sticky glass toolbar that scrolls sideways;
   expanded (≥1280px with `split`) — a sticky glass side panel.
   The current section is tracked as you scroll and marked with
   aria-current, a tinted fill, bolder weight and (in the panel) a bar,
   so selection never depends on colour alone. Styles: app/liquid.css. */
export default function SectionRail({
  items, label, split = false, status, className = "",
}: {
  items: RailItem[];
  label: string;
  split?: boolean;
  status?: React.ReactNode;
  className?: string;
}) {
  const [current, setCurrent] = useState(items[0]?.id);
  const nav = useRef<HTMLElement>(null);

  /* The current section is the last one whose heading has passed 40% of
     the viewport. Read on scroll (one rAF per frame), so it is right
     after a jump, a reload or a link, not only during slow scrolling. */
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let id = items[0]?.id;
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= line) id = i.id;
      }
      setCurrent((c) => (c === id ? c : id));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [items]);

  /* Keep the current item visible inside a sideways-scrolling toolbar,
     without moving the page itself. */
  useEffect(() => {
    const bar = nav.current;
    const el = bar?.querySelector<HTMLElement>(`[data-id="${current}"]`);
    if (!bar || !el || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollTo({ left: el.offsetLeft - bar.clientWidth / 2 + el.offsetWidth / 2, behavior: "smooth" });
  }, [current]);

  return (
    <nav ref={nav} aria-label={label} className={`ctx-toolbar ${split ? "rail--split" : ""} no-print ${className}`}>
      {status && <span className="ctx-status">{status}</span>}
      {items.map((i, idx) => {
        const passed = idx < items.findIndex((x) => x.id === current);
        return (
        <a
          key={i.id}
          href={`#${i.id}`}
          data-id={i.id}
          className="rail-link"
          aria-current={current === i.id ? "true" : undefined}
          data-passed={passed}
          onClick={() => setCurrent(i.id)}
        >
          {i.n && <span className="rail-n" aria-hidden="true">{passed ? <Check size={12} /> : i.n}</span>}
          {i.label}
          {passed && <span className="sr-only">, read</span>}
        </a>
        );
      })}
    </nav>
  );
}
