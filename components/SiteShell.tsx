"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeSwitch from "./ThemeSwitch";
import { useChatContext } from "./ChatContext";
import { EMAIL, LINKEDIN } from "@/lib/site";
import { HugeiconsIcon } from "@hugeicons/react";
import { SparklesIcon } from "@hugeicons/core-free-icons";

/* The quiet frame around every page:
   name top-left · KKEY.AI and the theme toggle top-right · a small vertical index on
   the left (aqua square marks where you are) · a status bar along the
   bottom with Kartikey's local time, and the ways to reach him.
   On phones the index becomes a single row under the brand. */

const NAV = [
  { label: "Work",  href: "/",      match: (p: string) => p === "/" || p.startsWith("/work") },
  { label: "Fun",   href: "/fun",   match: (p: string) => p.startsWith("/fun") || p.startsWith("/playground") },
  { label: "Notes", href: "/notes", match: (p: string) => p.startsWith("/notes") },
  { label: "About", href: "/about", match: (p: string) => p.startsWith("/about") },
  { label: "Résumé", href: "/resume", match: (p: string) => p.startsWith("/resume") },
];

function LocalTime() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="shell__status">
      <i aria-hidden="true" />Ahmedabad{now && <> · <time className="tnum">{now}</time> IST</>}
    </span>
  );
}

export default function SiteShell() {
  const pathname = usePathname();
  const { open: chatOpen, openChat, closeChat } = useChatContext();

  return (
    <>
      <header className="shell__top">
        <Link href="/" className="shell__brand" aria-label="Kartikey Panchal, home">
          Kartikey Panchal
        </Link>
        <div className="shell__tools">
          <button
            type="button"
            className="shell__ai lg lg--sm"
            onClick={chatOpen ? closeChat : openChat}
            aria-expanded={chatOpen}
            aria-label={chatOpen ? "Close KKEY.AI" : "Open KKEY.AI"}
          >
            <HugeiconsIcon icon={SparklesIcon} size={12} strokeWidth={1.8} color="currentColor" aria-hidden="true" />
            KKEY<b>.AI</b>
          </button>
          <ThemeSwitch />
        </div>
      </header>

      <nav aria-label="Primary" className="shell__nav">
        <ul>
          {NAV.map((n) => {
            const on = n.match(pathname);
            return (
              <li key={n.label}>
                <Link href={n.href} data-on={on || undefined} aria-current={on ? "page" : undefined}>{n.label}</Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <footer className="shell__bar" aria-label="Status and links">
        <LocalTime />
        <div className="shell__bar-r">
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="shell__link">LinkedIn</a>
          <a href={`mailto:${EMAIL}`} className="shell__link">Email</a>
          <Link href="/contact" className="shell__link">Contact</Link>
        </div>
      </footer>
    </>
  );
}
