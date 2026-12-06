import Link from "next/link";
import { NOTES, readableNotes } from "@/lib/notes";

/* Ruled list of notes. Readable notes link to their article; the rest
   (unapproved drafts in production) show as "coming soon". */
export default function NotesList({ limit }: { limit?: number }) {
  const readable = new Set(readableNotes().map((n) => n.slug));
  const list = typeof limit === "number" ? NOTES.slice(0, limit) : NOTES;
  return (
    <ol className="ed-notes">
      {list.map((n, i) => {
        const open = readable.has(n.slug);
        const inner = (
          <>
            <span className="ed-notes__n tnum">{String(i + 1).padStart(2, "0")}</span>
            <span className="ed-notes__k">{n.topic}</span>
            <span className="ed-notes__t">
              {n.title}
              {open && n.draft && <em className="ed-notes__draft">Draft</em>}
            </span>
            <span className="ed-notes__d">{open ? n.dek : "Coming soon"}</span>
            <span className="ed-notes__go" aria-hidden="true">{open ? "↗" : ""}</span>
          </>
        );
        return (
          <li key={n.slug}>
            {open
              ? <Link href={`/notes/${n.slug}`} className="ed-notes__row">{inner}</Link>
              : <div className="ed-notes__row is-soon">{inner}</div>}
          </li>
        );
      })}
    </ol>
  );
}
