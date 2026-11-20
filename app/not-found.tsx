import Link from "next/link";

export const metadata = { title: "Page not found | Kartikey Panchal" };

export default function NotFound() {
  return (
    <div className="px-5 md:px-[42px] pt-24 pb-28 flex flex-col items-start">
      <p
        style={{
          margin: "0 0 18px",
          fontFamily: "var(--font-ibm-mono, monospace)",
          fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ink-2)",
        }}
      >
        404 · Not found
      </p>
      <h1
        style={{
          margin: 0,
          fontFamily: "var(--font-bdo), var(--font-inter), sans-serif",
          fontSize: "clamp(2rem, 6vw, 4.25rem)", fontWeight: 300,
          lineHeight: 1.05, letterSpacing: "-0.034em", color: "var(--ink)", maxWidth: "16ch",
        }}
      >
        Looks like this page took a <span style={{ fontWeight: 600 }}>different path.</span>
      </h1>
      <p style={{ margin: "18px 0 30px", fontSize: 16, lineHeight: 1.5, color: "var(--ink-2)", maxWidth: "44ch" }}>
        The link may be old, or the case study may have moved. The work itself is one click away.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="contact-btn contact-btn--solid">Back to home</Link>
        <Link href="/work" className="contact-btn">Back to work</Link>
      </div>
    </div>
  );
}
