"use client";

import Link from "next/link";
import { useState } from "react";
import FooterWordmark from "./FooterWordmark";
import ThemeSwitch from "./ThemeSwitch";
import { CTABand } from "./Expressive";

const MONO = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";

export default function Footer() {
  const [liked, setLiked] = useState(false);

  return (
    <footer
      className="mt-auto"
      style={{ borderTop: "0.5px solid rgba(var(--ink-rgb),0.07)" }}
    >
      {/* The close: one question, then every way to answer it. */}
      <CTABand />

      <div
        className="px-6 py-8 md:px-10"
        style={{
          background:           "rgba(var(--surface-rgb),0.72)",
          backdropFilter:       "blur(16px) saturate(160%)",
          WebkitBackdropFilter: "blur(16px) saturate(160%)" as string,
          borderTop:            "0.5px solid rgba(var(--ink-rgb),0.07)",
        }}
      >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">

        {/* Left: Credit */}
        <div
          className="flex items-center gap-1"
          style={{
            fontFamily:    MONO,
            fontSize:      12,
            letterSpacing: "0.15em",
            textTransform: "uppercase" as const,
            color:         "var(--ink-3)",
          }}
        >
          <span>Designed + Coded with</span>
          <button onClick={() => setLiked(!liked)} className="cursor-pointer transition-colors">
            {liked ? (
              <span style={{ background: "linear-gradient(135deg, #FF2929, #FFD029)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>♥</span>
            ) : (
              <span style={{ color: "var(--ink-3)" }}>♡</span>
            )}
          </button>
          <span>by Kartikey</span>
        </div>

        <ThemeSwitch />

        {/* Right: Social Links */}
        <nav
          aria-label="Social links"
          className="flex items-center flex-wrap gap-x-6 gap-y-2"
          style={{
            fontFamily:    MONO,
            fontSize:      12,
            letterSpacing: "0.15em",
            textTransform: "uppercase" as const,
            color:         "var(--ink-3)",
          }}
        >
          {[
            { label: "LinkedIn",  href: "https://www.linkedin.com/in/kkeyxxvii"   },
            { label: "Instagram", href: "https://www.instagram.com/kkeyxxvii.uiux/"     },
            { label: "Layers",    href: "https://layers.to/kkeyxxvii"                   },
            { label: "Dribbble",  href: "https://dribbble.com/kkeyxxvii"                },
            { label: "Medium",    href: "https://medium.com/@kkeyxxvii_40050"           },
          ].map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              {label}
            </Link>
          ))}
        </nav>

      </div>

      {/* Oversized logotype — the sign-off, shown as its own outline so the
          mark reads as something drawn rather than typed. */}
      <div className="pt-10 md:pt-14">
        <FooterWordmark />
      </div>
      </div>
    </footer>
  );
}
