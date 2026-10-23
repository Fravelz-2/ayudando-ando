import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/site";
import { getSiteConfig } from "@/lib/site-config/get-site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const { transparency } = await getSiteConfig();
  const lastModified = transparency.lastUpdate
    ? new Date(transparency.lastUpdate)
    : undefined;

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/transparencia`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
