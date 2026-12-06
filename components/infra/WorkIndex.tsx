"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/projects";
import { ProjectCard } from "@/components/ProjectTile";
import { ReadMarker } from "@/components/Progress";

/* Editorial index for the rest of the work. Each row is a plain link;
   on desktop a preview of the project follows the cursor, eased so it
   trails rather than sticks. Touch and keyboard users get the full row
   (title, category, year) without needing the preview. */
export default function WorkIndex({ projects, start = 1 }: { projects: Project[]; start?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const el = box.current, ul = list.current;
    if (!el || !ul) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tx = 0, ty = 0, x = 0, y = 0, frame = 0;
    const loop = () => {
      x += (tx - x) * (reduce ? 1 : 0.16); y += (ty - y) * (reduce ? 1 : 0.16);
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      const r = ul.getBoundingClientRect();
      tx = e.clientX - r.left + 28; ty = e.clientY - r.top - 120;
      if (!frame) frame = requestAnimationFrame(loop);
    };
    ul.addEventListener("pointermove", onMove);
    return () => { ul.removeEventListener("pointermove", onMove); cancelAnimationFrame(frame); };
  }, []);

  const current = projects.find((p) => p.id === hover);

  return (
    <div className="windex">
      <ol ref={list} className="windex__list" onPointerLeave={() => setHover(null)}>
        {projects.map((p, i) => (
          <li key={p.id}>
            <Link
              href={p.slug}
              className="windex__row"
              data-on={hover === p.id ? "true" : undefined}
              onPointerEnter={() => setHover(p.id)}
            >
              <span className="windex__n tnum">{String(start + i).padStart(2, "0")}</span>
              <span className="windex__t">{p.title}</span>
              <span className="windex__c">{p.subtitle}</span>
              <span className="windex__y tnum">{p.year}</span>
              <span className="windex__r"><ReadMarker slug={p.slug} /></span>
            </Link>
          </li>
        ))}
      </ol>
      <div ref={box} className="windex__preview" data-show={current ? "true" : "false"} aria-hidden="true">
        {projects.map((p) => (
          <div key={p.id} className="windex__frame" data-on={p.id === hover ? "true" : undefined}>
            {p.id === hover && <ProjectCard project={p} />}
          </div>
        ))}
      </div>
    </div>
  );
}
