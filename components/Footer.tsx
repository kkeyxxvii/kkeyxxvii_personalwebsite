"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LocalTime from "./LocalTime";
import FooterWordmark from "./FooterWordmark";
import Pixel, { type GlyphName } from "./spring/Pixel";
import { EMAIL, LINKEDIN, RESUME_PDF } from "@/lib/site";
import { NOTES_LIVE } from "@/lib/notes";

/* The close of every page.
   Contact: a centred line between two pixel braces, with square buttons
            (skipped on /contact itself).
   Band:    aqua strip with the tagline and a row of glyphs.
   Field:   a block of blue and aqua pixel art carrying the site map,
            social links, legal line and back to top.
            The outlined KKEYXXVII logotype sits inside it; drag a point,
            it snaps back. */

const MAP = [
  { label: "Work", href: "/work" }, { label: "Fun", href: "/fun" }, { label: "Notes", href: "/notes" },
  { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }, { label: "Résumé", href: "/resume" },
].filter((n) => n.href !== "/notes" || NOTES_LIVE);
const BAND: GlyphName[] = ["k", "lock", "braces", "grid", "spark", "door"];

/* Deterministic scatter of pixels for the art field (same on server and client) */
const PIX = Array.from({ length: 90 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  const s = r(3) > 0.82 ? 3 : r(3) > 0.5 ? 2 : 1;
  return { x: Math.round(r(1) * 1000) / 10, y: Math.round(r(2) * 1000) / 10, s, c: r(4) > 0.6 ? "#FFFFFF" : r(4) > 0.3 ? "#2271EA" : "#7CE3D2" };
});

export default function Footer() {
  const pathname = usePathname();
  const toTop = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
    document.getElementById("main-content")?.focus({ preventScroll: true });
  };

  return (
    <footer className="mt-auto sf">
      {pathname !== "/contact" && (
        <section id="contact" aria-labelledby="cta-heading" className="sf__close">
          <Pixel name="braces" size={56} className="sf__brace" />
          <div className="sf__close-in">
            <h2 id="cta-heading" className="sf__h">Have something interesting to build?</h2>
            <p className="sf__lede">Let&apos;s turn a complex idea into a meaningful experience.</p>
            <div className="sf__ctas">
              <a href={`mailto:${EMAIL}`} className="sb sb--dark">{EMAIL}</a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="sb sb--light">LinkedIn</a>
              <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" className="sb sb--light">Résumé PDF</a>
            </div>
          </div>
          <Pixel name="braces" size={56} className="sf__brace" />
        </section>
      )}

      <div className="sf__band">
        <div className="sw-wrap sf__band-in">
          <p className="sf__tag">Calm products.<br />Clear states. Shipped.</p>
          <div className="sf__glyphs" aria-hidden="true">{BAND.map((g) => <Pixel key={g} name={g} size={26} />)}</div>
        </div>
      </div>

      <div className="sf__field">
        <div className="sf__art" aria-hidden="true">
          {PIX.map((p, i) => (
            <i key={i} style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.s * 10}px`, height: `${p.s * 10}px`, backgroundColor: p.c }} />
          ))}
        </div>
        <div className="sw-wrap sf__field-in">
          <div className="sf__row">
            <nav aria-label="Footer"><ul>{MAP.map((m) => <li key={m.href}><Link href={m.href}>{m.label}</Link></li>)}</ul></nav>
            <ul>
              <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="https://dribbble.com/kkeyxxvii" target="_blank" rel="noopener noreferrer">Dribbble</a></li>
              <li><a href="https://medium.com/@kkeyxxvii_40050" target="_blank" rel="noopener noreferrer">Medium</a></li>
              <li><a href={`mailto:${EMAIL}`}>Email</a></li>
            </ul>
          </div>
          <div className="sf__sig">
            <p className="sr-only">KKEYXXVII</p>
            <FooterWordmark />
          </div>
          <div className="sf__row sf__legal">
            <span>© 2026 Kartikey Panchal · Senior Product Designer II · <LocalTime /></span>
            <button type="button" className="sf__top" onClick={toTop}>Back to top ↑</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
