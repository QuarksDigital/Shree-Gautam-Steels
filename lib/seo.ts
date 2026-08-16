import { CONTACT } from "@/lib/contact";
import { SITE, absoluteUrl } from "@/lib/site";
import type { Product } from "@/types/product";
import { PRODUCT_CATEGORIES } from "@/types/product";

/**
 * Schema.org JSON-LD builders.
 *
 * Everything is emitted as a single `@graph` per page so nodes can cross-
 * reference each other by `@id` -this is what Google, Bing, Yandex and the
 * LLM crawlers (GPTBot, ClaudeBot, PerplexityBot) parse most reliably.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */
type JsonLd = Record<string, any>;

export const ORG_ID = absoluteUrl("/#organization");
export const WEBSITE_ID = absoluteUrl("/#website");
export const PLACE_ID = absoluteUrl("/#place");

const postalAddress: JsonLd = {
  "@type": "PostalAddress",
  streetAddress:
    "Ground Floor, Shed 77, DSIDC Complex, Wazirpur Industrial Area",
  addressLocality: "New Delhi",
  addressRegion: "Delhi",
  postalCode: "110052",
  addressCountry: "IN",
};

const geoCoordinates: JsonLd = {
  "@type": "GeoCoordinates",
  latitude: SITE.geo.latitude,
  longitude: SITE.geo.longitude,
};

const contactPoints: JsonLd[] = [
  {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: CONTACT.phoneDial,
    email: CONTACT.email,
    areaServed: ["IN", "AE", "US", "GB", "AU", "CA"],
    availableLanguage: ["en", "hi"],
  },
];

/** Organization node -the identity every other node points back to. */
export function organizationSchema(): JsonLd {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    alternateName: ["Shree Gautam Steel", "Shree Gautam"],
    url: SITE.url,
    logo: {
      "@type": "ImageObject",
      "@id": absoluteUrl("/#logo"),
      url: absoluteUrl("/logo.png"),
      contentUrl: absoluteUrl("/logo.png"),
      caption: SITE.name,
    },
    image: { "@id": absoluteUrl("/#logo") },
    description: SITE.description,
    foundingDate: SITE.founded,
    email: CONTACT.email,
    telephone: CONTACT.phoneDial,
    address: postalAddress,
    location: { "@id": PLACE_ID },
    contactPoint: contactPoints,
    sameAs: [...SITE.sameAs],
    naics: "332215",
    knowsAbout: [
      "Stainless steel manufacturing",
      "Triply cookware",
      "Kitchen storage containers",
      "Bhojan thali",
      "Masala spice boxes",
      "OEM and private-label kitchenware",
    ],
    slogan: "Steel, engineered since 1981.",
  };
}

/** LocalBusiness / manufacturing plant node for local + maps search. */
export function localBusinessSchema(): JsonLd {
  return {
    "@type": ["LocalBusiness", "Manufacturer"],
    "@id": PLACE_ID,
    name: SITE.name,
    url: SITE.url,
    image: absoluteUrl("/logo.png"),
    description: SITE.shortDescription,
    parentOrganization: { "@id": ORG_ID },
    address: postalAddress,
    geo: geoCoordinates,
    hasMap: CONTACT.mapsUrl,
    telephone: CONTACT.phoneDial,
    email: CONTACT.email,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide (export)" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:00",
        closes: "19:00",
      },
    ],
  };
}

/** WebSite node, including the SearchAction sitelinks searchbox hint. */
export function webSiteSchema(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE.url,
    name: SITE.name,
    description: SITE.description,
    publisher: { "@id": ORG_ID },
    inLanguage: SITE.lang,
  };
}

export function webPageSchema(opts: {
  path: string;
  name: string;
  description: string;
  breadcrumbId?: string;
}): JsonLd {
  return {
    "@type": "WebPage",
    "@id": `${absoluteUrl(opts.path)}#webpage`,
    url: absoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: SITE.lang,
    ...(opts.breadcrumbId ? { breadcrumb: { "@id": opts.breadcrumbId } } : {}),
  };
}

export function breadcrumbSchema(
  path: string,
  crumbs: { name: string; path: string }[],
): JsonLd {
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** Parse "₹ 450 / Piece" into a numeric price + unit for Offer markup. */
export function parsePrice(
  price?: string,
): { value: string; unit: string } | null {
  if (!price) return null;
  const match = price.match(/([\d,]+(?:\.\d+)?)/);
  if (!match) return null;
  const unitMatch = price.split("/")[1]?.trim().toLowerCase();
  const unitCodes: Record<string, string> = {
    piece: "C62",
    kg: "KGM",
    set: "SET",
  };
  return {
    value: match[1].replace(/,/g, ""),
    unit: unitCodes[unitMatch ?? ""] ?? "C62",
  };
}

export function productSchema(product: Product): JsonLd {
  const path = `/products/${product.slug}`;
  const price = parsePrice(product.price);

  const additionalProperty = Object.entries(product.specs)
    .filter(([, v]) => Boolean(v))
    .map(([name, value]) => ({
      "@type": "PropertyValue",
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
    }));

  return {
    "@type": "Product",
    "@id": `${absoluteUrl(path)}#product`,
    name: product.name,
    sku: product.id,
    description: product.description,
    image: [product.image.startsWith("http") ? product.image : absoluteUrl(product.image)],
    url: absoluteUrl(path),
    category: product.category,
    material: product.specs.material,
    countryOfOrigin: { "@type": "Country", name: "India" },
    brand: { "@type": "Brand", name: SITE.name },
    manufacturer: { "@id": ORG_ID },
    additionalProperty: [
      ...additionalProperty,
      {
        "@type": "PropertyValue",
        name: "Minimum Order Quantity",
        value: `${product.moq} units`,
      },
    ],
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            url: absoluteUrl(path),
            priceCurrency: "INR",
            price: price.value,
            eligibleQuantity: {
              "@type": "QuantitativeValue",
              minValue: product.moq,
              unitCode: price.unit,
            },
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@id": ORG_ID },
            businessFunction: "https://schema.org/Sell",
            priceValidUntil: `${new Date().getFullYear() + 1}-12-31`,
          },
        }
      : {}),
  };
}

export function productListSchema(
  products: Product[],
  path = "/products",
): JsonLd {
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl(path)}#itemlist`,
    name: "Stainless Steel Product Range -Shree Gautam Enterprises",
    numberOfItems: products.length,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: absoluteUrl(`/products/${p.slug}`),
      name: p.name,
    })),
  };
}

/** Offer catalogue used on the homepage so crawlers see the range up-front. */
export function offerCatalogSchema(products: Product[]): JsonLd {
  return {
    "@type": "OfferCatalog",
    "@id": absoluteUrl("/#catalog"),
    name: "Stainless Steel Manufacturing Range",
    provider: { "@id": ORG_ID },
    itemListElement: PRODUCT_CATEGORIES.map((category, i) => ({
      "@type": "OfferCatalog",
      position: i + 1,
      name: category,
      url: absoluteUrl("/products"),
      itemListElement: products
        .filter((p) => p.category === category)
        .map((p) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Thing",
            name: p.name,
            url: absoluteUrl(`/products/${p.slug}`),
          },
        })),
    })),
  };
}

export function faqSchema(
  faqs: { question: string; answer: string }[],
): JsonLd {
  return {
    "@type": "FAQPage",
    "@id": absoluteUrl("/#faq"),
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

/** Wrap a set of nodes into a single JSON-LD graph document. */
export function graph(...nodes: JsonLd[]): JsonLd {
  return { "@context": "https://schema.org", "@graph": nodes };
}
