import { CONTACT } from "@/lib/contact";

/**
 * Single source of truth for everything SEO-related.
 *
 * The canonical origin can be overridden per-environment with
 * `NEXT_PUBLIC_SITE_URL` (no trailing slash). Vercel preview deployments fall
 * back to `VERCEL_URL` so canonicals never point at localhost.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel.replace(/\/+$/, "")}`;

  return "https://shreegautamsteel.net";
}

export const SITE_URL = resolveSiteUrl();

/** Build an absolute URL from a site-relative path. */
export const absoluteUrl = (path = "/"): string =>
  new URL(path.startsWith("/") ? path : `/${path}`, `${SITE_URL}/`).toString();

export const SITE = {
  url: SITE_URL,
  name: "Shree Gautam Enterprises",
  shortName: "Shree Gautam",
  legalName: "Shree Gautam Enterprises",
  locale: "en_IN",
  lang: "en-IN",
  founded: CONTACT.established,

  titleDefault:
    "Shree Gautam Enterprises | Stainless Steel Manufacturer in Delhi Since 1981",
  titleTemplate: "%s | Shree Gautam Enterprises",

  description:
    "Shree Gautam Enterprises is a B2B stainless steel manufacturer in Wazirpur, New Delhi, established 1981. We supply triply cookware, serveware, kitchen storage containers, bhojan thalis and masala spice boxes for wholesale, OEM, private-label and export orders.",

  shortDescription:
    "B2B stainless steel manufacturer in New Delhi since 1981 -triply cookware, serveware, storage, thalis and spice boxes for wholesale, OEM and export.",

  keywords: [
    "stainless steel manufacturer in Delhi",
    "stainless steel cookware manufacturer India",
    "triply cookware manufacturer",
    "B2B stainless steel supplier",
    "masala dabba manufacturer",
    "spice box manufacturer India",
    "bhojan thali wholesale supplier",
    "stainless steel storage container manufacturer",
    "OEM stainless steel kitchenware",
    "private label cookware India",
    "stainless steel serveware exporter",
    "Wazirpur steel manufacturer",
    "steel utensils wholesale Delhi",
    "stainless steel kitchenware exporter India",
  ],

  /** Latitude / longitude of the Wazirpur works (from CONTACT.mapsUrl). */
  geo: { latitude: 28.69907, longitude: 77.17096 },

  /**
   * Public profiles used for `sameAs` in structured data. Add or remove freely -
   * every entry here is emitted to Organization / LocalBusiness JSON-LD.
   */
  sameAs: [
    "https://www.indiamart.com/shreegautamenterprises-delhi/",
    "https://shreegautamsteel.com",
  ],

  /**
   * Search-console / webmaster verification tokens. Leave blank to omit the tag.
   * Set them in the environment rather than committing them.
   */
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "",
    bing: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "",
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION ?? "",
    pinterest: process.env.NEXT_PUBLIC_PINTEREST_VERIFICATION ?? "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_DOMAIN_VERIFICATION ?? "",
  },
} as const;

/**
 * Downloadable product catalogue (static PDF in /public/catalogue).
 * Regenerate the PDF whenever the product range in lib/products.ts changes.
 */
export const CATALOGUE = {
  href: "/catalogue/shree-gautam-enterprises-catalogue.pdf",
  downloadName: "Shree-Gautam-Enterprises-Catalogue-2026-27.pdf",
  label: "Download Catalogue (PDF)",
} as const;

/** Brand palette mirrored from globals.css, for use in next/og images. */
export const BRAND = {
  paper: "#fafaf8",
  paper2: "#f2f2ef",
  ink: "#0a0a0a",
  steel300: "#b3b9bf",
  steel400: "#8b939b",
  steel500: "#6b747c",
  steel700: "#3f464c",
} as const;
