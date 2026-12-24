import type { Metadata } from "next";
import GeneaIOCaseStudy from "@/components/GeneaIOCaseStudy";
import GeneaGate from "@/components/GeneaGate";

export const metadata: Metadata = {
  title: "Preventing silent misconfiguration | Kartikey Panchal",
  description:
    "How redesigning one form section stopped security hardware from behaving unpredictably — and what the data showed afterward.",
};

export default function GeneaIOPage() {
  return (
    <GeneaGate title="Preventing silent misconfiguration">
      <GeneaIOCaseStudy />
    </GeneaGate>
  );
}
