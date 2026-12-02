import type { Metadata } from "next";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon, Linkedin01Icon, Location01Icon, Download04Icon } from "@hugeicons/core-free-icons";
import ContactForm from "@/components/ContactForm";
import { PageHero, LocalClock, Arrow } from "@/components/Expressive";
import { EMAIL, LINKEDIN, LOCATION, RESUME_PDF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Kartikey Panchal",
  description: "Get in touch with Kartikey Panchal, Senior Product Designer, about senior and staff product design roles or a product problem worth solving.",
  alternates: { canonical: "/contact" },
};

const DISPLAY = "var(--font-display)";

const CHANNELS = [
  { k: "Email",    v: EMAIL,                       href: `mailto:${EMAIL}`, icon: Mail01Icon },
  { k: "LinkedIn", v: "linkedin.com/in/kkeyxxvii", href: LINKEDIN,          icon: Linkedin01Icon, external: true },
  { k: "Résumé",   v: "Download the PDF",          href: RESUME_PDF,        icon: Download04Icon, download: true },
];

export default function ContactPage() {
  return (
    <div className="pb-24">
      <PageHero
        index="05"
        label="Contact · Open to senior & staff roles"
        size="xxl"
        orb="center"
        lines={[
          <span key="a">Let&apos;s create</span>,
          <span key="b" className="lg:pl-[9vw] inline-block">something</span>,
          <b key="c" className="heat-text">meaningful.</b>,
        ]}
        lede={<>Tell me about the product, the problem, and where it is stuck. The fastest route is a direct email.</>}
      />

      <div className="px-5 md:px-[42px] grid grid-cols-1 lg:grid-cols-12 gap-x-6 gap-y-10">
        <div className="lg:col-span-5 flex flex-col gap-4">
          {CHANNELS.map((c) => (
            <Link
              key={c.k}
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              {...(c.download ? { download: true } : {})}
              className="tile spot p-6 flex items-center gap-5"
            >
              <span className="icon-disc"><HugeiconsIcon icon={c.icon} size={22} strokeWidth={1.8} aria-hidden="true" /></span>
              <span className="flex-1 min-w-0">
                <span className="kicker block" style={{ marginBottom: 4 }}>{c.k}</span>
                <span style={{ display: "block", fontFamily: DISPLAY, fontSize: "clamp(17px, 1.6vw, 22px)", fontWeight: 600, letterSpacing: "-0.02em", color: "var(--ink)", overflowWrap: "anywhere" }}>{c.v}</span>
              </span>
              <span style={{ color: "var(--ink)" }}><Arrow size={20} /></span>
            </Link>
          ))}
          <div className="tile tile--ink p-6 flex items-center gap-5">
            <span className="icon-disc" style={{ background: "rgba(var(--bg-rgb),0.08)", borderColor: "rgba(var(--bg-rgb),0.14)" }}>
              <HugeiconsIcon icon={Location01Icon} size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span>
              <span className="kicker block" style={{ marginBottom: 4, color: "inherit", opacity: 0.7 }}>Based in</span>
              <span style={{ fontFamily: DISPLAY, fontSize: 18, fontWeight: 600, letterSpacing: "-0.02em" }}>{LOCATION}</span>
              <span className="block" style={{ marginTop: 4, fontFamily: DISPLAY, fontSize: 14, opacity: 0.75 }}>It&apos;s <LocalClock /> here right now.</span>
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="tile p-6 md:p-10">
            <h2 style={{ margin: "0 0 26px", fontFamily: DISPLAY, fontSize: "clamp(1.6rem, 2.6vw, 2.25rem)", fontWeight: 600, letterSpacing: "-0.035em", color: "var(--ink)" }}>
              Write a message
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
