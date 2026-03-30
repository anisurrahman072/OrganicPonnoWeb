import { getSiteUrl, siteConfig } from "@/lib/site-config";

function jsonLdStringify(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function SiteJsonLd() {
  const base = getSiteUrl().toString().replace(/\/$/, "");
  const logoUrl = new URL(siteConfig.logoPath, `${base}/`).toString();

  const graph = [
    {
      "@type": "Organization",
      "@id": `${base}/#organization`,
      name: siteConfig.name,
      url: base,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
        width: siteConfig.logoWidth,
        height: siteConfig.logoHeight,
      },
      description: siteConfig.longDescription,
      sameAs: [siteConfig.facebookUrl],
      areaServed: {
        "@type": "Country",
        name: siteConfig.country,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${base}/#website`,
      url: base,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: ["bn-BD", "en-BD"],
      publisher: { "@id": `${base}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${base}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ];

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLdStringify(payload) }}
    />
  );
}
