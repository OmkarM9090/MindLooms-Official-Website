import type { MetadataRoute } from "next";
import { site } from "@/config/site";

const routes: Array<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "/products", priority: 0.8 },
  { path: "/products/society-management", priority: 0.9 },
  { path: "/experiences", priority: 0.9 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy-policy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({
    url: `${site.url}${r.path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: r.priority,
  }));
}
