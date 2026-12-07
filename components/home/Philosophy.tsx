import Scene from "./Scene";

/* 06 · Design philosophy. Full-width gradient room; three principles
   joined by a line that draws itself as the section scrolls past. */

const PRINCIPLES = [
  { t: "Clarity over complexity", d: "Make complicated workflows easier to understand and use." },
  { t: "Systems over isolated screens", d: "Create scalable patterns and reusable experiences." },
  { t: "Collaboration over handoffs", d: "Bring design, product, and engineering closer together." },
];

export default function Philosophy() {
  return (
    <Scene className="ph bleed" aria-labelledby="ph-h">
      <div className="ph__field" aria-hidden="true"><span /><span /><span /></div>
      <div className="wrap ph__in">
        <p className="kicker kicker--on-color">Design philosophy</p>
        <h2 id="ph-h" className="ph__h">Good design makes complexity feel simple.</h2>

        <div className="ph__diagram">
          <svg className="ph__line" viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 10 H1000" pathLength={1} />
          </svg>
          <ol className="ph__list">
            {PRINCIPLES.map((p, i) => (
              <li key={p.t} className="ph__item lg" style={{ ["--i" as string]: i }}>
                <span className="ph__node" aria-hidden="true" />
                <span className="ph__n tnum">0{i + 1}</span>
                <h3 className="ph__t">{p.t}</h3>
                <p className="ph__d">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Scene>
  );
}
