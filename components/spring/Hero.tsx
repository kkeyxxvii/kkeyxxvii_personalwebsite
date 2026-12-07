import Image from "next/image";
import Link from "next/link";
import Pixel, { type GlyphName } from "./Pixel";
import PixelWave from "../infra/PixelWave";

/* Hero. Centred two-line headline, a short line under it and two square
   buttons, on flat warm grey. Around it, square tiles: each a block of
   colour with a pixel glyph and a small white tag naming one of the
   things Kartikey designs. Thin lines run from every tile to the centre,
   like a diagram of everything feeding into the work. */

type Tile = { glyph?: GlyphName; tag: string; c: string; ink: string; x: string; y: string; s: number; photo?: boolean; tex?: string };

const TILES: Tile[] = [
  { glyph: "lock",   tag: "Access control", c: "#2271EA", ink: "#F5F6F3", x: "7%",  y: "16%", s: 128, tex: "a" },
  { glyph: "braces", tag: "Design systems", c: "#7CE3D2", ink: "#080D17", x: "78%", y: "11%", s: 104 },
  { glyph: "link",   tag: "Integrations",   c: "#17191B", ink: "#7CE3D2", x: "13%", y: "58%", s: 112, tex: "b" },
  { glyph: "spark",  tag: "AI workflows",   c: "#BCD4F9", ink: "#080D17", x: "82%", y: "56%", s: 136, tex: "c" },
  { tag: "Kartikey", c: "#F5F6F3", ink: "#080D17", x: "24%", y: "8%", s: 76, photo: true },
];

/* Points the radiating lines leave from (tile centres, roughly) */
const RAYS = [[11, 23], [82, 17], [17, 64], [87, 64], [27, 13], [4, 88], [96, 92], [50, 100], [64, 4], [38, 96]];

export default function Hero() {
  return (
    <section className="sh" aria-labelledby="hero-heading">
      <svg className="sh__rays" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {RAYS.map(([x, y]) => <line key={`${x}-${y}`} x1={x} y1={y} x2={50} y2={52} vectorEffect="non-scaling-stroke" />)}
      </svg>

      {/* Small loose squares, like stray pixels on the diagram */}
      <span className="sh__dot" style={{ left: "31%", top: "34%" }} aria-hidden="true" />
      <span className="sh__dot" style={{ left: "70%", top: "29%" }} aria-hidden="true" />
      <span className="sh__dot" style={{ left: "64%", top: "78%" }} aria-hidden="true" />
      <span className="sh__dot" style={{ left: "36%", top: "82%" }} aria-hidden="true" />

      {TILES.map((t) => (
        <div key={t.tag} className="sh__tile" data-tex={t.tex}
          style={{ left: t.x, top: t.y, width: t.s, height: t.s, ["--c" as string]: t.c, color: t.ink }} aria-hidden="true">
          {t.photo
            ? <Image src="/images/kkey-avatar.png" alt="" width={t.s} height={t.s} priority className="sh__photo" />
            : <Pixel name={t.glyph!} size={Math.round(t.s * 0.44)} />}
          <span className="sh__tag"><span className="sh__tag-i">↳</span>{t.tag}</span>
        </div>
      ))}

      <div className="sh__copy">
        <p className="sh__eyebrow">Senior Product Designer at Genea</p>
        {/* Interactive typography: letters near the pointer flick to pixel glyphs */}
        <PixelWave as="h1" id="hero-heading" className="sh__h" lines={["Designing clarity", "in a world of complexity."]} />
        <p className="sh__lede">
          I&apos;m Kartikey. 9+ years shaping enterprise SaaS, access control and the design systems
          underneath them. Calm products. Clear states. Shipped.
        </p>
        <div className="sh__ctas">
          <Link href="#work" className="sb sb--light">See the work</Link>
          <Link href="/contact" className="sb sb--dark">Get in touch</Link>
        </div>
        <ul className="sh__facts" aria-label="At a glance">
          <li><b>9+</b> years</li>
          <li><b>Ahmedabad</b> India</li>
          <li><b>Genea</b> since 2022</li>
        </ul>
      </div>
    </section>
  );
}
