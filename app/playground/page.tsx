import type { Metadata } from "next";
import FunContent from "@/components/FunContent";

export const metadata: Metadata = {
  title: "Lab — Kartikey Panchal",
  alternates: { canonical: "/playground" },
  description: "Interaction experiments — Pixel Wave type, a dotted cursor field, access-control nodes and a design token explorer — plus side projects by Kartikey Panchal.",
};

export default function FunPage() {
  return <FunContent />;
}
