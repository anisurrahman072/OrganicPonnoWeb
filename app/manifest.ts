import type { MetadataRoute } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  const base = getSiteUrl().toString().replace(/\/$/, "");

  return {
    id: base,
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    lang: "en",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#f6f8f6",
    theme_color: "#00332a",
    categories: ["food", "shopping"],
    icons: [
      {
        src: siteConfig.logoPath,
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
