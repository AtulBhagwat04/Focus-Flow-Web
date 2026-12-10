import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes: { path: string; priority: number; frequency: "weekly" | "monthly" | "yearly" }[] = [
    { path: "", priority: 1, frequency: "weekly" },
    { path: "/privacy", priority: 0.5, frequency: "yearly" },
    { path: "/terms", priority: 0.5, frequency: "yearly" },
    { path: "/accessibility", priority: 0.6, frequency: "yearly" },
    { path: "/delete-account", priority: 0.7, frequency: "yearly" },
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified,
    changeFrequency: route.frequency,
    priority: route.priority,
  }));
}
