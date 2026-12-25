import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { EMAIL, LINKEDIN, SITE_URL } from "@/lib/site";

import CustomCursor  from "@/components/CustomCursor";
import Footer        from "@/components/Footer";
import ChatPanel     from "@/components/ChatPanel";
import ShiftLayout   from "@/components/ShiftLayout";
import AboutModal    from "@/components/AboutModal";
import { InteractionRoot } from "@/components/Expressive";
import SiteShell     from "@/components/SiteShell";
import "./expressive.css";
import "./liquid.css";
import "./aqua.css";
import "./infra.css";
import "./editorial.css";
import "./glass.css";
import "./shell.css";
import "./system.css";   // design system: tokens + components
import "./experience.css"; // floating nav, homepage sections, gradient close + footer
import "./spring.css";     // flat product-page layer: square corners, warm greys, pixel tiles
import "./transitions.css"; // transitions.dev: motion tokens + menu, icon, text-swap and shake transitions
import { GlassIconDefs } from "@/components/GlassIcons";
import { ChatProvider } from "@/components/ChatContext";

/* ── Two typefaces only. Aileron for headings, titles and big numbers,
   Schibsted Grotesk for everything else (body, UI, labels). Older stylesheets
   still read --font-geist-*, --font-inter and --font-ibm-mono; spring.css
   points every one of those at these two. Aileron ships no Medium, so 500
   uses SemiBold; Schibsted ships no Light, so 300 uses Regular. */
const aileron = localFont({
  src: [
    { path: "./fonts/Aileron-Light.woff2",    weight: "300", style: "normal" },
    { path: "./fonts/Aileron-Regular.woff2",  weight: "400", style: "normal" },
    { path: "./fonts/Aileron-SemiBold.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Aileron-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Aileron-Bold.woff2",     weight: "700", style: "normal" },
  ],
  variable: "--font-aileron",
  display: "swap",
});

const schibsted = localFont({
  src: [
    { path: "./fonts/SchibstedGrotesk-Regular.woff2",  weight: "300", style: "normal" },
    { path: "./fonts/SchibstedGrotesk-Regular.woff2",  weight: "400", style: "normal" },
    { path: "./fonts/SchibstedGrotesk-Medium.woff2",   weight: "500", style: "normal" },
    { path: "./fonts/SchibstedGrotesk-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/SchibstedGrotesk-Bold.woff2",     weight: "700", style: "normal" },
  ],
  variable: "--font-schibsted",
  display: "swap",
});

const SITE = SITE_URL;
const TITLE = "Kartikey Panchal — Senior Product Designer II, Enterprise SaaS & Access Control";
const DESCRIPTION =
  "Senior Product Designer II with 9+ years designing scalable SaaS experiences for intelligent buildings, access control, connected infrastructure and enterprise workflows.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title:        TITLE,
  description:  DESCRIPTION,
  icons:        { icon: "/favicon.ico" },
  alternates:   { canonical: "/" },
  openGraph: {
    type: "website", url: SITE, siteName: "Kartikey Panchal",
    title: TITLE, description: DESCRIPTION, locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${aileron.variable} ${schibsted.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Runs before first paint: resolves the saved preference (default
            Dark) to light or dark, so the page never flashes the wrong theme. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=localStorage.getItem("theme");if(p!=="light"&&p!=="dark"&&p!=="system")p="light";var d=p==="dark"||(p==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light";if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-motion","");}catch(e){document.documentElement.dataset.theme="light";}})();`,
          }}
        />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. Grammarly) inject body
          attributes before hydration; only attribute-level mismatches are suppressed */}
      <body className="h-full overflow-x-hidden" style={{ background: "var(--bg)" }} suppressHydrationWarning>

        {/* Ambient light field — the colour every glass surface refracts */}
        <div className="ambient" aria-hidden="true">
          <span className="a1" /><span className="a2" /><span className="a3" /><span className="a4" />
        </div>

        {/* Who this site is about, in a form search engines read directly */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Kartikey Panchal",
              jobTitle: "Senior Product Designer II",
              url: SITE_URL,
              email: `mailto:${EMAIL}`,
              sameAs: [LINKEDIN, "https://dribbble.com/kkeyxxvii", "https://medium.com/@kkeyxxvii_40050"],
              worksFor: { "@type": "Organization", name: "Genea", url: "https://genea.com" },
              address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressCountry: "IN" },
            }),
          }}
        />

        {/* Skip link — first focusable element, for keyboard users */}
        <a href="#main-content" className="skip-link">Skip to content</a>

        {/* Custom cursor — outside everything so it's never shifted */}
        <CustomCursor />

        {/*
          ChatProvider wraps everything so SiteShell, ShiftLayout, and ChatPanel
          all share the same open/close state.

          Structure:
            ChatProvider
            ├── ShiftLayout        ← slides LEFT on desktop when panel opens
            │   ├── SiteShell      ← fixed frame: brand, index, status bar
            │   ├── <main>         ← page content
            │   └── Footer
            └── ChatPanel          ← fixed RIGHT, outside ShiftLayout so it never shifts
        */}
        <ChatProvider>

          {/* Shell — everything that slides LEFT */}
          <ShiftLayout>
            <SiteShell />
            <main id="main-content" tabIndex={-1} className="flex-1 shell-main">{children}</main>
            <Footer />
          </ShiftLayout>

          {/* Panel — fixed to the right viewport edge, slides IN independently */}
          <ChatPanel />

          {/* About — full-screen modal overlay */}
          <AboutModal />
          <InteractionRoot />
          <GlassIconDefs />

        </ChatProvider>

      </body>
    </html>
  );
}
