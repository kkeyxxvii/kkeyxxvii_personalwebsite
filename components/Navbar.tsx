"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { GlassIcon, type GlassIconName } from "./GlassIcons";
import { useChatContext } from "./ChatContext";
import Wordmark3D from "@/components/editorial/Wordmark3D";
import ThemeSwitch from "./ThemeSwitch";
import { PANEL_WIDTH, EASE, DURATION } from "@/lib/panelConstants";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  SparklesIcon,
} from "@hugeicons/core-free-icons";

const navLinks = [
  { label: "Work",    path: "/work",       external: false },
  { label: "Fun",     path: "/playground", external: false },
  { label: "Notes",   path: "/notes",      external: false },
  { label: "Contact", path: "/contact",    external: false },
  { label: "Résumé",  path: "/resume",     external: false },
];

const MONO = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";

const StarIcon = ({ size = 11 }: { size?: number }) => (
  <HugeiconsIcon
    icon={SparklesIcon}
    size={size}
    strokeWidth={1.8}
    aria-hidden="true"
    style={{ animation: "starSpin 5s linear infinite", display: "block", flexShrink: 0 }}
  />
);

/* ── LiquidTabs — primary nav with a sliding glass lens ──────────
   The lens rests under the active page and glides to whatever the
   pointer is over; icons fill on hover and fill with ember when active. */
type TabItem = { key: string; label: string; path: string; icon: GlassIconName };
const TAB_ITEMS: TabItem[] = [
  { key: "work",  label: "Work",  path: "/work",       icon: "work"   },
  { key: "fun",   label: "Fun",   path: "/playground", icon: "play"   },
  { key: "notes", label: "Notes", path: "/notes",      icon: "resume" },
  { key: "about", label: "About", path: "#about",      icon: "about"  },
];

