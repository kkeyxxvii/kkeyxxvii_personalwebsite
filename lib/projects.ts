/* One content model for every surface that lists work: the homepage, the
   archive, next-project navigation and the sitemap. Add or reorder here.

   Titles follow [verb] + [what changed] + [constraint]. Every metric,
   role and challenge is taken from that project's own case study. */
export type WorkCategory =
  | "Enterprise SaaS" | "AI & Automation" | "Design Systems"
  | "UX & Product Strategy" | "Experiments";

export const WORK_CATEGORIES: WorkCategory[] = [
  "Enterprise SaaS", "AI & Automation", "Design Systems", "UX & Product Strategy", "Experiments",
];

export type ProjectMedia =
  | { type: "component"; src: string }
  | { type: "video";     src: string }
  | { type: "image";     src: string };

/** One number, stated once. The hero, the card and the case study all
    render it from here through <Metric>, so they cannot drift apart.
    Leave a field out rather than guess: only what the case study states. */
export interface MetricData {
  value:     string;   // the headline figure, e.g. "−62%"
  label:     string;   // what moved, in sentence case
  short?:    string;   // a shorter label for tight spots (the hero)
  baseline?: string;   // where it started
  result?:   string;   // where it ended
  sample?:   string;   // who or how many
  method?:   string;   // how it was measured
  href:      string;   // the section of the study that shows it
}

export interface Project {
  id:        string;
  title:     string;
  subtitle:  string;
  year:      string;
  metric:    string;
  role:      string;
  challenge: string;
  slug:      string;
  color:     string;
  categories: WorkCategory[];
  media:     ProjectMedia;
  /** Headline result; replaces the free-text metric wherever it is shown. */
  headline?: MetricData;
  /** Key screen, cropped so the UI fills the card (≥60% of the frame). */
  preview?:  { src: string; alt: string };
  nda?:      boolean;
  hidden?:   boolean;
  /** Fade the card colour over the bottom edge — only for footage with a burned-in watermark. */
  coverWatermark?: boolean;
}

