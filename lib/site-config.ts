import type { Metadata } from "next";

/** Canonical production URL (override in preview/staging via NEXT_PUBLIC_SITE_URL). */
export function getSiteUrl(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://organicponno.com";
  return new URL(raw.endsWith("/") ? raw.slice(0, -1) : raw);
}

export const siteConfig = {
  name: "Organic Ponno",
  shortName: "Organic Ponno",
  /** Primary title shown on home and in sharing when no page-specific title exists. */
  titleDefault: "Organic Ponno | Direct from Producers",
  titleTemplate: "%s | Organic Ponno",
  description:
    "Bangladesh marketplace for verified organic food and trusted sellers. Shop organic-positioned groceries direct from producers for a healthy life.",
  /** Longer copy for JSON-LD and rich contexts */
  longDescription:
    "Organic Ponno is a Bangladesh marketplace connecting shoppers with verified sellers offering organic-positioned food, fresh produce, grains, and pantry goods.",
  keywords: [
    "Organic Ponno",
    "organic food Bangladesh",
    "organic marketplace Bangladesh",
    "verified organic",
    "healthy food online Bangladesh",
    "organic groceries",
    "direct from producers",
    "Dhaka organic delivery",
    "Bangladesh e-commerce",
  ],
  locale: "en_BD",
  alternateLocales: ["bn_BD"] as const,
  country: "Bangladesh",
  /** Official Facebook (canonical www URL for sameAs / og). */
  facebookUrl: "https://www.facebook.com/OrganicPonno.org",
  twitterHandle: undefined as string | undefined,
  logoPath: "/brand/organic-ponno-logo.png",
  /** Approximate logo dimensions for OG (update if asset changes). */
  logoWidth: 512,
  logoHeight: 512,
} as const;

export function buildSiteMetadataVerification(): Metadata["verification"] {
  const google = process.env.GOOGLE_SITE_VERIFICATION;
  const yandex = process.env.YANDEX_SITE_VERIFICATION;
  const yahoo = process.env.YAHOO_SITE_VERIFICATION;
  const bing = process.env.BING_SITE_VERIFICATION;
  const facebookDomain = process.env.FACEBOOK_DOMAIN_VERIFICATION;

  const other: Record<string, string> = {};
  if (bing) other["msvalidate.01"] = bing;
  if (facebookDomain) other["facebook-domain-verification"] = facebookDomain;

  if (!google && !yandex && !yahoo && !bing && !facebookDomain) {
    return undefined;
  }

  return {
    ...(google ? { google } : {}),
    ...(yandex ? { yandex } : {}),
    ...(yahoo ? { yahoo } : {}),
    ...(Object.keys(other).length ? { other } : {}),
  };
}
