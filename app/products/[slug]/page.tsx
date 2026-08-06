import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import ProductPhoto from "@/components/ui/ProductPhoto";
import EnquireButton from "@/components/ui/EnquireButton";
import { getProductBySlug, getProducts } from "@/lib/product-service";
import { CONTACT } from "@/lib/contact";
import { SITE } from "@/lib/site";
import Link from "next/link";
import {
  breadcrumbSchema,
  graph,
  productSchema,
  webPageSchema,
} from "@/lib/seo";

type PageProps = { params: Promise<{ slug: string }> };

/**
 * Pre-render every known product at build time. Slugs added to the backend
 * later are still served (`dynamicParams`), they simply render on first request.
 */
export async function generateStaticParams() {
  try {
    const products = await getProducts();
    return products.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export const dynamicParams = true;

const SPEC_LABELS: Record<string, string> = {
  material: "Material",
  gauge: "Gauge",
  capacity: "Capacity",
  finish: "Finish",
  dimensions: "Dimensions",
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  // Unknown slugs fall through to `notFound()`. Override `robots` so this page
  // doesn't inherit the layout's `index, follow` and contradict the noindex
  // Next emits for the not-found boundary.
  if (!product) {
    return {
      title: "Product not found",
      robots: { index: false, follow: true },
    };
  }

  const path = `/products/${product.slug}`;
  const title = `${product.name} -${product.category} Manufacturer & Supplier`;
  const description = `${product.description} Manufactured by Shree Gautam Enterprises, New Delhi. MOQ ${product.moq} units${
    product.price ? `, from ${product.price}` : ""
  }. Available for wholesale, OEM, private-label and export.`;

  return {
    title,
    description,
    alternates: { canonical: path },
    keywords: [
      product.name,
      `${product.name} manufacturer`,
      `${product.name} wholesale`,
      `${product.category.toLowerCase()} manufacturer India`,
      `${product.specs.material} ${product.category.toLowerCase()}`,
      "bulk supply",
      "OEM private label",
    ],
    openGraph: {
      type: "website",
      url: `${SITE.url}${path}`,
      title,
      description,
      siteName: SITE.name,
      locale: SITE.locale,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  const path = `/products/${product.slug}`;
  const all = await getProducts();
  const related = all
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  const specs = Object.entries(product.specs).filter(([, value]) =>
    Boolean(value),
  );

  const breadcrumb = breadcrumbSchema(path, [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: product.name, path },
  ]);

  return (
    <div>
      <Header />

      <main id="main">
        <article className="bg-paper pb-20 pt-36 md:pb-28 md:pt-44">
          <div className="mx-auto max-w-350 px-6 md:px-10">
            <nav aria-label="Breadcrumb" className="mb-10">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-steel-500">
                <li>
                  <Link href="/" className="transition-colors hover:text-ink">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href="/products"
                    className="transition-colors hover:text-ink"
                  >
                    Products
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  {product.name}
                </li>
              </ol>
            </nav>

            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              {/* Photograph */}
              <div className="sheen-hover relative aspect-4/5 overflow-hidden border border-(--line) bg-white">
                <ProductPhoto
                  src={product.image}
                  alt={`${product.name} -${product.specs.material} ${product.category.toLowerCase()} manufactured by Shree Gautam Enterprises, New Delhi`}
                  fallbackLetter={product.name.charAt(0)}
                  priority
                  sizes="(min-width: 1024px) 45vw, 92vw"
                />
                <span className="absolute left-4 top-4 rounded-full bg-paper/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-ink backdrop-blur">
                  {product.category}
                </span>
              </div>

              {/* Detail */}
              <div className="flex flex-col">
                <p className="eyebrow mb-4">
                  {product.category} · Est. {CONTACT.established}
                </p>

                <h1 className="font-display text-4xl font-light leading-[1.05] md:text-6xl">
                  {product.name}
                </h1>

                <p className="mt-5 text-lg text-steel-600">{product.tagline}</p>

                <p className="mt-8 max-w-xl leading-relaxed text-steel-700">
                  {product.description}
                </p>

                {/* Commercials */}
                <div className="mt-10 flex flex-wrap items-end gap-x-12 gap-y-6 border-y border-(--line) py-7">
                  {product.price && (
                    <div>
                      <p className="eyebrow text-steel-500">Indicative Price</p>
                      <p className="mt-1.5 font-display text-3xl font-light">
                        {product.price}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="eyebrow text-steel-500">Minimum Order</p>
                    <p className="mt-1.5 font-display text-3xl font-light">
                      {product.moq} units
                    </p>
                  </div>
                  <div>
                    <p className="eyebrow text-steel-500">Origin</p>
                    <p className="mt-1.5 font-display text-3xl font-light">
                      New Delhi, India
                    </p>
                  </div>
                </div>

                {/* Specifications */}
                <section aria-labelledby="specs" className="mt-10">
                  <h2 id="specs" className="eyebrow mb-5 text-steel-500">
                    Specifications
                  </h2>
                  <dl className="divide-y divide-(--line) border-y border-(--line)">
                    {specs.map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-baseline justify-between gap-6 py-3.5"
                      >
                        <dt className="text-sm text-steel-500">
                          {SPEC_LABELS[key] ?? key}
                        </dt>
                        <dd className="text-right text-sm font-medium text-ink">
                          {value}
                        </dd>
                      </div>
                    ))}
                    <div className="flex items-baseline justify-between gap-6 py-3.5">
                      <dt className="text-sm text-steel-500">Order Types</dt>
                      <dd className="text-right text-sm font-medium text-ink">
                        Bulk · OEM · Private label · Export
                      </dd>
                    </div>
                  </dl>
                </section>

                {/* Actions */}
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <EnquireButton
                    productName={product.name}
                    category={product.category}
                  />
                  <a
                    href={`tel:${CONTACT.phoneDial}`}
                    className="inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full border border-(--line-strong) px-8 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Related */}
        {related.length > 0 && (
          <section
            aria-labelledby="related"
            className="border-t border-(--line) bg-(--paper-2) py-20 md:py-28"
          >
            <div className="mx-auto max-w-350 px-6 md:px-10">
              <h2
                id="related"
                className="font-display text-3xl font-light md:text-5xl"
              >
                More in {product.category}
              </h2>

              <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="group flex h-full flex-col border border-(--line) bg-paper transition-colors duration-500 hover:bg-white"
                    >
                      <div className="relative aspect-4/5 overflow-hidden bg-white">
                        <ProductPhoto
                          src={p.image}
                          alt={`${p.name} -${p.category.toLowerCase()} by Shree Gautam Enterprises`}
                          fallbackLetter={p.name.charAt(0)}
                          sizes="(min-width: 1024px) 30vw, 92vw"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="font-display text-xl font-normal">
                          {p.name}
                        </h3>
                        <p className="mt-1 text-sm text-steel-500">
                          {p.tagline}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink">
                          View details
                          <span
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          >
                            →
                          </span>
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href="/products"
                className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4"
              >
                View the full range
              </Link>
            </div>
          </section>
        )}
      </main>

      <Footer />

      <JsonLd
        id={`ld-product-${product.slug}`}
        data={graph(
          webPageSchema({
            path,
            name: product.name,
            description: product.description,
            breadcrumbId: breadcrumb["@id"],
          }),
          breadcrumb,
          productSchema(product),
        )}
      />
    </div>
  );
}
