import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/product-service";
import { absoluteUrl, SITE_URL } from "@/lib/site";

/**
 * XML sitemap covering every indexable route, including one entry per product
 * with an image sitemap extension so product photography can rank in Google
 * Images. Products are read through the normal data layer, so the sitemap
 * automatically tracks the backend catalogue (falling back to the bundled one).
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      // No trailing slash — must match the canonical Next emits for `/`.
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: [absoluteUrl("/logo.png")],
    },
    {
      url: absoluteUrl("/products"),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  let productRoutes: MetadataRoute.Sitemap = [];

  try {
    const products = await getProducts();
    productRoutes = products.map((product) => ({
      url: absoluteUrl(`/products/${product.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: product.featured ? 0.8 : 0.7,
      ...(product.image ? { images: [product.image] } : {}),
    }));
  } catch {
    // A failed catalogue read must never break sitemap generation — search
    // engines get the static routes and pick up products on the next crawl.
    productRoutes = [];
  }

  return [...staticRoutes, ...productRoutes];
}
