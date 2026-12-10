/* Site-wide facts. Everything here is taken from the résumé PDF or the
   existing pages — edit here and every page that shows it follows. */
export const SITE_URL = "https://kkeyxxvii-personalwebsite.vercel.app";
export const EMAIL    = "kkeyxxvii@gmail.com";
export const LINKEDIN = "https://www.linkedin.com/in/kkeyxxvii";
export const RESUME_PDF = "/Kartikey_Panchal_Resume.pdf";
export const LOCATION = "Ahmedabad, India · GMT+5:30";

export interface Role {
  years: string; company: string; title: string; place: string;
  url?: string; points: string[];
}

export const EXPERIENCE: Role[] = [
  {
    years: "2022 — Now", company: "Genea", title: "Senior Product Designer",
    place: "Ahmedabad, India", url: "https://genea.com",
    points: [
      "Lead Genea's design system across all products, cutting design-to-development time by 40%. Now leading Genea Bolt V3: moving the foundation from Ant Design v3 to v6, with light and dark tokens, a new icon system and an accessibility audit of every token pair.",
      "Created PRISM, the design team's AI workflow from PRD to handoff (5 phases, 7 commands, 20+ skills), shipped as a plugin and adopted as the team's standard process. Used it to build 2,000+ icons in two days.",
      "Designed the Genea MCP Server setup, login and permissions flow, which IPVM called \u201cthe lowest-friction physical-security agent integration IPVM has tested.\u201d",
      "Delivered 40+ features in 2026 across automations, alarm management, emergency plans, hardware integrations and credentials.",
      "Redesigned Genea's mobile app interface, including Apple Wallet and Google Wallet integration, contributing to a 32% increase in mobile credential adoption within 6 months.",
      "Designed and launched a custom analytics dashboard for enterprise facility managers, resulting in a 25% improvement in operational efficiency and a 20% reduction in support queries related to access reporting.",
      "Built User Groups and granular role-based access control with cross-functional teams, which led to a 50% reduction in misconfigured user permissions.",
      "Mentor the design team on design tokens and AI workflows; interviewed candidates and onboarded 3 new designers.",
    ],
  },
  {
    years: "2020 — 2022", company: "Ripple Design", title: "Senior UI/UX Designer",
    place: "Ahmedabad, India (Remote)",
    points: [
      "Delivered 20+ end-to-end projects for SaaS, fintech, and healthcare startups.",
      "Redesigned the IRDAI government website, enhancing accessibility by 50% and boosting user retention by 25%.",
      "Led usability research and prototyping, improving task completion rates by 20%.",
      "Developed client-specific design systems, reducing design churn by 40%.",
    ],
  },
  {
    years: "2018 — 2020", company: "TriCore InfoTech", title: "UI/UX Designer",
    place: "Ahmedabad, India",
    points: [
      "Designed responsive web and mobile interfaces.",
      "Worked with developers to hold 98% design fidelity.",
      "Introduced reusable component libraries, reducing development time by 30%.",
    ],
  },
  {
    years: "2017 — 2018", company: "DesignNBuy", title: "Graphic Designer",
    place: "Ahmedabad, India",
    points: ["Created promotional assets and web graphics and kept client brands consistent across them."],
  },
  {
    years: "2016 — 2017", company: "Mangalam Information Technologies", title: "Associate",
    place: "Ahmedabad, India", points: [],
  },
];

export const EDUCATION = {
  years: "2012 — 2015", school: "Gujarat Technological University",
  course: "Computer Engineering", place: "Gandhinagar, Gujarat",
};

/* Written by Kartikey as his working principles. */
export const PRINCIPLES = [
  "Understand the system before designing the interface.",
  "Simplify complexity without removing functionality.",
  "Build consistency through scalable design systems.",
  "Design for real-world workflows and edge cases.",
  "Make every interaction purposeful.",
];

/* Only tools that already appear in the case studies or side projects. */
export const TOOLS = ["Figma", "Figma Make", "Claude Code", "Ant Design", "React", "Tailwind CSS"];
