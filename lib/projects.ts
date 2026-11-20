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
    metric: "−62% config errors", role: "Senior Product Designer",
    challenge: "Operators read the Revert section as a summary of what they had just set, so doors were left silently misconfigured.",
    slug: "/work/genea-io-rules", color: "#f2f1f1",
    categories: ["Enterprise SaaS", "AI & Automation"],
    media: { type: "video", src: "/videos/automations-promo-4x3-v4.mp4" },
  },
  {
    id: "house-of-agents",
    title: "Making AI sales agents operable by non-technical managers",
    subtitle: "House of Agents · AI SaaS", year: "2025",
    metric: "78% template adoption", role: "Senior Product Designer",
    challenge: "Deploying an AI calling agent needed engineering support and took two to three days.",
    slug: "/work/house-of-agents", color: "#0d0d12",
    categories: ["AI & Automation"],
    media: { type: "video", src: "/videos/ai-workforce-platform.mp4" },
    coverWatermark: true,
  },
  {
    id: "custom-dashboard",
    title: "Turning a 3-click widget flow into a single drag",
    subtitle: "Genea · Dashboard", year: "2024",
    metric: "+25% operational efficiency", role: "Senior Product Designer",
    challenge: "Adding a widget took three clicks through filtered menus before anything reached the dashboard.",
    slug: "/work/custom-dashboard", color: "#0e1b2e",
    categories: ["Enterprise SaaS"],
    media: { type: "component", src: "" },
  },
  {
    id: "irdai",
    title: "Rebuilding a government insurance portal to WCAG 2.1 AA",
    subtitle: "Ripple Design · Gov", year: "2021",
    metric: "40% faster complaint filing", role: "Lead Designer",
    challenge: "Filing a complaint meant a PDF form to print and post, with no path a citizen could follow unaided.",
    slug: "/work/irdai", color: "#e8ecf5",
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
    title: "Schlage ENGAGE IP Integration",
    subtitle: "Genea · Hardware", year: "2026",
    metric: "", role: "Senior Product Designer", challenge: "",
    slug: "/work/schlage-ip-integration", color: "#C8102E",
    categories: ["Enterprise SaaS"],
    media: { type: "component", src: "" },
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
