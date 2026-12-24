"use client";

import { cssMs } from "@/lib/css-ms";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import ThemeSwitch from "./ThemeSwitch";
import { NOTES_LIVE } from "@/lib/notes";
import { useChatContext } from "./ChatContext";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import Pixel from "./spring/Pixel";

/* The bar on every route: a flat white strip pinned to the top edge.
   Pixel mark and name left · quiet grey links · then two square blocks
   flush to the right edge: Contact (white) and Résumé (black).
   Below 900px the links fold into a sheet behind a menu button. */

const NAV = [
  { label: "Work",  href: "/work",  match: (p: string) => p.startsWith("/work") },
  { label: "Fun",   href: "/fun",   match: (p: string) => p.startsWith("/fun") || p.startsWith("/playground") },
  { label: "Notes", href: "/notes", match: (p: string) => p.startsWith("/notes") },
  { label: "About", href: "/about", match: (p: string) => p.startsWith("/about") },
].filter((n) => n.href !== "/notes" || NOTES_LIVE);

export default function SiteShell() {
  const pathname = usePathname();
  const { open: chatOpen, openChat, closeChat } = useChatContext();
  const [menu, setMenu] = useState(false);
  /* transitions.dev menu dropdown: on close the sheet keeps .is-closing for
     --dropdown-close-dur so it scales away before resetting. */
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const toggleMenu = useCallback((next: boolean) => {
    window.clearTimeout(closeTimer.current);
    setMenu(next);
    setClosing(!next);
    if (!next) {
      const ms = cssMs("--dropdown-close-dur", 150);
      closeTimer.current = window.setTimeout(() => setClosing(false), ms);
    }
  }, []);

  /* Close the sheet on navigation (derived during render, not in an effect) */
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) { setLastPath(pathname); setMenu(false); }

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") toggleMenu(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu, toggleMenu]);

  return (
    <header className="sn" data-menu={menu || undefined}>
      <nav aria-label="Primary" className="sn__bar">
        <Link href="/" className="sn__brand" aria-label="Kartikey Panchal, home">
          <Pixel name="k" size={18} className="sn__mark" />
          <span className="sn__name">kkeyxxvii</span>
        </Link>

        <ul className="sn__links">
          {NAV.map((n) => (
            <li key={n.label}>
              <Link href={n.href} aria-current={n.match(pathname) ? "page" : undefined}>{n.label}</Link>
            </li>
          ))}
        </ul>

        <div className="sn__end">
          <ThemeSwitch />
          <button type="button" className="sn__menu t-icon-swap" data-state={menu ? "b" : "a"} aria-expanded={menu} aria-controls="sn-sheet"
            aria-label={menu ? "Close menu" : "Open menu"} onClick={() => toggleMenu(!menu)}>
            <span className="t-icon" data-icon="a"><HugeiconsIcon icon={Menu01Icon} size={18} strokeWidth={1.8} color="currentColor" aria-hidden="true" /></span>
            <span className="t-icon" data-icon="b"><HugeiconsIcon icon={Cancel01Icon} size={18} strokeWidth={1.8} color="currentColor" aria-hidden="true" /></span>
          </button>
          <Link href="/contact" className="sn__cta sn__cta--dark" aria-current={pathname.startsWith("/contact") ? "page" : undefined}>Contact</Link>
          <button type="button" className="sn__cta sn__cta--ai" onClick={chatOpen ? closeChat : openChat}
            aria-expanded={chatOpen} aria-label={chatOpen ? "Close KKEY.AI" : "Open KKEY.AI"}>
            <Pixel name="spark" size={14} className="sn__ai-i" />
            <span>Ask <span className="sn__ai-long">KKEY.</span>AI</span>
            <span className="sn__ai-dot" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <div id="sn-sheet" className={`sn__sheet t-dropdown${menu ? " is-open" : closing ? " is-closing" : ""}`}
        data-origin="top-right" inert={!menu}>
        <ul>
          {[...NAV, { label: "Contact", href: "/contact", match: (p: string) => p.startsWith("/contact") }].map((n) => (
            <li key={n.label}>
              <Link href={n.href} aria-current={n.match(pathname) ? "page" : undefined}>{n.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
