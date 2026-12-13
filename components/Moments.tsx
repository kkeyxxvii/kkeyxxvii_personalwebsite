"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MOMENTS, MOMENT_GROUPS, type Moment, type MomentGroup } from "@/lib/moments";

type Props = {
  /** Show only the highlights (home page) instead of every photo. */
  highlights?: boolean;
  /** Show the Config India / Fun Fest filter. */
  filters?: boolean;
  label?: string;
};

/* A scroll-snap carousel of 4:5 photos. Native horizontal scroll does the
   work (touch, trackpad, Shift+wheel); the arrows and keys just move it by
   one card. No autoplay. */
export default function Moments({ highlights = false, filters = false, label = "Moments" }: Props) {
  const [group, setGroup] = useState<MomentGroup | "All">("All");
  const items: Moment[] = MOMENTS.filter((m) => (highlights ? m.highlight : true))
    .filter((m) => group === "All" || m.group === group);

  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0") : 1;
    setIndex(Math.min(items.length - 1, Math.round(el.scrollLeft / step)));
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, [items.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => { el.removeEventListener("scroll", measure); ro.disconnect(); };
  }, [measure]);

  useEffect(() => { track.current?.scrollTo({ left: 0 }); }, [group]);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0")), behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div className="mo" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="mo__bar">
        {filters ? (
          <div className="mo__chips" role="group" aria-label="Filter photos">
            {(["All", ...MOMENT_GROUPS] as const).map((g) => (
              <button key={g} type="button" className="mo__chip" aria-pressed={group === g} onClick={() => setGroup(g)}>
                {g}
                <span className="tnum">{g === "All" ? MOMENTS.length : MOMENTS.filter((m) => m.group === g).length}</span>
              </button>
            ))}
          </div>
        ) : <span />}
        <div className="mo__nav" hidden={atStart && atEnd}>
          <span className="mo__count tnum" aria-live="polite">
            {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
          </span>
          <button type="button" className="mo__btn" onClick={() => move(-1)} disabled={atStart} aria-label="Previous photo">←</button>
          <button type="button" className="mo__btn" onClick={() => move(1)} disabled={atEnd} aria-label="Next photo">→</button>
        </div>
      </div>

      <ul
        ref={track}
        className="mo__track"
        tabIndex={0}
        aria-label={`${label}, ${items.length} photos. Use the arrow keys to scroll.`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
        }}
      >
        {items.map((m, i) => (
          <li key={m.src} className="mo__card" aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`}>
            <figure>
              <div className="mo__img">
                <Image src={m.src} alt={m.alt} width={1080} height={1350}
                  sizes="(min-width: 1200px) 360px, (min-width: 700px) 40vw, 78vw" />
              </div>
              <figcaption>
                <span className="mo__tag">{m.group}</span>
                {m.caption}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
