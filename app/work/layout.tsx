import NextProject from "@/components/NextProject";

/* Wraps the archive and every case study. NextProject renders nothing on
   the archive itself — it only matches a project's own URL. */
export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <NextProject />
    </>
  );
}
