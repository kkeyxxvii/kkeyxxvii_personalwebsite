import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NOTES, readableNotes } from "@/lib/notes";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return readableNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const n = readableNotes().find((x) => x.slug === slug);
  if (!n) return { title: "Notes — Kartikey Panchal" };
  return { title: `${n.title} — Notes`, description: n.dek, alternates: { canonical: `/notes/${n.slug}` } };
}

export default async function NotePage({ params }: PageProps) {
  const { slug } = await params;
  const note = readableNotes().find((x) => x.slug === slug);
  if (!note) notFound();
  const idx = NOTES.findIndex((x) => x.slug === slug);

  return (
    <article className="page-q">
      <div className="ds-ph__meta">
        <Link href="/notes" className="ds-link" style={{ textTransform: "none", letterSpacing: 0 }}>← All notes</Link>
        <span>{String(idx + 1).padStart(2, "0")} · {note.topic}</span>
      </div>
      <div className="note">
        {note.draft && <p className="note__draft">Draft for review · not shown on the live site</p>}
        <h1 className="note__h ds-ph__h">{note.title}</h1>
        <p className="note__dek">{note.dek}</p>
        <div className="note__body">
          {note.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <p className="ed-label note__sig">— Kartikey Panchal</p>
      </div>
    </article>
  );
}
