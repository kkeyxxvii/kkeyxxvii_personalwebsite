import type { Metadata } from "next";
import Link from "next/link";
import FunGrid from "@/components/editorial/FunGrid";
import { PageHeader } from "@/components/system";

export const metadata: Metadata = {
  title: "Fun — Kartikey Panchal",
  alternates: { canonical: "/fun" },
  description: "Personal experiments by Kartikey Panchal: Pixel Wave type, liquid glass, creative coding, AI prompts, 3D logo explorations and motion.",
};

export default function FunPage() {
  return (
    <div className="page-q">
      <PageHeader
        meta={["Fun", "Experiments"]}
        title={<>Things I make <span className="heat-text">for the joy of it.</span></>}
        lede={<>Small experiments in type, glass, code and motion. Touch them; most of them react.
          The bigger pieces live in the <Link href="/playground" className="ds-link">lab</Link>.</>}
      />
      <FunGrid filters />
    </div>
  );
}
