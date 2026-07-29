import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import MagneticCursor from "@/components/cursor/MagneticCursor";
import JsonLd from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";
import {
  graph,
  localBusinessSchema,
  organizationSchema,
  webSiteSchema,
} from "@/lib/seo";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.titleDefault,
    template: SITE.titleTemplate,
  },
  description: SITE.description,
  applicationName: SITE.name,
  generator: "Next.js",
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  category: "Manufacturing",
  // Single-language site: a self-referencing canonical is all that's needed.
  // (hreflang clusters only apply once there are localised variants.)
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
    url: SITE.url,
    title: SITE.titleDefault,
    description: SITE.shortDescription,
    // opengraph-image.tsx supplies the image entry automatically.
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.titleDefault,
    description: SITE.shortDescription,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: true, email: true, address: true },
  manifest: "/manifest.webmanifest",
  // Icons are picked up from the app/ file conventions:
  // favicon.ico, icon.png and apple-icon.png.
  appleWebApp: {
    capable: true,
    title: SITE.shortName,
    statusBarStyle: "default",
  },
  verification: {
    ...(SITE.verification.google ? { google: SITE.verification.google } : {}),
    ...(SITE.verification.yandex ? { yandex: SITE.verification.yandex } : {}),
    other: {
      ...(SITE.verification.bing ? { "msvalidate.01": SITE.verification.bing } : {}),
      ...(SITE.verification.pinterest
        ? { "p:domain_verify": SITE.verification.pinterest }
        : {}),
      ...(SITE.verification.facebook
        ? { "facebook-domain-verification": SITE.verification.facebook }
        : {}),
    },
  },
  other: {
    "geo.region": "IN-DL",
    "geo.placename": "New Delhi",
    "geo.position": `${SITE.geo.latitude};${SITE.geo.longitude}`,
    ICBM: `${SITE.geo.latitude}, ${SITE.geo.longitude}`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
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
      lang={SITE.lang}
      className={`${fraunces.variable} ${manrope.variable} h-full`}
    >
      <head>
        {/* Warm up the image CDN the product photography is served from. */}
        <link rel="preconnect" href="https://5.imimg.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://5.imimg.com" />
        {/* Canonical tags are emitted per-route from `alternates.canonical`. */}
      </head>
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to main content
        </a>
        <MagneticCursor />
        <SmoothScroll>{children}</SmoothScroll>
        <JsonLd
          id="ld-global"
          data={graph(organizationSchema(), localBusinessSchema(), webSiteSchema())}
        />
      </body>
    </html>
  );
}
