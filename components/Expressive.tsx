"use client";

/* Shared building blocks for the expressive layer (app/expressive.css).
   Native only: CSS animation, IntersectionObserver, rAF. */

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { EMAIL, LINKEDIN, RESUME_PDF } from "@/lib/site";

/* ── One listener for every .spot card and [data-magnetic] button ──
   Delegated from the document so server-rendered markup only needs a
   class. Skips touch input and reduced motion. */
export function InteractionRoot() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let magnet: HTMLElement | null = null;

    const release = () => {
      if (magnet) { magnet.style.setProperty("--mag-x", "0px"); magnet.style.setProperty("--mag-y", "0px"); }
      magnet = null;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const t = e.target as Element | null;
      if (!t || !t.closest) return;

      const spot = t.closest<HTMLElement>(".spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }

      if (reduce.matches) return;
      const m = t.closest<HTMLElement>("[data-magnetic]");
      if (m !== magnet) release();
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.32;
        m.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
        m.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", release);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", release);
    };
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
   Every top-level page opens the same way: an index label, an oversized
   kinetic headline, an aside that breaks the grid, and the heat orb. */
export function PageHero({
  index, label, lines, lede, aside, size = "xl", orb = "right", children, id,
}: {
  index: string; label: string; lines: ReactNode[]; lede?: ReactNode; aside?: ReactNode;
  size?: "xxl" | "xl" | "l"; orb?: "right" | "left" | "center"; children?: ReactNode; id?: string;
}) {
  const orbPos: CSSProperties =
    orb === "left" ? { left: "-18%", top: "-30%" } :
    orb === "center" ? { left: "50%", top: "-40%", marginLeft: "-34vw" } :
    { right: "-16%", top: "-34%" };

  return (
    <header className="heat-stage grain px-5 md:px-[42px] pt-14 md:pt-24 pb-14 md:pb-20">
      <div className="heat-orb" aria-hidden="true" style={orbPos} />
      <div className="relative" style={{ zIndex: 1 }}>
        <div className="flex items-center justify-between gap-4 mb-10 md:mb-14">
          <p className="kicker flex items-center gap-3" style={{ margin: 0 }}>
            <span className="chip" style={{ padding: "4px 10px" }}>{index}</span>
            {label}
          </p>
          <span className="kicker hidden sm:inline" aria-hidden="true">Kartikey Panchal — ©{new Date().getFullYear()}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-10 items-end">
          <h1
            id={id}
            className={`display ${aside ? "lg:col-span-9" : "lg:col-span-12"}`}
            style={{ margin: 0, fontSize: `var(--display-${size})` }}
          >
            <Lines lines={lines} />
          </h1>
          {aside && <div className="lg:col-span-3 rise" style={{ "--rise-delay": "420ms" } as CSSProperties}>{aside}</div>}
        </div>

        {lede && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 mt-10 md:mt-14">
            <div className="lg:col-start-6 lg:col-span-6 rise" style={{ "--rise-delay": "380ms" } as CSSProperties}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "clamp(17px, 1.6vw, 21px)", lineHeight: 1.5, color: "var(--ink-2)", maxWidth: "48ch" }}>
                {lede}
              </div>
            </div>
          </div>
        )}
        {children}
      </div>
    </header>
  );
}

/* ── Section head: giant outlined number, title, action ── */
export function SectionHead({
  num, title, kicker, action, id,
}: { num: string; title: ReactNode; kicker?: string; action?: ReactNode; id?: string }) {
  return (
    <div className="sec-head" style={{ borderBottom: "1px solid var(--line)" }}>
      <span className="sec-num outline-text" aria-hidden="true">{num}</span>
      <div>
        {kicker && <p className="kicker" style={{ margin: "0 0 10px" }}>{kicker}</p>}
        <h2 id={id} className="display" style={{ margin: 0, fontSize: "var(--display-m)", lineHeight: 1, letterSpacing: "-0.035em" }}>{title}</h2>
      </div>
      {action ?? <span />}
    </div>
  );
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

/* ── Closing call to action, shared by the main pages ── */
export function CTABand({ heading }: { heading?: ReactNode }) {
  return (
    <section id="contact" aria-labelledby="cta-heading" className="heat-stage grain px-5 md:px-[42px] py-24 md:py-36 scroll-mt-20">
      <div className="heat-orb" aria-hidden="true" style={{ left: "50%", top: "-10%", marginLeft: "min(-34vw, -460px)" }} />
      <div className="relative" style={{ zIndex: 1 }}>
        <p className="kicker flex items-center gap-3" style={{ margin: "0 0 28px" }}>
          <span className="live-dot" aria-hidden="true" /> Open to senior &amp; staff product design roles
        </p>
        <h2 id="cta-heading" className="display" style={{ margin: 0, fontSize: "var(--display-xl)", maxWidth: "13ch" }}>
          {heading ?? <>Got a hard product problem? <b className="heat-text">Let&apos;s make it simple.</b></>}
        </h2>
        <div className="flex flex-wrap items-center gap-3 mt-12">
          <Link href={`mailto:${EMAIL}`} className="btn btn--heat" data-magnetic>
            {EMAIL} <Arrow />
          </Link>
          <Link href="/contact" className="btn btn--ghost" data-magnetic>Start a conversation</Link>
          <Link href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="btn btn--ghost" data-magnetic>LinkedIn <Arrow size={14} /></Link>
          <a href={RESUME_PDF} download className="btn btn--ghost" data-magnetic>Résumé PDF</a>
        </div>
      </div>
    </section>
  );
}
