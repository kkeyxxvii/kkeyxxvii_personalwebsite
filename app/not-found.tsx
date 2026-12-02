import Link from "next/link";
import { Arrow } from "@/components/Expressive";

export const metadata = { title: "Page not found | Kartikey Panchal" };

export default function NotFound() {
  return (
    <div className="heat-stage grain px-5 md:px-[42px] pt-16 md:pt-24 pb-28">
      <div className="heat-orb" aria-hidden="true" style={{ left: "10%", top: "-20%" }} />
      <div className="relative" style={{ zIndex: 1 }}>
        <p className="kicker flex items-center gap-3" style={{ margin: "0 0 28px" }}>
          <span className="chip" style={{ padding: "4px 10px" }}>404</span> Not found
        </p>

        <p className="mega rise" aria-hidden="true" style={{ margin: 0 }}>
          <span className="outline-text">4</span><span className="heat-text">0</span><span className="outline-text">4</span>
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-8 mt-10 md:mt-14">
          <h1 className="display lg:col-span-7 rise" style={{ margin: 0, fontSize: "var(--display-l)", "--rise-delay": "120ms" } as React.CSSProperties}>
            This page took a <b>different path.</b>
          </h1>
          <div className="lg:col-span-4 lg:col-start-9 rise" style={{ "--rise-delay": "220ms" } as React.CSSProperties}>
            <p style={{ margin: "0 0 26px", fontSize: 17, lineHeight: 1.5, color: "var(--ink-2)", maxWidth: "40ch" }}>
              The link may be old, or the case study may have moved. The work itself is one click away.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/work" className="btn btn--heat" data-magnetic>See the work <Arrow /></Link>
              <Link href="/" className="btn btn--ghost" data-magnetic>Back to home</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