function LiquidTabs({
  isActive, aboutOpen, onAbout,
}: { isActive: (p: string) => boolean; aboutOpen: boolean; onAbout: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<string | null>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  const activeKey = TAB_ITEMS.find((t) => (t.key === "about" ? aboutOpen || pathname === "/about" : isActive(t.path)))?.key ?? null;
  const target = hover ?? activeKey;

  /* Measured, then written straight to the lens: no re-render per move. */
  const place = useCallback(() => {
    const l = lens.current;
    if (!l) return;
    const el = target ? wrap.current?.querySelector<HTMLElement>(`[data-k="${target}"]`) : null;
    if (el) {
      l.style.width = `${el.offsetWidth}px`;
      l.style.transform = `translateX(${el.offsetLeft}px)`;
      l.style.opacity = "1";
    } else {
      l.style.opacity = "0";
    }
  }, [target]);

  useLayoutEffect(() => { place(); }, [place, pathname]);
  useEffect(() => {
    const ro = new ResizeObserver(place);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [place]);

  return (
    <div ref={wrap} className="ltabs" onMouseLeave={() => setHover(null)}>
      <span ref={lens} className="lens" aria-hidden="true" style={{ opacity: 0 }} />
      {TAB_ITEMS.map((t) => {
        const on = t.key === activeKey;
        const common = {
          "data-k": t.key, "data-on": on, className: "ltab",
          onMouseEnter: () => setHover(t.key), onFocus: () => setHover(t.key), onBlur: () => setHover(null),
        };
        return t.key === "about" ? (
          <button key={t.key} type="button" {...common} onClick={onAbout} aria-pressed={on}>
            {t.label}
          </button>
        ) : (
          <Link key={t.key} href={t.path} {...common} aria-current={on ? "page" : undefined}>
            {t.label}
          </Link>
        );
      })}
    </div>
  );
}

/* ── TabBar — iOS-style floating bar on phones and tablets ───── */
function TabBar({
  isActive, aboutOpen, onAbout, pathname, hidden,
}: { isActive: (p: string) => boolean; aboutOpen: boolean; onAbout: () => void; pathname: string; hidden: boolean }) {
  const items: TabItem[] = [{ key: "home", label: "Home", path: "/", icon: "home" }, ...TAB_ITEMS];
  return (
    /* Steps aside while the chat sheet is open, so it never covers the
       message field; inert keeps it out of the tab order meanwhile. */
    <nav aria-label="Primary" className="tabbar lg:hidden" data-hidden={hidden} inert={hidden}>
      {items.map((t) => {
        const on = t.key === "about" ? aboutOpen || pathname === "/about" : t.key === "home" ? pathname === "/" && !aboutOpen : isActive(t.path) && !aboutOpen;
        return t.key === "about" ? (
          <button key={t.key} type="button" className="tab-m" data-on={on} onClick={onAbout} aria-pressed={on}>
            <GlassIcon name={t.icon} size={22} />{t.label}
          </button>
        ) : (
          <Link key={t.key} href={t.path} className="tab-m" data-on={on} aria-current={on ? "page" : undefined}>
            <GlassIcon name={t.icon} size={22} />{t.label}
          </Link>
        );
      })}
    </nav>
  );
}


/* KKEY.AI — a small floating glass control, bottom-right on every screen.
   A playful extension of the brand rather than a chatbot button. */
function KkeyFloat({ chatOpen, onClick }: { chatOpen: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="kkey-float lg"
      data-hidden={chatOpen || undefined}
      aria-expanded={chatOpen}
      aria-label="Open KKEY.AI"
    >
      <span className="kkey-float__orb" aria-hidden="true"><StarIcon size={12} /></span>
      <span className="kkey-float__t">KKEY<b>.AI</b></span>
    </button>
  );
}

export default function Navbar() {
  const pathname    = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const { open: chatOpen, openChat, closeChat, aboutOpen, openAbout, closeAbout } = useChatContext();

  useEffect(() => {
    /* Matches the lg: breakpoint the nav and FAB switch at, so the
       push layout only engages once there is room beside a 420px panel. */
    const mq = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mq.matches);
    const h = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  const isActive = (path: string) =>
    /* A case study at /work/slug keeps "Work" lit. */
    path === "/work" || path === "/notes" ? pathname.startsWith(path) : pathname === path;

  const handleOpenChat  = () => { openChat();  setMenuOpen(false); };
  const handleOpenAbout = () => { openAbout(); setMenuOpen(false); };

  return (
    <>
      <nav
        data-theme="dark"
        className="fixed top-0 left-0 z-50 glass-nav"
        style={{ right: chatOpen && isDesktop ? `${PANEL_WIDTH}px` : 0, transition: `right ${DURATION} ${EASE}` }}
      >

        {/* ── Desktop ──────────────────────────────── */}
        <div
          className="liquid-bar hidden lg:grid items-center pl-4 pr-2 py-1.5"
          style={{ gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)" }}
        >
          {/* LEFT — brand + inline subtitle. Brand goes home (convention). */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Link href="/" className="kbrand" aria-label="KKEYXXVII, Kartikey Panchal: home">
              <span className="kbrand__plate">
                <Wordmark3D size={15} depth={6} compactOnScroll />
                <sup className="brand-r" aria-hidden="true">®</sup>
              </span>
              <span className="kbrand__year hidden xl:inline">2026 — Portfolio</span>
            </Link>
          </div>

          {/* CENTER — primary tabs */}
          <LiquidTabs isActive={isActive} aboutOpen={aboutOpen} onAbout={handleOpenAbout} />

          {/* RIGHT — Contact / Résumé */}
          <div className="flex items-center justify-end gap-1">
            <Link href="/contact" className="nav-contact" data-on={isActive("/contact") || undefined}>Contact</Link>
            <span className="nav-sep" aria-hidden="true">/</span>
            <Link href="/resume" className="btn nav-resume">Résumé</Link>
          </div>
        </div>

        {/* ── Mobile header ────────────────────────── */}
        <div className="liquid-bar flex lg:hidden items-center justify-between pl-5 pr-1 py-1">
          <Link href="/" onClick={() => setMenuOpen(false)} className="kbrand" aria-label="KKEYXXVII, Kartikey Panchal: home">
            <span className="kbrand__plate">
              <Wordmark3D size={13} depth={5} />
              <sup className="brand-r" aria-hidden="true">®</sup>
            </span>
          </Link>

          {/* Hamburger → ✕ icon */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            style={{
              width: 44, height: 44, padding: 12,
              display: "flex", flexDirection: "column", justifyContent: "center", gap: 5,
              background: "none", border: "none", cursor: "pointer",
            }}
          >
            <span style={{
              display: "block", width: 20, height: 1.5,
              background: "var(--ink)", borderRadius: 1,
              transformOrigin: "center",
              transition: "transform 0.24s cubic-bezier(0.4,0,0.2,1)",
              transform: menuOpen ? "translateY(6.5px) rotate(45deg)" : "translateY(0) rotate(0deg)",
            }} />
            <span style={{
              display: "block", width: 20, height: 1.5,
              background: "var(--ink)", borderRadius: 1,
              transition: "opacity 0.2s ease, transform 0.24s ease",
              opacity: menuOpen ? 0 : 1,
              transform: menuOpen ? "scaleX(0)" : "scaleX(1)",
            }} />
            <span style={{
              display: "block", width: 20, height: 1.5,
              background: "var(--ink)", borderRadius: 1,
              transformOrigin: "center",
              transition: "transform 0.24s cubic-bezier(0.4,0,0.2,1)",
              transform: menuOpen ? "translateY(-6.5px) rotate(-45deg)" : "translateY(0) rotate(0deg)",
            }} />
          </button>
        </div>

        {/* ── Mobile drawer ────────────────────────── */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"}`}>
          <div
            className="liquid-sheet px-5 pb-6 pt-3 flex flex-col gap-4"
          >
            {/* Nav links — left-aligned */}
            <nav className="flex flex-col gap-1 pt-1">
              {[...navLinks.map(l => ({ ...l, label: l.label })), { label: "About", path: "#", external: false }].map((l) => {
                const active = l.path === "#" ? aboutOpen : isActive(l.path);
                const handleClick = () => {
                  setMenuOpen(false);
                  if (l.path === "#") handleOpenAbout();
                };
                return (
                  l.path === "#" ? (
                    <button
                      key="about"
                      onClick={handleClick}
                      style={{
                        display: "block", width: "100%", textAlign: "left",
                        padding: "10px 0",
                        fontFamily: MONO, fontSize: 13, letterSpacing: "-0.01em", textTransform: "uppercase" as const,
                        color: active ? "var(--ink)" : "rgba(var(--ink-rgb),0.64)",
                        fontWeight: active ? 500 : 400,
                        background: "none", border: "none", cursor: "pointer",
                        borderBottom: "0.5px solid rgba(var(--ink-rgb),0.06)",
                      }}
                    >
                      {l.label}
                    </button>
                  ) : (
                    <Link
                      key={l.path}
                      href={l.path}
                      target={l.external ? "_blank" : undefined}
                      rel={l.external ? "noopener noreferrer" : undefined}
                      onClick={handleClick}
                      style={{
                        display: "block",
                        padding: "10px 0",
                        fontFamily: MONO, fontSize: 13, letterSpacing: "-0.01em", textTransform: "uppercase",
                        color: active ? "var(--ink)" : "rgba(var(--ink-rgb),0.64)",
                        fontWeight: active ? 500 : 400,
                        textDecoration: "none",
                        borderBottom: "0.5px solid rgba(var(--ink-rgb),0.06)",
                      }}
                    >
                      {l.label}
                    </Link>
                  )
                );
              })}
            </nav>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <ThemeSwitch />
              <span className="avail"><span className="live-dot" aria-hidden="true" /> Available for opportunities</span>
            </div>
          </div>
        </div>
      </nav>

      <TabBar isActive={isActive} aboutOpen={aboutOpen} onAbout={handleOpenAbout} pathname={pathname} hidden={chatOpen} />

      <KkeyFloat chatOpen={chatOpen} onClick={chatOpen ? closeChat : handleOpenChat} />
    </>
  );
}
