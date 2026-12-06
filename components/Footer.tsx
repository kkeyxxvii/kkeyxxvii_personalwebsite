"use client";

import Link from "next/link";
import FooterWordmark from "./FooterWordmark";
import { EMAIL, LINKEDIN, LOCATION } from "@/lib/site";

/* The close, kept quiet: one line, the ways to answer it, then the
   outlined KKEYXXVII signature at the very bottom. */
export default function Footer() {
  return (
    <footer className="mt-auto site-footer qfoot">
      <section id="contact" aria-labelledby="cta-heading" className="qfoot__close">
        <h2 id="cta-heading" className="qfoot__h">Have something interesting to design? <span>Let&apos;s talk.</span></h2>
        <dl className="qfoot__meta">
          <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
          <div><dt>Elsewhere</dt><dd><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a> · <Link href="/resume">Résumé</Link></dd></div>
          <div><dt>Based in</dt><dd>{LOCATION}</dd></div>
        </dl>
      </section>

      <div className="ksig qfoot__sig">
        <FooterWordmark />
        <div className="ksig__row">
          <span><b>KKEYXXVII<sup className="brand-r" aria-hidden="true">®</sup></b> · Kartikey Panchal</span>
          <span>Designed and built in Geist Sans, Mono and Pixel</span>
          <span>© 2026 Kartikey Panchal</span>
        </div>
      </div>
    </footer>
  );
}
