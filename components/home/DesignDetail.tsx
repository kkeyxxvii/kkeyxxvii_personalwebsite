import Scene from "./Scene";

/* 04 · Design in detail. Real artifacts from the work, laid out as
   floating panels at different depths over a soft gradient canvas:
   this site's own tokens, button states, a motion spec, an access-rule
   workflow, and a before/after taken from a published case study
   (the venue booking flow cut from 6 screens to 3). */
export default function DesignDetail() {
  return (
    <Scene className="sect dd" aria-labelledby="dd-h">
      <div className="wrap">
        <div className="sect__head">
          <p className="kicker">Design in detail</p>
          <h2 id="dd-h" className="sect__h">The parts nobody sees, <span className="heat-text">designed on purpose.</span></h2>
          <p className="sect__lede">Tokens, states, timing and flows. The decisions underneath the screens, kept as real artifacts.</p>
        </div>
      </div>

      <div className="wrap">
        <div className="dd__canvas">
          <div className="dd__field" aria-hidden="true" />

          <figure className="dd__panel dd__panel--tokens" style={{ ["--z" as string]: 1 }}>
            <figcaption className="dd__cap">Design tokens</figcaption>
            <table className="dd__table">
              <tbody>
                {[["bg.paper", "#F5F6F3"], ["ink.primary", "#111318"], ["ink.secondary", "#777D82"], ["accent.aqua", "#7CE3D2"], ["accent.blue", "#2271EA"], ["night.surface", "#111C2B"]].map(([k, v]) => (
                  <tr key={k}><td><i style={{ background: v }} /></td><td>{k}</td><td className="tnum">{v}</td></tr>
                ))}
              </tbody>
            </table>
          </figure>

          <figure className="dd__panel dd__panel--states" style={{ ["--z" as string]: 2 }}>
            <figcaption className="dd__cap">Component · Button</figcaption>
            <div className="dd__states">
              <span className="dd__b">Default</span>
              <span className="dd__b" data-s="hover">Hover</span>
              <span className="dd__b" data-s="press">Pressed</span>
              <span className="dd__b" data-s="focus">Focus</span>
              <span className="dd__b" data-s="off">Disabled</span>
            </div>
          </figure>

          <figure className="dd__panel dd__panel--motion lg" style={{ ["--z" as string]: 3 }}>
            <figcaption className="dd__cap">Interaction · Toggle</figcaption>
            <div className="dd__motion">
              <span className="mini-toggle mini-toggle--live" />
              <svg viewBox="0 0 120 60" className="dd__curve" aria-hidden="true">
                <path d="M4 56 C 30 4, 44 4, 116 4" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <p className="dd__spec tnum">220ms · cubic-bezier(.22, 1, .36, 1)</p>
          </figure>

          <figure className="dd__panel dd__panel--flow" style={{ ["--z" as string]: 1.5 }}>
            <figcaption className="dd__cap">Workflow · I/O rule</figcaption>
            <ol className="dd__flow">
              <li><b>Trigger</b>Input changes</li>
              <li><b>Condition</b>Schedule, zone</li>
              <li><b>Action</b>Output, notify</li>
            </ol>
            <p className="dd__note">Conflicts flagged before the rule goes live.</p>
          </figure>

          <figure className="dd__panel dd__panel--ba" style={{ ["--z" as string]: 2.5 }}>
            <figcaption className="dd__cap">Before / after · Venue booking</figcaption>
            <div className="dd__ba">
              <div><em>Before</em><span className="dd__steps">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</span><b className="tnum">6 screens</b></div>
              <div data-after><em>After</em><span className="dd__steps">{Array.from({ length: 3 }, (_, i) => <i key={i} />)}</span><b className="tnum">3 screens</b></div>
            </div>
          </figure>
        </div>
      </div>
    </Scene>
  );
}
