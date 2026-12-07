import Link from "next/link";

/* Design in detail as a bento. Left: the claim and two buttons. Right:
   four textured tiles, each holding one real artifact on a white card,
   with a caption bar underneath — bold title, grey line. */

export default function Detail() {
  return (
    <section className="dt" aria-labelledby="dt-h">
      <div className="sw-wrap dt__grid">
        <div className="dt__side">
          <p className="sk">Design in detail</p>
          <h2 id="dt-h" className="dt__h">The parts nobody sees. Designed on purpose.</h2>
          <p className="dt__p">Tokens, states, timing and flows: the decisions underneath the screens, kept as real artifacts.</p>
          <div className="dt__ctas">
            <Link href="/work" className="sb sb--dark">See case studies</Link>
            <Link href="/fun" className="sb sb--light">Experiments</Link>
          </div>
        </div>

        <div className="dt__bento">
          <figure className="dt__tile dt__tile--wide" data-tex="b">
            <div className="dt__stage">
              <div className="dt__card">
                <p className="dt__card-h">Design tokens</p>
                <table className="dt__table"><tbody>
                  {[["bg.offwhite", "#F5F6F3"], ["ink.midnight", "#080D17"], ["ink.charcoal", "#17191B"], ["accent.blue", "#2271EA"], ["accent.aqua", "#7CE3D2"]].map(([k, v]) => (
                    <tr key={k}><td><i style={{ background: v }} /></td><td>{k}</td><td className="tnum">{v}</td></tr>
                  ))}
                </tbody></table>
              </div>
            </div>
            <figcaption><b>Tokens before components.</b> One source of truth for every product.</figcaption>
          </figure>

          <figure className="dt__tile" data-tex="c">
            <div className="dt__stage">
              <div className="dt__card dt__card--col">
                <p className="dt__card-h">Button · States</p>
                <span className="dt__b">Default</span>
                <span className="dt__b" data-s="h">Hover</span>
                <span className="dt__b" data-s="f">Focus</span>
                <span className="dt__b" data-s="o">Disabled</span>
              </div>
            </div>
            <figcaption><b>Every state, specified.</b> Nothing left to guess.</figcaption>
          </figure>

          <figure className="dt__tile" data-tex="d">
            <div className="dt__stage">
              <div className="dt__card dt__card--col">
                <p className="dt__card-h">Workflow · I/O rule</p>
                <p className="dt__rule"><b>Trigger</b> Input changes</p>
                <p className="dt__rule"><b>Condition</b> Schedule, zone</p>
                <p className="dt__rule"><b>Action</b> Output, notify</p>
              </div>
            </div>
            <figcaption><b>Conflicts flagged early.</b> Before the rule goes live.</figcaption>
          </figure>

          <figure className="dt__tile dt__tile--wide" data-tex="a">
            <div className="dt__stage">
              <div className="dt__card dt__ba">
                <div><em>Before</em><span>{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</span><b className="tnum">6 screens</b></div>
                <div data-after><em>After</em><span>{Array.from({ length: 3 }, (_, i) => <i key={i} />)}</span><b className="tnum">3 screens</b></div>
              </div>
            </div>
            <figcaption><b>Half the steps.</b> Venue booking, cut from six screens to three.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
