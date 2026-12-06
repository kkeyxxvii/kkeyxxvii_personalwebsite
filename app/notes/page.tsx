import type { Metadata } from "next";
import NotesList from "@/components/editorial/NotesList";

export const metadata: Metadata = {
  title: "Notes — Kartikey Panchal",
  alternates: { canonical: "/notes" },
  description: "Short notes on complex SaaS workflows, design systems, AI and interaction design by Kartikey Panchal.",
};

export default function NotesPage() {
  return (
    <div className="page-q">
      <header className="page-q__head">
        <h1 className="page-q__h">Notes on making complex things simple.</h1>
        <p className="page-q__p">Short pieces on workflows, systems, AI and the craft in between. A few minutes each.</p>
      </header>
      <NotesList />
    </div>
  );
}
