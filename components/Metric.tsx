import type { MetricData } from "@/lib/projects";

/* One result, with the evidence behind it. Every surface that shows a
   case-study number renders it through here, from lib/projects, so the
   hero, the card and the study cannot disagree.

   Plain text on the server: no count-up, nothing that is 0 without JS. */
export default function Metric({
  m, size = "md", evidence = true,
}: { m: MetricData; size?: "sm" | "md" | "lg"; evidence?: boolean }) {
  const facts = [
    m.baseline && m.result ? `${m.baseline} → ${m.result}` : m.baseline ? `Before: ${m.baseline}` : null,
    m.sample ? `Sample: ${m.sample}` : null,
    m.method ? `Method: ${m.method}` : null,
  ].filter(Boolean) as string[];
  return (
    <span className={`mt mt--${size}`}>
      <b className="mt__v tnum">{m.value}</b>
      <span className="mt__l">{m.label}</span>
      {evidence && facts.length > 0 && (
        <span className="mt__e">{facts.map((f) => <span key={f}>{f}</span>)}</span>
      )}
    </span>
  );
}
