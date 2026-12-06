/* Navigation icons with an outline and a filled state in one drawing.
   Each icon is a closed shape (.f) plus detail strokes: .d sit outside
   the shape and keep the ink colour; .di sit inside it and flip to the
   cut-out colour once the shape fills. Filling is a fill-opacity
   transition, so outline → filled is one continuous change rather than
   a swap between two icons. Styles live in app/liquid.css (.gi). */

export type GlassIconName = "home" | "work" | "play" | "resume" | "about" | "contact";

const SHAPES: Record<GlassIconName, React.ReactNode> = {
  home: (
    <>
      <path className="f" d="M3.8 10.4 12 3.8l8.2 6.6V19a1.6 1.6 0 0 1-1.6 1.6H5.4A1.6 1.6 0 0 1 3.8 19Z" />
      <path className="di" d="M9.8 20.4v-4.6a2.2 2.2 0 0 1 4.4 0v4.6" />
    </>
  ),
  work: (
    <>
      <path className="d" d="M8.8 7.4V6.1A2.1 2.1 0 0 1 10.9 4h2.2a2.1 2.1 0 0 1 2.1 2.1v1.3" />
      <rect className="f" x="3.4" y="7.4" width="17.2" height="12.6" rx="2.8" />
      <path className="di" d="M3.6 12.6h16.8M10.4 12.6v1.6h3.2v-1.6" />
    </>
  ),
  play: (
    <>
      <path className="f" d="M10.6 3.6c.65 4.5 2.35 6.2 6.8 6.85-4.45.65-6.15 2.35-6.8 6.85-.65-4.5-2.35-6.2-6.8-6.85 4.45-.65 6.15-2.35 6.8-6.85Z" />
      <path className="f" d="M18 14.6c.3 1.95 1.05 2.7 3 3-1.95.3-2.7 1.05-3 3-.3-1.95-1.05-2.7-3-3 1.95-.3 2.7-1.05 3-3Z" />
    </>
  ),
  resume: (
    <>
      <path className="f" d="M6.6 3.4h7.3l4.9 4.9v11.1a1.6 1.6 0 0 1-1.6 1.6H6.6A1.6 1.6 0 0 1 5 19.4V5a1.6 1.6 0 0 1 1.6-1.6Z" />
      <path className="di" d="M13.6 3.6v3.6a1.2 1.2 0 0 0 1.2 1.2h3.8M8.6 12.6h6.8M8.6 16.2h4.4" />
    </>
  ),
  about: (
    <>
      <circle className="f" cx="12" cy="8" r="3.7" />
      <path className="f" d="M4.6 20.3c.7-3.9 3.7-6.2 7.4-6.2s6.7 2.3 7.4 6.2Z" />
    </>
  ),
  contact: (
    <>
      <rect className="f" x="3" y="5.4" width="18" height="13.2" rx="2.8" />
      <path className="di" d="m3.9 7.6 8.1 5.6 8.1-5.6" />
    </>
  ),
};

export function GlassIcon({ name, size = 20 }: { name: GlassIconName; size?: number }) {
  return (
    <svg className="gi" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {SHAPES[name]}
    </svg>
  );
}

/* The brand gradient as an SVG paint server, for strokes that show
   progress (reading rings). Rendered once in the root layout; kept out
   of display:none so browsers still resolve it. Mirrors
   --brand-gradient in app/liquid.css. */
export function GlassIconDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", pointerEvents: "none" }}>
      <defs>
        <linearGradient id="brand-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--ring-a)" }} />
          <stop offset="0.5" style={{ stopColor: "var(--ring-b)" }} />
          <stop offset="1" style={{ stopColor: "var(--ring-c)" }} />
        </linearGradient>
      </defs>
    </svg>
  );
}

