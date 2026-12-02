import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { EMAIL, LINKEDIN, SITE_URL } from "@/lib/site";

import CustomCursor  from "@/components/CustomCursor";
import Navbar        from "@/components/Navbar";
import Footer        from "@/components/Footer";
import ChatPanel     from "@/components/ChatPanel";
import ShiftLayout   from "@/components/ShiftLayout";
import AboutModal    from "@/components/AboutModal";
import { InteractionRoot } from "@/components/Expressive";
import "./expressive.css";
import "./liquid.css";
import { GlassIconDefs } from "@/components/GlassIcons";
import { ChatProvider } from "@/components/ChatContext";

/* ── BDO Grotesk — display and UI ───────────────
   Self-hosted. Ships the five cuts the site actually sets; BDO has a
   true 600, so no weight has to resolve to a neighbour. */
const bdoGrotesk = localFont({
  variable: "--font-bdo",
  display:  "swap",
  src: [
    { path: "./fonts/BDOGrotesk-Light.woff2",    weight: "300", style: "normal" },
    { path: "./fonts/BDOGrotesk-Regular.woff2",  weight: "400", style: "normal" },
    { path: "./fonts/BDOGrotesk-Medium.woff2",   weight: "500", style: "normal" },
    { path: "./fonts/BDOGrotesk-DemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/BDOGrotesk-Bold.woff2",     weight: "700", style: "normal" },
  ],
});

/* ── Inter stays as the metric-compatible fallback ── */
const inter = Inter({
  variable: "--font-inter",
  subsets:  ["latin"],
  weight:   ["300", "400", "500", "600"],
  display:  "swap",
});

/* ── Mono labels & status text ────────────────── */
const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  subsets:  ["latin"],
  weight:   ["400", "500"],
  display:  "swap",
});

/* ── Keep Geist Mono for case-study code blocks ─ */
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const SITE = SITE_URL;
const TITLE = "Kartikey Panchal — Senior Product Designer, Enterprise SaaS & Human × AI";
const DESCRIPTION =
  "Senior Product Designer with 9+ years transforming complex enterprise SaaS products into intuitive, scalable experiences. Access control, design systems, and Human × AI at Genea.";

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
    <html lang="en" className={`${bdoGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Runs before first paint: resolves the saved preference (default
            System) to light or dark, so the page never flashes the wrong theme. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=localStorage.getItem("theme");if(p!=="light"&&p!=="dark")p="system";var d=p==="dark"||(p==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.dataset.theme=d?"dark":"light";if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-motion","");}catch(e){document.documentElement.dataset.theme="light";}})();`,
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
              jobTitle: "Senior Product Designer",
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
          ChatProvider wraps everything so Navbar, ShiftLayout, and ChatPanel
          all share the same open/close state.

          Structure:
            ChatProvider
            ├── ShiftLayout        ← slides LEFT on desktop when panel opens
            │   ├── Navbar         ← fixed, but re-anchored to ShiftLayout's transform
            │   ├── <main>         ← page content
            │   └── Footer
            └── ChatPanel          ← fixed RIGHT, outside ShiftLayout so it never shifts
        */}
        <ChatProvider>

          {/* Shell — everything that slides LEFT */}
          <ShiftLayout>
            <Navbar />
            <main id="main-content" className="flex-1 pt-[72px]">{children}</main>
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
