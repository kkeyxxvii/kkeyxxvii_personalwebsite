import Link from "next/link";

export const metadata = { title: "Page not found | Kartikey Panchal" };

export default function NotFound() {
  return (
    <div className="px-5 md:px-[42px] pt-24 pb-28 flex flex-col items-start">
      <p
        style={{
          margin: "0 0 18px",
          fontFamily: "var(--font-ibm-mono, monospace)",
          fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "#606060",
        }}
      >
        404 · Not found
      </p>
      <h1
        style={{
          margin: 0,
          fontFamily: "var(--font-bdo), var(--font-inter), sans-serif",
          fontSize: "clamp(2rem, 6vw, 4.25rem)", fontWeight: 300,
          lineHeight: 1.05, letterSpacing: "-0.034em", color: "#181617", maxWidth: "16ch",
        }}
      >
        This page isn&apos;t in the <span style={{ fontWeight: 600 }}>portfolio.</span>
      </h1>
      <p style={{ margin: "18px 0 30px", fontSize: 16, lineHeight: 1.5, color: "#606060", maxWidth: "44ch" }}>
        The link may be old, or the case study may have moved. The work itself is one click away.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="contact-btn contact-btn--solid">Back to selected work</Link>
        <Link href="mailto:kkeyxxvii@gmail.com" className="contact-btn">kkeyxxvii@gmail.com</Link>
      </div>
    </div>
  );
}