export const projects: Project[] = [
  {
    id: "genea-io-rules",
    title: "Preventing silent misconfiguration in physical access control",
    subtitle: "Genea · I/O Rules", year: "2026",
    metric: "−62% config errors", role: "Senior Product Designer II",
    challenge: "Operators read the Revert section as a summary of what they had just set, so doors were left silently misconfigured.",
    slug: "/work/genea-io-rules", color: "#f2f1f1",
    headline: {
      value: "−62%", label: "configuration errors",
      sample: "12 users",
      method: "Moderated usability test, plus a 30-day support-ticket review",
      href: "/work/genea-io-rules#research",
    },
    preview: { src: "/case-studies/genea-io/card.jpg", alt: "Add automation drawer: details on the left, three numbered steps on the right" },
    categories: ["Enterprise SaaS", "AI & Automation"],
    media: { type: "video", src: "/videos/automations-promo-4x3-v4.mp4" },
    nda: true,
  },
  {
    id: "house-of-agents",
    title: "Making AI sales agents operable by non-technical managers",
    subtitle: "House of Agents · AI SaaS", year: "2025",
    metric: "78% template adoption", role: "Senior Product Designer",
    challenge: "Deploying an AI calling agent needed engineering support and took two to three days.",
    slug: "/work/house-of-agents", color: "#0d0d12",
    headline: {
      value: "78%", label: "of first-month users started from a template", short: "AI agent template adoption",
      baseline: "Blank-slate builder, no templates",
      method: "Users who picked a template over a blank agent in the first month",
      href: "/work/house-of-agents#research",
    },
    preview: { src: "/case-studies/house-of-agents/card.jpg", alt: "Build your agent, step 1: agent templates grouped by use case" },
    categories: ["AI & Automation"],
    media: { type: "video", src: "/videos/ai-workforce-platform.mp4" },
    coverWatermark: true,
  },
  {
    id: "custom-dashboard",
    title: "Turning a 3-click widget flow into a single drag",
    subtitle: "Genea · Dashboard", year: "2024",
    metric: "34% → 3% accidental widget moves", role: "Senior Product Designer II",
    challenge: "Adding a widget took three clicks through filtered menus before anything reached the dashboard.",
    slug: "/work/custom-dashboard", color: "#0e1b2e",
    headline: {
      value: "34% → 3%", label: "accidental widget moves", short: "accidental widget moves",
      baseline: "34% with free drag (v2)", result: "3% with Customize mode (v3)",
      method: "Usability testing, v2 against v3",
      href: "/work/custom-dashboard#iterations",
    },
    preview: { src: "/case-studies/custom-dashboard/card.jpg", alt: "Security manager dashboard with visitor, guest list and panel health widgets" },
    categories: ["Enterprise SaaS"],
    media: { type: "component", src: "" },
    nda: true,
  },
  {
    id: "irdai",
    title: "Rebuilding a government insurance portal to WCAG 2.1 AA",
    subtitle: "Ripple Design · Gov", year: "2021",
    metric: "40% faster complaint filing", role: "Lead Designer",
    challenge: "Filing a complaint meant a PDF form to print and post, with no path a citizen could follow unaided.",
    slug: "/work/irdai", color: "#e8ecf5",
    headline: {
      value: "40%", label: "faster complaint filing",
      baseline: "PDF form to print and post", result: "3-step online form",
      method: "Usability testing, old form against the new wizard",
      href: "/work/irdai#iterations",
    },
    preview: { src: "/case-studies/irdai/card.jpg", alt: "IRDAI header with the accessibility options menu open" },
    nda: true,
    categories: ["UX & Product Strategy"],
    media: { type: "component", src: "" },
  },
  {
    id: "rental-marketplace",
    title: "Cutting a 6-screen venue booking flow down to 3",
    subtitle: "Workorbits · Side Project", year: "2020",
    metric: "54% → 81% booking completion", role: "Sole Product Designer",
    challenge: "Six screens stood between searching for a venue and a confirmed booking.",
    slug: "/work/rental-marketplace", color: "#0d1b4b",
    categories: ["UX & Product Strategy"],
    media: { type: "component", src: "" },
  },
  {
    id: "schlage-ip-integration",
    title: "Schlage ENGAGE IP integration",
    subtitle: "Genea · Hardware", year: "2026",
    metric: "", role: "Senior Product Designer II", challenge: "",
    slug: "/work/schlage-ip-integration", color: "#C8102E",
    categories: ["Enterprise SaaS"],
    media: { type: "component", src: "" },
    nda: true,
    hidden: true,
  },
  {
    id: "gamified-raffles",
    title: "Cutting a 14-field listing form down to 6",
    subtitle: "Playfora · Startup", year: "2020",
    metric: "72% → 83% listing completion", role: "Solo Designer",
    challenge: "Listing an item took 14 required fields, and 72% of sellers who started never finished.",
    slug: "/work/gamified-raffles", color: "#2D3BFF",
    categories: ["UX & Product Strategy"],
    media: { type: "component", src: "" },
    nda: true,
  },
];

export const visibleProjects = projects.filter((p) => !p.hidden);

/** Work that is real but not written up yet. A quiet list after the
    finished studies, never a card with nothing behind it. */
export const COMING_NEXT: { t: string; c: string; d: string }[] = [
  { t: "Alarm Management 2.0",            c: "Security operations",     d: "Simplifying complex security operations and alarm workflows." },
  { t: "Genea Bolt Design System V3",     c: "Design systems",          d: "Moving Genea from Ant Design v3 to v6: light and dark tokens, components and a new icon system." },
  { t: "PRISM AI design workflow",        c: "AI and product design",   d: "The design team's workflow from PRD to handoff: 5 phases, 7 commands and 8 skills, shipped as a plugin." },
  { t: "Connected building integrations", c: "Enterprise integrations", d: "Hardware and AI integrations, including the Genea MCP Server." },
];
