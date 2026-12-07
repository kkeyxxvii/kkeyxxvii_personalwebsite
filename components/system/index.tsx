import type { ReactNode } from "react";

/* KKEYXXVII design-system primitives. Styles live in app/system.css;
   these only fix the markup so every page opens and divides the same way. */

/* Page header: metadata line, one headline, an optional lede and aside. */
export function PageHeader({
  meta, title, lede, aside, id, as: Tag = "h1",
}: {
  meta?: ReactNode[]; title: ReactNode; lede?: ReactNode; aside?: ReactNode; id?: string; as?: "h1" | "h2";
}) {
  return (
    <header className="ds-ph">
      {meta && meta.length > 0 && (
        <p className="ds-ph__meta">{meta.map((m, i) => <span key={i}>{m}</span>)}</p>
      )}
      <Tag id={id} className="ds-ph__h">{title}</Tag>
      {lede && <div className="ds-ph__lede">{lede}</div>}
      {aside && <div className="ds-ph__aside">{aside}</div>}
    </header>
  );
}

/* Section header: a hairline, a small kicker, a title and an optional action. */
export function SectionHeader({
  title, kicker, action, id,
}: { title: ReactNode; kicker?: ReactNode; action?: ReactNode; id?: string }) {
  return (
    <div className="ds-sh">
      <div>
        {kicker && <span className="ds-sh__k">{kicker}</span>}
        <h2 id={id} className="ds-sh__h">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function Tag({ children, on }: { children: ReactNode; on?: boolean }) {
  return <span className={`ds-tag${on ? " ds-tag--on" : ""}`}>{children}</span>;
}
