"use client";

/* Shared building blocks for the expressive layer (app/expressive.css).
   Native only: CSS animation, IntersectionObserver, rAF. */

import { PageHeader, SectionHeader } from "@/components/system";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { EMAIL, LINKEDIN, LOCATION } from "@/lib/site";
import Portrait from "@/components/editorial/Portrait";
import { usePathname } from "next/navigation";

/* ── One listener for every .spot card ─────────────
   Feeds the pointer position to cards that light where the pointer is.
   Delegated from the document so server-rendered markup only needs a
   class. Magnetic buttons and scroll parallax were retired: the system
   keeps one flat, consistent interaction language. */
export function InteractionRoot() {
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mag: HTMLElement | null = null;
    const release = () => { if (mag) { mag.style.removeProperty("--tx"); mag.style.removeProperty("--ty"); mag = null; } };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const t = e.target as Element | null;
      /* Light: glass surfaces and dark rooms light where the pointer is */
      const lit = t?.closest?.<HTMLElement>(".spot, .lg, .glow-room");
      if (lit) {
        const r = lit.getBoundingClientRect();
        lit.style.setProperty("--mx", `${e.clientX - r.left}px`);
        lit.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      /* Magnetic CTAs: a small pull toward the pointer, capped at 6px */
      if (calm) return;
      const m = t?.closest?.<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== mag) release();
      if (!m) return;
      mag = m;
      const r = m.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      m.style.setProperty("--tx", `${(dx * 6).toFixed(2)}px`);
      m.style.setProperty("--ty", `${(dy * 4).toFixed(2)}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", release);
    return () => { document.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", release); };
  }, []);
  return null;
}

/* ── Kinetic lines ─────────────────────────────────── */
export function Lines({ lines, start = 0 }: { lines: ReactNode[]; start?: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="kl">
          <span style={{ "--i": start + i } as CSSProperties}>{l}</span>
        </span>
      ))}
    </>
  );
}

/* ── Page hero ─────────────────────────────────────
   Kept for existing pages; it now renders the design system's page
   header so every page opens the same way. index/label become the meta
   line; size and orb are accepted but no longer change the look. */
export function PageHero({
  index, label, lines, lede, aside, children, id,
}: {
  index: string; label: string; lines: ReactNode[]; lede?: ReactNode; aside?: ReactNode;
  size?: "xxl" | "xl" | "l"; orb?: "right" | "left" | "center"; children?: ReactNode; id?: string;
}) {
  return (
    <>
      <PageHeader
        id={id}
        meta={[index, ...label.split(" · ")]}
        title={lines.map((l, i) => <span key={i}>{l}</span>)}
        lede={lede}
        aside={aside}
      />
      {children}
    </>
  );
}

/* ── Section head ── now the design system's section header ── */
export function SectionHead({
  title, kicker, action, id,
}: { num?: string; title: ReactNode; kicker?: string; action?: ReactNode; id?: string }) {
  return <SectionHeader title={title} kicker={kicker} action={action} id={id} />;
}

/* ── Marquee band ─────────────────────────────────── */
export function Band({ items, ghost }: { items: string[]; ghost?: string[] }) {
  const track = (list: string[], hidden = false) => (
    <div className="band__track" aria-hidden={hidden || undefined}>
      {list.map((t, i) => (
        <span key={i} className="band__item">{t}<span className="band__star" aria-hidden="true">✶</span></span>
      ))}
    </div>
  );
  return (
    <div className="band-wrap" role="presentation">
      {ghost && (
        <div className="band band--ghost" aria-hidden="true">{track(ghost, true)}{track(ghost, true)}</div>
      )}
      <div className="band band--heat">
        <p className="sr-only">{items.join(", ")}</p>
        {track(items, true)}{track(items, true)}
      </div>
    </div>
  );
}

/* ── Count-up number, once, when it enters view ──── */
export function CountUp({ to, suffix = "", duration = 1400 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  /* Server and no-JS render the real value; the count only runs once the
     number is on screen, and writes text directly instead of re-rendering. */
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = `0${suffix}`;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        el.textContent = `${Math.round(to * (1 - Math.pow(1 - p, 4)))}${suffix}`;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = `${to}${suffix}`; };
  }, [to, suffix, duration]);

  return <span ref={ref} className="tnum">{to}{suffix}</span>;
}

/* ── Local time in Ahmedabad, ticking ─────────────── */
export function LocalClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const set = () => setNow(fmt.format(new Date()));
    set();
    const id = setInterval(set, 20_000);
    return () => clearInterval(id);
  }, []);
  return <span className="tnum" suppressHydrationWarning>{now ?? "--:--"}</span>;
}

/* ── Arrow icon used in every CTA ─────────────────── */
export function Arrow({ size = 16 }: { size?: number }) {
  return <HugeiconsIcon className="btn__arrow" icon={ArrowUpRight01Icon} size={size} strokeWidth={2.2} aria-hidden="true" />;
}

/* ── Closing, shared by every page ──────────────────
   Numbered 04 on the home page, where it closes the section run. */
export function CTABand({ heading }: { heading?: ReactNode }) {
  const home = usePathname() === "/";
  return (
    <section id="contact" data-theme="dark" aria-labelledby="cta-heading" className="closing sect-dark glow-room ed-rule ed-sec px-5 md:px-8 scroll-mt-20">
      <div className="ed-sec__head">
        <p className="ed-label">{home && <><span className="ed-idx">05</span> — </>}Contact</p>
        <span className="ed-label"><span className="live-dot" aria-hidden="true" /> Available for opportunities</span>
      </div>
      <div className="closing__grid">
        <div className="closing__main">
          {heading ?? (
            <h2 id="cta-heading" className="display closing__h">Have something interesting to design? <span>Let&apos;s talk.</span></h2>
          )}
          <p className="closing__p">
            Product work, a design system, an AI idea that needs shaping, or just a hello. Write any time.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-10">
            <Link href="/contact" className="btn ed-btn" data-magnetic>Get in touch <Arrow size={14} /></Link>
            <Link href={`mailto:${EMAIL}`} className="btn ed-btn" data-magnetic>{EMAIL}</Link>
          </div>
          <ul className="closing__links">
            <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow size={14} /></a></li>
            <li><Link href="/resume">Résumé <Arrow size={14} /></Link></li>
            <li><a href={`mailto:${EMAIL}`}>Email <Arrow size={14} /></a></li>
          </ul>
          <p className="closing__loc">{LOCATION} · KKEYXXVII®</p>
        </div>
        <Portrait pose="Contact · friendly closing portrait" ratio="4 / 5" tone="dark" className="closing__portrait" />
      </div>
    </section>
  );
}
