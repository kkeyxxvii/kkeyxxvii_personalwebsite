/* Re-mounts on every navigation, so each route arrives with the same
   soft focus-pull (see .page-enter in liquid.css). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
