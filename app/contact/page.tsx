import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { LocalClock } from "@/components/Expressive";
import { PageHeader } from "@/components/system";
import { EMAIL, LINKEDIN, LOCATION, RESUME_PDF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Kartikey Panchal",
  description: "Get in touch with Kartikey Panchal, Senior Product Designer II, about senior and staff product design roles or a product problem worth solving.",
  alternates: { canonical: "/contact" },
};

const CHANNELS = [
  { k: "Email",    v: EMAIL,                       href: `mailto:${EMAIL}` },
  { k: "LinkedIn", v: "linkedin.com/in/kkeyxxvii", href: LINKEDIN, external: true },
  { k: "Résumé",   v: "Download the PDF",          href: RESUME_PDF, download: true },
];

export default function ContactPage() {
  return (
    <div className="page-q">
      <PageHeader
        meta={["Contact", "Open to senior & staff roles"]}
        title={<>Let&apos;s create something <span className="heat-text">meaningful.</span></>}
        lede="Tell me about the product, the problem, and where it is stuck. The fastest route is a direct email."
      />

      <div className="ds-contact">
        <div>
          <ul className="ds-channels">
            {CHANNELS.map((c) => (
              <li key={c.k}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(c.download ? { download: true } : {})}
                >
                  <span className="k">{c.k}</span>
                  <span className="v">{c.v}</span>
                  <span className="go" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
            <li>
              <div>
                <span className="k">Based in</span>
                <span className="v">{LOCATION} · <LocalClock /></span>
              </div>
            </li>
          </ul>
        </div>

        <div className="tile ds-form">
          <h2 className="ds-form__h">Write a message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
