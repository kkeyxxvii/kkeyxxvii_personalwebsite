/* Notes — short design-thinking pieces.

   STATUS: every note below is a DRAFT written by Claude from facts already
   on this site (résumé, principles, case studies) for Kartikey to edit.
   Drafts render only in local development (with a "Draft" badge). In
   production the Notes section lists the topics as "coming soon" until a
   note's `draft` flag is set to false. */

export type Note = {
  slug: string;
  topic: string;      // short technical label
  title: string;
  dek: string;        // one-line summary
  body: string[];     // short paragraphs
  draft: boolean;
};

export const NOTES: Note[] = [
  {
    slug: "complex-saas-workflows",
    topic: "Workflows",
    title: "Understand the system before you draw the screen",
    dek: "Complex SaaS workflows fail at the edges, so start there.",
    body: [
      "In access control, a rule that looks right on screen can still lock the wrong door. That's why I start with the system, not the interface: what triggers what, who is allowed to change it, and what happens when two rules disagree.",
      "On Genea's I/O Rules the hard part wasn't the form. It was making a misconfiguration visible before it went live. The interface got simpler once the model underneath was clear.",
      "My rule of thumb: if I can't explain the workflow as a sentence, the screen isn't ready.",
    ],
    draft: true,
  },
  {
    slug: "scalable-design-systems",
    topic: "Systems",
    title: "A design system is an agreement, not a library",
    dek: "Consistency comes from shared decisions more than shared components.",
    body: [
      "At Genea I've led a design system used across every product. The components matter, but what scales is the set of decisions behind them: when to use a pattern, when not to, and who gets to change it.",
      "Tokens first, then components, then documentation people actually read. When design and engineering name things the same way, handoff stops being a translation step.",
      "The measure I care about isn't the number of components. It's how rarely someone has to ask.",
    ],
    draft: true,
  },
  {
    slug: "product-design-with-ai",
    topic: "AI",
    title: "AI should shorten the path, not hide it",
    dek: "Designing AI features that people can still operate and trust.",
    body: [
      "On House of Agents the goal was to make AI sales agents operable by managers who aren't technical. The model could do a lot; the design job was making its behaviour legible and its mistakes recoverable.",
      "I use AI in my own process too: exploring directions, drafting specs, prototyping in code. It speeds up the middle. The framing at the start and the judgement at the end are still the designer's job.",
      "Human judgement, AI acceleration. In that order.",
    ],
    draft: true,
  },
  {
    slug: "ux-patterns-interaction",
    topic: "Interaction",
    title: "Every interaction should earn its place",
    dek: "Fewer steps, clearer states, honest feedback.",
    body: [
      "A dashboard widget that took three clicks to add became a single drag. Nothing fancy, just one fewer decision for someone doing it fifty times a day.",
      "I look for the states people actually see: empty, loading, partial, error, done. Most interaction problems hide in the transitions between them, not in the happy path.",
      "Motion and micro-interactions are there to explain what changed. If they don't, they go.",
    ],
    draft: true,
  },
  {
    slug: "lessons-enterprise-design",
    topic: "Enterprise",
    title: "Design for the real workflow, including the messy parts",
    dek: "What nine years of enterprise SaaS has taught me.",
    body: [
      "Enterprise users are experts in their own work and patient with nothing. They will find the edge case on day one, so I try to find it on day zero.",
      "Rebuilding a government insurance portal to WCAG 2.1 AA was a reminder that accessibility is a workflow requirement, not a polish step. The same goes for permissions, audit trails and bulk actions.",
      "Simplify the complexity without removing the functionality people depend on.",
    ],
    draft: true,
  },
  {
    slug: "process-and-experimentation",
    topic: "Process",
    title: "Make it real early, then make it right",
    dek: "Prototypes, experiments and the lab behind the work.",
    body: [
      "I prototype sooner than feels comfortable. A rough working thing settles arguments that a polished static screen can't.",
      "The Lab on this site is where that habit lives: Pixel Wave type, a dotted cursor field, a design token explorer. Some of it turns into product patterns; most of it just keeps the craft sharp.",
      "Experiments are cheap. Guessing in production isn't.",
    ],
    draft: true,
  },
];

/** Notes that may be shown as full articles in this environment. */
export function readableNotes(): Note[] {
  const dev = process.env.NODE_ENV !== "production";
  return NOTES.filter((n) => !n.draft || dev);
}

/** Notes stays out of the navigation, footer and search until at least
    two notes are published, so visitors never land on a page of drafts. */
export const NOTES_LIVE = NOTES.filter((n) => !n.draft).length >= 2;
