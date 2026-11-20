import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { EMAIL, LINKEDIN, LOCATION, RESUME_PDF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Kartikey Panchal",
  description: "Get in touch with Kartikey Panchal, Senior Product Designer, about senior and staff product design roles or a product problem worth solving.",
  alternates: { canonical: "/contact" },
};

const MONO    = "var(--font-ibm-mono, var(--font-geist-mono), monospace)";
const DISPLAY = "var(--font-bdo), var(--font-inter), system-ui, sans-serif";

export default function ContactPage() {
  return (
    <div className="px-5 md:px-[42px] pt-14 md:pt-24 pb-24">
      <p className="flex items-center gap-2" style={{ margin: "0 0 18px", fontFamily: MONO, fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--ink-2)" }}>
        <span aria-hidden="true" style={{ width: 7, height: 7, borderRadius: "50%", background: "#3ad759", display: "inline-block" }} />
        Available for senior and staff product design roles
      </p>
      <h1 style={{ margin: 0, fontFamily: DISPLAY, fontSize: "clamp(2rem, 6.2vw, 4.5rem)", fontWeight: 300, lineHeight: 1.04, letterSpacing: "-0.035em", color: "var(--ink)", maxWidth: "14ch" }}>
        Let&apos;s create something <span style={{ fontWeight: 600 }}>meaningful.</span>
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-12 pt-12 md:pt-16">
        <div className="md:col-span-5">
          <p style={{ margin: 0, fontFamily: DISPLAY, fontSize: 17, lineHeight: 1.55, color: "var(--ink-2)", maxWidth: "36ch" }}>
            Tell me about the product, the problem, and where it is stuck. The fastest route is a direct email.
          </p>
          <dl style={{ margin: "30px 0 0" }}>
            {[
              { k: "Email",    v: <Link href={`mailto:${EMAIL}`} className="u-mark" style={{ color: "var(--ink)" }}>{EMAIL}</Link> },
              { k: "LinkedIn", v: <Link href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="u-mark" style={{ color: "var(--ink)" }}>linkedin.com/in/kkeyxxvii</Link> },
              { k: "Based in", v: LOCATION },
              { k: "Résumé",   v: <a href={RESUME_PDF} download className="u-mark" style={{ color: "var(--ink)" }}>Download PDF</a> },
            ].map((row) => (
              <div key={row.k} className="flex items-baseline gap-6 py-4" style={{ borderTop: "1px solid rgba(var(--ink-rgb),0.08)" }}>
                <dt style={{ width: 84, flexShrink: 0, fontFamily: MONO, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ink-3)" }}>{row.k}</dt>
                <dd style={{ margin: 0, fontFamily: DISPLAY, fontSize: 16, color: "var(--ink)" }}>{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
