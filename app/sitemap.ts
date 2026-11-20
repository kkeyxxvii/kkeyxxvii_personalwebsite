import type { MetadataRoute } from "next";
import { visibleProjects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

/* Built from the content model, so a new case study is listed the moment it is added. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about", "/playground", "/resume", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...visibleProjects.map((p) => ({ url: `${SITE_URL}${p.slug}`, changeFrequency: "yearly" as const, priority: 0.8 })),
  ];
}
