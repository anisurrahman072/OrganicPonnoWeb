import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-config";

/**
 * Add URLs here as real routes ship. Only listed routes should exist to avoid
 * soft-404s in Search Console.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl().toString().replace(/\/$/, "");

  return [
    {
      url: `${base}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          "en-BD": `${base}/`,
          "x-default": `${base}/`,
        },
      },
    },
  ];
}
