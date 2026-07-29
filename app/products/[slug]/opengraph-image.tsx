import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";
import { getProductBySlug } from "@/lib/product-service";

export const alt = "Shree Gautam Enterprises product";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return renderOgImage({
      title: "Steel, engineered since 1981.",
      subtitle:
        "B2B stainless steel manufacturing from Wazirpur, New Delhi — cookware, serveware, storage, thalis and spice boxes.",
    });
  }

  const facts = [
    product.specs.material,
    product.specs.capacity ?? product.specs.dimensions ?? product.specs.finish,
    `MOQ ${product.moq}`,
  ].filter((f): f is string => Boolean(f));

  return renderOgImage({
    eyebrow: `${product.category} · Est. 1981`,
    title: product.name,
    subtitle: product.tagline,
    facts,
  });
}
