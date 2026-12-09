import type { MetadataRoute } from "next";
import { TEHRAN_DISTRICTS } from "@/modules/salons-22/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://royalsalon.vercel.app";

  const now = new Date();

  const districtEntries: MetadataRoute.Sitemap = TEHRAN_DISTRICTS.map((d) => ({
    url: `${baseUrl}/?district=${d.id}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    ...districtEntries,
    ...AUTO_TREND_SEED_PAGES.map((t) => ({ url: `https://royalsalon-gray.vercel.app/trends/${encodeURIComponent(t.slug)}`, lastModified: new Date() })),
  ];
}
