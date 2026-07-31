import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import MagneticCursor from "@/components/cursor/MagneticCursor";
import JsonLd from "@/components/seo/JsonLd";
import { CONTACT } from "@/lib/contact";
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
        <a
          href={`https://wa.me/${CONTACT.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="fixed bottom-4 right-4 z-9998 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-7 w-7 sm:h-8 sm:w-8"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M16 3.5a12.5 12.5 0 0 0-10.7 19L4 28l5.7-1.3A12.5 12.5 0 1 0 16 3.5Z"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M12.2 9.8c.3-.7.6-.7.9-.7h.8c.3 0 .6.2.7.5l1.1 2.5c.1.3.1.6-.1.8l-.8 1c-.2.2-.2.5 0 .7.7 1.2 1.7 2.2 2.9 2.9.2.1.5.1.7 0l1-.8c.2-.2.5-.2.8-.1l2.5 1.1c.3.1.5.4.5.7v.8c0 .3 0 .6-.7.9-.7.3-1.6.5-2.5.2-1.6-.5-3.5-1.7-5.4-3.6-1.9-1.9-3.1-3.8-3.6-5.4-.3-.9-.1-1.8.2-2.5Z"
              fill="currentColor"
            />
          </svg>
        </a>
        <JsonLd
          id="ld-global"
          data={graph(organizationSchema(), localBusinessSchema(), webSiteSchema())}
        />
      </body>
    </html>
  );
}
