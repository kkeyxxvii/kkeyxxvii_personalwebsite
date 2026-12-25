import type { Metadata } from "next";
import WorkArchive from "@/components/WorkArchive";

export const metadata: Metadata = {
  title: "Work — Kartikey Panchal",
  description: "Case studies in enterprise access control, AI-driven workflows, analytics dashboards and accessible public services, by Senior Product Designer II Kartikey Panchal.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return <WorkArchive />;
}
