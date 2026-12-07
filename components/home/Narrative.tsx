import Scene from "./Scene";

/* 02 · Motion narrative. A tall section whose stage pins to the screen
   while four statements take turns: each one rises in as the previous
   leaves, over an aqua / blue / lavender / pink field with moving grain.
   A matching interface fragment enters with each statement.
   Reduced motion: the four statements simply stack. */

const STEPS = [
  "From complex systems to meaningful experiences.",
  "Turning ambiguity into clarity.",
  "Building products that work beautifully at scale.",
  "Designing systems that make better experiences possible.",
];

export default function Narrative() {
  return (
    <Scene className="nar bleed" steps={STEPS.length} aria-labelledby="nar-h">
      <h2 id="nar-h" className="sr-only">How I work</h2>
      <div className="nar__stage">
        <div className="nar__field" aria-hidden="true">
          <span className="nar__blob nar__blob--a" /><span className="nar__blob nar__blob--b" />
          <span className="nar__blob nar__blob--c" /><span className="nar__blob nar__blob--d" />
          <span className="nar__grain" />
        </div>

        <ol className="nar__lines">
          {STEPS.map((s, i) => (
            <li key={s} className="nar__line" data-i={i}>
              <span className="nar__n tnum">{String(i + 1).padStart(2, "0")} / 04</span>
              <p>{s}</p>
            </li>
          ))}
        </ol>

        <div className="nar__cards" aria-hidden="true">
          {/* 01 · a system: an access rule */}
          <div className="nar__card lg" data-i="0">
            <span className="frag__k">Rule · Lobby doors</span>
            <span className="rule"><b>When</b> door forced open</span>
            <span className="rule"><b>If</b> outside schedule</span>
            <span className="rule"><b>Then</b> notify Security</span>
          </div>
          {/* 02 · ambiguity: the questions asked first */}
          <div className="nar__card nar__card--note lg" data-i="1">
            <span className="frag__k">Open questions</span>
            <span>Who can change this rule?</span>
            <span>What happens when two rules disagree?</span>
          </div>
          {/* 03 · scale: one component, every state */}
          <div className="nar__card lg" data-i="2">
            <span className="frag__k">Button · States</span>
            <span className="nar__btns"><i>Default</i><i data-s="hover">Hover</i><i data-s="press">Pressed</i><i data-s="off">Disabled</i></span>
          </div>
          {/* 04 · systems: tokens */}
          <div className="nar__card lg" data-i="3">
            <span className="frag__k">Tokens</span>
            <span className="tok"><i style={{ background: "#7CE3D2" }} />accent.aqua</span>
            <span className="tok"><i style={{ background: "#2271EA" }} />accent.blue</span>
            <span className="tok"><i style={{ background: "#111318" }} />ink.primary</span>
          </div>
        </div>

        <div className="nar__progress" aria-hidden="true"><span /></div>
      </div>
    </Scene>
  );
}
