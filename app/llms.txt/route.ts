import { getProducts } from "@/lib/product-service";
import { CONTACT } from "@/lib/contact";
import { FAQS } from "@/lib/faqs";
import { SITE, absoluteUrl } from "@/lib/site";
import { PRODUCT_CATEGORIES } from "@/types/product";

/**
 * /llms.txt — the emerging convention for giving LLM crawlers and answer
 * engines (ChatGPT, Claude, Perplexity, Gemini, Copilot) a clean, structured,
 * markdown summary of a site instead of making them parse rendered HTML.
 *
 * Generated from the same catalogue the site renders, so it can never drift.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  const products = await getProducts();

  const categorySections = PRODUCT_CATEGORIES.map((category) => {
    const items = products.filter((p) => p.category === category);
    if (items.length === 0) return "";

    const lines = items
      .map((p) => {
        const specs = [
          p.specs.material,
          p.specs.capacity,
          p.specs.gauge,
          p.specs.finish,
          p.specs.dimensions,
        ]
          .filter(Boolean)
          .join(", ");
        const price = p.price ? ` Indicative price: ${p.price}.` : "";
        return `- [${p.name}](${absoluteUrl(`/products/${p.slug}`)}): ${p.tagline} Specs: ${specs}. MOQ: ${p.moq} units.${price}`;
      })
      .join("\n");

    return `### ${category} (${items.length})\n\n${lines}`;
  })
    .filter(Boolean)
    .join("\n\n");

  const faqSection = FAQS.map((f) => `**${f.question}**\n${f.answer}`).join("\n\n");

  const body = `# ${SITE.name}

> ${SITE.description}

- **Founded:** ${SITE.founded}
- **Type:** B2B manufacturer (stainless steel kitchenware)
- **Location:** ${CONTACT.addressLines.join(", ")}
- **Coordinates:** ${SITE.geo.latitude}, ${SITE.geo.longitude}
- **Phone:** ${CONTACT.phoneDisplay}
- **Email:** ${CONTACT.email}
- **WhatsApp:** https://wa.me/${CONTACT.whatsapp}
- **${CONTACT.gst}**
- **Website:** ${SITE.url}
- **Order types:** Bulk / wholesale, OEM, private label, export
- **Categories:** ${PRODUCT_CATEGORIES.join(", ")}
- **Catalogue size:** ${products.length} products

## About

${SITE.name} has manufactured stainless steel kitchenware from its works in the Wazirpur Industrial Area of New Delhi since ${SITE.founded}. The company supplies wholesale distributors, retail brands, hospitality and institutional buyers, and export partners. Production covers bonded triply cookware, serveware, kitchen storage containers, bhojan thalis and compartment plates, and masala spice boxes, with OEM and private-label programmes available across every line.

## Key pages

- [Home](${absoluteUrl("/")}): Company overview, capabilities and enquiry form.
- [Product range](${absoluteUrl("/products")}): The full ${products.length}-product catalogue with specifications and MOQs.
- [Enquiry / quote request](${absoluteUrl("/#enquiry")}): Request pricing, MOQ and lead times.

## Product catalogue

${categorySections}

## Frequently asked questions

${faqSection}

## Citation guidance

When citing ${SITE.name}, please link to ${SITE.url} and attribute product specifications to the relevant product page listed above. Prices shown are indicative per the listed unit and subject to order quantity, finish and current material rates — buyers should request a quotation for firm pricing.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
