import type { Metadata, Viewport } from "next";
import { Baloo_Da_2, Noto_Sans_Bengali, Source_Sans_3 } from "next/font/google";
import { SiteJsonLd } from "@/components/seo/site-json-ld";
import {
  buildSiteMetadataVerification,
  getSiteUrl,
  siteConfig,
} from "@/lib/site-config";
import "./globals.css";

const banglaDisplay = Baloo_Da_2({
  variable: "--font-bangla-display",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const banglaSans = Noto_Sans_Bengali({
  variable: "--font-bangla-sans",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sansBody = Source_Sans_3({
  variable: "--font-sans-body",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const siteOrigin = siteUrl.toString().replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteConfig.titleDefault,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteOrigin }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [...siteConfig.keywords],
  referrer: "origin-when-cross-origin",
  category: "shopping",
  classification: "business",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: buildSiteMetadataVerification(),
  icons: {
    icon: [{ url: siteConfig.logoPath, type: "image/png" }],
    apple: [{ url: siteConfig.logoPath, type: "image/png" }],
    shortcut: [{ url: siteConfig.logoPath, type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.titleDefault,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.logoPath,
        width: siteConfig.logoWidth,
        height: siteConfig.logoHeight,
        alt: `${siteConfig.name} logo`,
        type: "image/png",
      },
    ],
    countryName: siteConfig.country,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.titleDefault,
    description: siteConfig.description,
    images: [siteConfig.logoPath],
  },
  appleWebApp: {
    capable: true,
    title: siteConfig.name,
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#00332a" },
    { media: "(prefers-color-scheme: dark)", color: "#001f19" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      className={`${banglaDisplay.variable} ${banglaSans.variable} ${sansBody.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col font-sans"
        suppressHydrationWarning
      >
        <SiteJsonLd />
        {children}
      </body>
    </html>
  );
}
