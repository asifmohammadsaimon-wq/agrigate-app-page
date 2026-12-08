import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

const routes = [
  { path: "", priority: 1 },
  { path: "/solutions", priority: 0.8 },
  { path: "/impact", priority: 0.8 },
  { path: "/contact-us", priority: 0.7 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
