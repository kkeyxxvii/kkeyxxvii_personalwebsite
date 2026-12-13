import type { Metadata } from "next";
import NotesList from "@/components/editorial/NotesList";
import { PageHeader } from "@/components/system";
import { NOTES_LIVE } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Notes — Kartikey Panchal",
  alternates: { canonical: "/notes" },
  description: "Short notes on complex SaaS workflows, design systems, AI and interaction design by Kartikey Panchal.",
  robots: NOTES_LIVE ? undefined : { index: false, follow: true },
};

export default function NotesPage() {
  return (
    <div className="page-q">
      <PageHeader
        meta={["Notes", "Writing"]}
        title={<>Notes on making <span className="heat-text">complex things simple.</span></>}
        lede="Short pieces on workflows, systems, AI and the craft in between. A few minutes each."
      />
      <NotesList />
    </div>
  );
}
