"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon, SquareLock01Icon } from "@hugeicons/core-free-icons";
import GeneaIORulesCard      from "@/components/GeneaIORulesCard";
import CustomDashboardCard   from "@/components/CustomDashboardCard";
import GamifiedRafflesCard   from "@/components/GamifiedRafflesCard";
import SchlageIPCard         from "@/components/SchlageIPCard";
import IRDAICard             from "@/components/IRDAICard";
import RentalMarketplaceCard from "@/components/RentalMarketplaceCard";
import HouseOfAgentsCard     from "@/components/HouseOfAgentsCard";
import type { Project } from "@/lib/projects";
import { ReadMarker } from "@/components/Progress";
import { useReadList, usePlaces } from "@/lib/progress";

const MONO    = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";
const DISPLAY = "var(--font-bdo), var(--font-inter), system-ui, sans-serif";

/* ── NDA badge ─────────────────────────────────────────────── */
function NdaBadge() {
  return (
    <div
      style={{
        position:       "absolute",
        top:            10,
        left:           10,
        display:        "flex",
        alignItems:     "center",
        gap:            4,
        padding:        "4px 8px",
        borderRadius:   999,
        zIndex:         10,
        background:     "rgba(0,0,0,0.50)",
        backdropFilter: "blur(6px)",
        border:         "1px solid rgba(255,255,255,0.13)",
      }}
    >
      <HugeiconsIcon
        icon={SquareLock01Icon}
        size={9}
        strokeWidth={2.2}
        color="rgba(255,255,255,0.65)"
        aria-hidden="true"
      />
      <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.65)", letterSpacing: "-0.01em", textTransform: "uppercase" }}>
        NDA
      </span>
    </div>
  );
}

/* ── Lazy video ─────────────────────────────────────────────
   Only fetches once the card is near the viewport, so an off-screen
   thumbnail never competes with first paint. Holds still for anyone
   who has asked for reduced motion. */
function LazyVideo({ src, title }: { src: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      setVisible(true);       // load a still frame, but never animate it
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Autoplay can reject (power-saving, backgrounded tab); the poster frame stays. */
  useEffect(() => {
    const el = ref.current;
    if (el && visible && !reduced) void el.play().catch(() => {});
  }, [visible, reduced]);

  return (
    <video
      ref={ref}
      src={visible ? src : undefined}
      autoPlay={!reduced}
      loop={!reduced}
      muted
      playsInline
      preload={reduced ? "metadata" : "none"}
      aria-label={`Product demo — ${title}`}
      className="absolute inset-0 w-full h-full object-cover"
    />
  );
}

/* ── Project card ───────────────────────────────────────────
   Hover lives in CSS: the frame lifts, the media drifts, the rule
   darkens and the caption arrow slides in. The site already has one
   custom cursor — a second cursor-tracking element per card would be
   two things competing for the same glance. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <div
      className="relative w-full overflow-hidden project-card-frame"
      /* 4:3 — matches the source footage, so the promo is no longer
         cropped to fit a square frame. */
      style={{ backgroundColor: project.color, aspectRatio: "4 / 3" }}
    >
      {/* Media — wrapped so the whole composition drifts as one plane */}
      <div className="project-card-media" aria-hidden="true">
        {project.media.type === "video" ? (
          <>
            <LazyVideo src={project.media.src} title={project.title} />
            {project.coverWatermark && (
              /* Fades into the card's own bg colour to hide a burned-in watermark */
              <div
                className="absolute bottom-0 left-0 right-0 pointer-events-none"
                style={{
                  height: "9%",
                  background: `linear-gradient(to top, ${project.color} 0%, transparent 100%)`,
                  zIndex: 1,
                }}
              />
            )}
          </>
        ) : project.media.type === "component" ? (
          project.id === "custom-dashboard"
            ? <CustomDashboardCard />
            : project.id === "gamified-raffles"
              ? <GamifiedRafflesCard />
              : project.id === "schlage-ip-integration"
                ? <SchlageIPCard />
                : project.id === "irdai"
                  ? <IRDAICard />
                  : project.id === "rental-marketplace"
                    ? <RentalMarketplaceCard />
                    : project.id === "house-of-agents"
                      ? <HouseOfAgentsCard />
                      : <GeneaIORulesCard />
        ) : (
          <Image
            src={(project.media as { type: "image"; src: string }).src}
            alt={`Thumbnail — ${project.title}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        )}
      </div>

      {/* NDA badge */}
      {"nda" in project && project.nda && <NdaBadge />}

    </div>
  );
}

/* ── Tile: frame + caption ──────────────────────────────────
   The one way a project is shown anywhere on the site. The frame lifts
   and lights under the pointer, the media drifts, the outlined index
   number fills with heat, and a "view" pill rises from the frame. */
export default function ProjectTile({
  project, index, className = "", feature = false,
}: { project: Project; index: number; className?: string; feature?: boolean }) {
  const read = useReadList().includes(project.slug);
  const place = usePlaces()[project.slug];
  return (
    <Link href={project.slug} className={`ptile group block ${className}`} aria-label={`${project.title} — case study${read ? ", read" : place ? `, ${Math.round(place.p * 100)}% read` : ""}`}>
      <div className="ptile-frame spot" style={{ boxShadow: "var(--tile-shadow)" }}>
        <ProjectCard project={project} />
        <span className="ptile-cta btn btn--ink" style={{ minHeight: 40, padding: "9px 18px", fontSize: 13 }} aria-hidden="true">
          View case study
          <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} strokeWidth={2.2} />
        </span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "0 18px", paddingTop: 22, alignItems: "start" }}>
        <span className="ptile-num outline-text tnum" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3
            style={{
              margin: 0, fontFamily: DISPLAY,
              fontSize: feature ? "clamp(22px, 2.4vw, 34px)" : "clamp(19px, 1.9vw, 26px)",
              fontWeight: 600, color: "var(--ink)", lineHeight: 1.12, letterSpacing: "-0.028em", textWrap: "balance",
            }}
          >
            {project.title}
          </h3>
          {project.challenge && (
            <p style={{ margin: "10px 0 0", fontFamily: DISPLAY, fontSize: 15, lineHeight: 1.5, color: "var(--ink-2)", maxWidth: "48ch" }}>
              {project.challenge}
            </p>
          )}
          <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
            {project.metric && <span data-metric className="chip chip--heat">{project.metric}</span>}
            <span className="chip">{project.subtitle}</span>
            <span className="chip tnum">{project.year}</span>
            <ReadMarker slug={project.slug} />
          </div>
        </div>
      </div>
    </Link>
  );
}
