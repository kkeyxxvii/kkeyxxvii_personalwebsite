import Hero from "@/components/spring/Hero";
import Statement from "@/components/spring/Statement";
import WorkSteps from "@/components/spring/WorkSteps";
import Principles from "@/components/spring/Principles";
import { About, Fun } from "@/components/spring/AboutNotes";

/* Home, ordered for a hiring manager: who I am and proof (hero) ·
   selected work as a pinned index · how I work · the creed ·
   about · a little play. Then the shared close and footer. */

export default function Home() {
  return (
    <div className="sp">
      <Hero />
      <WorkSteps />
      <Principles />
      <Statement />
      <About />
      <Fun />
    </div>
  );
}
