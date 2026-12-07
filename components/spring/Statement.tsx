import Scene from "@/components/home/Scene";
import Pixel, { type GlyphName } from "./Pixel";

/* Statement. A tall band of soft blue texture with the working creed set
   large and centred; lines brighten one by one as the band scrolls past.
   Square white interface fragments sit at the edges. A lime strip of
   pixel glyphs closes it. Reduced motion: every line is fully lit. */

const LINES = [
  "I turn complex systems into products people understand on first use",
  "by designing the system underneath the screens, not just the screens.",
  "Fully considered, made for real operators,",
  "from a single door to an enterprise estate.",
];

const STRIP: GlyphName[] = ["k", "lock", "braces", "grid", "link", "spark", "door", "eye"];

export default function Statement() {
  return (
    <>
      <Scene className="st" steps={LINES.length} aria-labelledby="st-h">
        <h2 id="st-h" className="sr-only">How I work</h2>
        <div className="st__stage">
          <div className="st__tex" aria-hidden="true" />

          <p className="st__text">
            {LINES.map((l, i) => <span key={l} className="st__line" data-i={i}>{l} </span>)}
          </p>

          <div className="st__card st__card--a" aria-hidden="true">
            <p className="st__card-h">Rule · Lobby doors</p>
            <p><b>When</b> door forced open</p>
            <p><b>If</b> outside schedule</p>
            <p><b>Then</b> notify Security</p>
          </div>
          <div className="st__card st__card--b" aria-hidden="true">
            <p className="st__card-h">Tokens</p>
            <p><i style={{ background: "#2271EA" }} />accent.blue</p>
            <p><i style={{ background: "#7CE3D2" }} />accent.aqua</p>
            <p><i style={{ background: "#17191B" }} />ink.charcoal</p>
          </div>
          <div className="st__card st__card--c" aria-hidden="true">
            <p className="st__card-h">Button · States</p>
            <p className="st__states"><i>Default</i><i data-s="h">Hover</i><i data-s="o">Disabled</i></p>
          </div>
        </div>
      </Scene>

      <div className="strip" aria-hidden="true">
        <div className="strip__track">
          {[0, 1].map((k) => (
            <div key={k} className="strip__set">
              {Array.from({ length: 3 }).flatMap((_, j) => STRIP.map((g) => <Pixel key={`${k}-${j}-${g}`} name={g} size={22} />))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
