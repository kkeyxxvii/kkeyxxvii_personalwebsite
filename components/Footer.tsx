"use client";

import Link from "next/link";
import { useState } from "react";
import FooterWordmark from "./FooterWordmark";
import ThemeSwitch from "./ThemeSwitch";

const MONO = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";

export default function Footer() {
  const [liked, setLiked] = useState(false);

  return (
    <footer
      className="px-6 py-8 md:px-10 mt-auto"
      style={{
        borderTop:             "0.5px solid rgba(var(--ink-rgb),0.07)",
        background:            "rgba(var(--surface-rgb),0.72)",
        backdropFilter:        "blur(16px) saturate(160%)",
        WebkitBackdropFilter:  "blur(16px) saturate(160%)" as string,
      }}
    >
      {/* Contact — the close. One question, then every way to answer it. */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="pt-8 md:pt-14 pb-10 mb-8 scroll-mt-20"
        style={{ borderBottom: "0.5px solid rgba(var(--ink-rgb),0.07)" }}
      >
        <p
          className="flex items-center gap-2"
          style={{ margin: "0 0 18px", fontFamily: MONO, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--ink-2)" }}
        >
          <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", background: "#3ad759", display: "inline-block" }} />
          Available for senior and staff product design roles
        </p>

        <h2
          id="contact-heading"
          style={{
            margin:        0,
            fontFamily:    "var(--font-bdo), var(--font-inter), sans-serif",
            fontSize:      "clamp(1.9rem, 5vw, 3.75rem)",
            fontWeight:    300,
            lineHeight:    1.06,
            letterSpacing: "-0.032em",
            color:         "var(--ink)",
            maxWidth:      "18ch",
          }}
        >
          Have a meaningful challenge?{" "}
          <span style={{ fontWeight: 600 }}>Let&apos;s make something better.</span>
        </h2>

        <div className="flex flex-wrap items-center gap-3 mt-8">
          <Link href="mailto:kkeyxxvii@gmail.com" className="contact-btn contact-btn--solid">
            kkeyxxvii@gmail.com
          </Link>
          <Link href="https://www.linkedin.com/in/kkeyxxvii" target="_blank" rel="noopener noreferrer" className="contact-btn">
            LinkedIn ↗
          </Link>
          <a href="/Kartikey_Panchal_Resume.pdf" download className="contact-btn">
            Download résumé ↓
          </a>
        </div>
      </section>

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
              style={{ color: "var(--ink-3)", textDecoration: "none", transition: "color .25s ease" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "linear-gradient(135deg, #FF2929, #FFD029)";
                (e.currentTarget.style as any).webkitBackgroundClip = "text";
                (e.currentTarget.style as any).webkitTextFillColor = "transparent";
                e.currentTarget.style.backgroundClip = "text";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "none";
                (e.currentTarget.style as any).webkitBackgroundClip = "";
                (e.currentTarget.style as any).webkitTextFillColor = "";
                e.currentTarget.style.backgroundClip = "";
                e.currentTarget.style.color = "var(--ink-3)";
              }}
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
    </footer>
  );
}
