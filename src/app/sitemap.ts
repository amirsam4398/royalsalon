import type { MetadataRoute } from "next";
import { AUTO_TREND_SEED_PAGES } from "@/modules/seo-engine/auto-content-generator";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://royalsalon-gray.vercel.app";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
  ];

  const trendRoutes: MetadataRoute.Sitemap = AUTO_TREND_SEED_PAGES.map((t) => ({
    url: `${baseUrl}/trends/${encodeURIComponent(t.slug)}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.8,
  }));

  return [...staticRoutes, ...trendRoutes];
}
