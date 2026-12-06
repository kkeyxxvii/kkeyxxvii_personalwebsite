import type { Metadata } from "next";
import Link from "next/link";
import FunGrid from "@/components/editorial/FunGrid";

export const metadata: Metadata = {
  title: "Fun — Kartikey Panchal",
  alternates: { canonical: "/fun" },
  description: "Personal experiments by Kartikey Panchal: Pixel Wave type, liquid glass, creative coding, AI prompts, 3D logo explorations and motion.",
};

export default function FunPage() {
  return (
    <div className="page-q">
      <header className="page-q__head">
        <h1 className="page-q__h">Things I make for the joy of it.</h1>
        <p className="page-q__p">
          Small experiments in type, glass, code and motion. Touch them; most of them react.
          The bigger pieces live in the <Link href="/playground" className="q-link">lab</Link>.
        </p>
      </header>
      <FunGrid filters />
    </div>
  );
}
