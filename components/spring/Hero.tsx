import Image from "next/image";
import Link from "next/link";
import Pixel, { type GlyphName } from "./Pixel";
import PixelWave from "../infra/PixelWave";
import HeroPixelField from "./HeroPixelField";
import HeroFlows from "./HeroFlows";

/* Hero. Centred two-line headline, a short line under it and two square
   buttons, on flat warm grey. Around it, square tiles: each a block of
   colour with a pixel glyph and a small white tag naming one of the
   things Kartikey designs. Thin lines run from every tile to the centre,
   like a diagram of everything feeding into the work. */

type Tile = { glyph?: GlyphName; tag: string; c: string; ink: string; x: string; y: string; s: number; tex?: string };

const TILES: Tile[] = [
  { glyph: "lock",   tag: "Access control", c: "#2271EA", ink: "#F5F6F3", x: "7%",  y: "16%", s: 128, tex: "a" },
  { glyph: "braces", tag: "Design systems", c: "#7CE3D2", ink: "#080D17", x: "78%", y: "11%", s: 104 },
  { glyph: "link",   tag: "Integrations",   c: "#17191B", ink: "#7CE3D2", x: "13%", y: "58%", s: 112, tex: "b" },
  { glyph: "spark",  tag: "AI workflows",   c: "#BCD4F9", ink: "#080D17", x: "82%", y: "56%", s: 136, tex: "c" },
];

export default function Hero() {
  return (
    <section className="sh" aria-labelledby="hero-heading">
      <HeroPixelField />
      <span className="sh__pool" aria-hidden="true" />
      {/* Flow lines: every tile wired into the avatar, a slow dash running inward */}
      <HeroFlows />

      {/* Small loose squares, like stray pixels on the diagram */}
      <span className="sh__dot" style={{ left: "31%", top: "34%" }} aria-hidden="true" />
      <span className="sh__dot" style={{ left: "70%", top: "29%" }} aria-hidden="true" />
      <span className="sh__dot" style={{ left: "64%", top: "78%" }} aria-hidden="true" />
      <span className="sh__dot" style={{ left: "36%", top: "82%" }} aria-hidden="true" />

      {TILES.map((t) => (
        <div key={t.tag} className="sh__tile" data-tex={t.tex}
          style={{ left: t.x, top: t.y, width: t.s, height: t.s, ["--c" as string]: t.c, color: t.ink }} aria-hidden="true">
          <Pixel name={t.glyph!} size={Math.round(t.s * 0.44)} />
          <span className="sh__tag"><span className="sh__tag-i">↳</span>{t.tag}</span>
        </div>
      ))}

      <div className="sh__copy">
        {/* The hub every flow line runs into */}
        <div className="sh__me">
          <Image src="/images/kkey-avatar.png" alt="" width={104} height={104} priority />
        </div>
        <p className="sh__eyebrow">Senior Product Designer at Genea</p>
        {/* Interactive typography: letters near the pointer flick to pixel glyphs */}
        <PixelWave as="h1" id="hero-heading" className="sh__h" lines={["Designing clarity", "in a world of complexity."]} />
        <p className="sh__lede">
          I&apos;m Kartikey, a Senior Product Designer with 9+ years in enterprise SaaS. I design
          access control, design systems and AI workflows that people understand on first use.
        </p>
        <div className="sh__ctas">
          <Link href="#work" className="sb sb--dark">See case studies</Link>
          <Link href="/resume" className="sb sb--light">View résumé</Link>
        </div>
        {/* Proof first: one result from each published case study */}
        <ul className="sh__proof" aria-label="Results from my case studies">
          <li><b>−62%</b> configuration errors<span>Genea I/O Rules</span></li>
          <li><b>40%</b> faster design to development<span>Genea design system</span></li>
          <li><b>78%</b> AI template adoption<span>House of Agents</span></li>
        </ul>
      </div>
    </section>
  );
}
