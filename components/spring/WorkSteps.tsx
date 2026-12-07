"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Art, ROWS } from "@/components/home/SelectedWork";
import Pixel, { type GlyphName } from "./Pixel";

/* Selected work as a pinned index. Left: a sticky column with the active
   project's name and a numbered, ruled list of all five. Right: one large
   textured panel per project with its interface artifact on top. The
   list follows whichever panel is centred on screen; clicking a number
   scrolls to its panel. Below 900px the column stops sticking and each
   panel carries its own caption. */

const GLYPH: GlyphName[] = ["lock", "eye", "braces", "spark", "link"];
const TEX = ["a", "b", "c", "d", "e"];

export default function WorkSteps() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const go = (i: number) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    refs.current[i]?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
  };

  const r = ROWS[active];

  return (
    <section id="work" className="ws" aria-labelledby="work-h">
      <div className="sw-wrap ws__grid">
        <div className="ws__side">
          <div className="ws__sticky">
            <p className="sk">Selected work</p>
            <Pixel name={GLYPH[active]} size={28} className="ws__glyph" />
            <h2 id="work-h" className="ws__h" aria-live="polite">{r.t}.</h2>
            <p className="ws__d">{r.d}</p>
            <ol className="ws__list">
              {ROWS.map((row, i) => (
                <li key={row.t}>
                  <button type="button" onClick={() => go(i)} aria-current={i === active ? "true" : undefined}>
                    <span className="ws__n tnum">{i + 1}</span>
                    <span>{row.t}</span>
                    <span className="ws__c">{row.study ? row.study.year : "In progress"}</span>
                  </button>
                </li>
              ))}
            </ol>
            <Link href="/work" className="sb sb--dark ws__all">All case studies</Link>
          </div>
        </div>

        <ol className="ws__panels">
          {ROWS.map((row, i) => {
            const art = <div className="ws__art"><Art kind={row.art} /></div>;
            return (
              <li key={row.t} ref={(el) => { refs.current[i] = el; }} data-i={i} className="ws__panel" data-tex={TEX[i]}>
                {row.study
                  ? <Link href={row.study.href} className="ws__link" data-cursor="Explore" aria-label={`${row.t}: ${row.study.label}`}>{art}</Link>
                  : art}
                <div className="ws__cap">
                  <p><b>{row.t}.</b> {row.c}</p>
                  {row.study
                    ? <Link href={row.study.href}>{row.study.label} ↗</Link>
                    : <span>Case study in progress</span>}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
