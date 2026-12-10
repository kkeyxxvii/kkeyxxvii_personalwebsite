/* Principles. A full-width indigo room: the philosophy set large in
   white, then a two-column comparison — how complex products usually
   get built (crossed) against how Kartikey builds them (checked). */

const PAIRS = [
  ["Screens designed one at a time", "Systems that scale to every screen"],
  ["Complexity passed on to the operator", "Clarity designed in, states made obvious"],
  ["Handoffs thrown over a wall", "Design, product and engineering in one loop"],
  ["Edge cases found in production", "Conflicts and errors designed before launch"],
];

export default function Principles() {
  return (
    <section className="pr" aria-labelledby="pr-h">
      <div className="sw-wrap">
        <p className="sk sk--on">Design philosophy</p>
        <h2 id="pr-h" className="pr__h">Good design makes<br />complexity feel simple.</h2>
        <p className="pr__sub">Understand the system before designing the interface.</p>

        <div className="pr__cmp">
          <div className="pr__col">
            <p className="pr__k">Usually</p>
            <ul>{PAIRS.map(([a]) => <li key={a}><span className="pr__x" aria-hidden="true">✕</span><span className="pr__t">{a}</span></li>)}</ul>
          </div>
          <div className="pr__col pr__col--yes">
            <p className="pr__k">How I work</p>
            <ul>{PAIRS.map(([, b]) => <li key={b}><span className="pr__v" aria-hidden="true">✓</span>{b}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}
