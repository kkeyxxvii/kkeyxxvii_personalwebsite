import Hero from "@/components/spring/Hero";
import Statement from "@/components/spring/Statement";
import WorkSteps from "@/components/spring/WorkSteps";
import Principles from "@/components/spring/Principles";
import Detail from "@/components/spring/Detail";
import { About, Fun, Notes } from "@/components/spring/AboutNotes";

/* Home, as one long product page:
   hero diagram · statement band + pixel strip · pinned work index ·
   philosophy room · design-in-detail bento · about · fun · notes,
   then the shared close and footer. Flat colour, square corners. */

export default function Home() {
  return (
    <div className="sp">
      <Hero />
      <Statement />
      <WorkSteps />
      <Principles />
      <Detail />
      <About />
      <Fun />
      <Notes />
    </div>
  );
}
