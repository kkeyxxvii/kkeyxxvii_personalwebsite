import type { Metadata } from "next";
import CustomDashboardCaseStudy from "@/components/CustomDashboardCaseStudy";
import GeneaGate from "@/components/GeneaGate";

export const metadata: Metadata = {
  title: "Custom analytics dashboard | Kartikey Panchal",
  description:
    "How designing a customisable, real-time dashboard for enterprise facility managers reduced incident response time by 4× and improved operational efficiency by 25%.",
};

export default function CustomDashboardPage() {
  return (
    <GeneaGate title="Custom analytics dashboard">
      <CustomDashboardCaseStudy />
    </GeneaGate>
  );
}
