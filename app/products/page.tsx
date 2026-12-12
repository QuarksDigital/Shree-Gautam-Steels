import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductGrid from "@/components/sections/ProductGrid";
import JsonLd from "@/components/seo/JsonLd";
import { getProducts } from "@/lib/product-service";
import { CATALOGUE, SITE } from "@/lib/site";
import {
  breadcrumbSchema,
  graph,
  productListSchema,
  webPageSchema,
} from "@/lib/seo";
import { PRODUCT_CATEGORIES } from "@/types/product";
import Link from "next/link";

const TITLE =
  "Stainless Steel Product Range -Cookware, Serveware, Storage, Thalis & Spice Boxes";
const DESCRIPTION =
  "Browse the full Shree Gautam Enterprises catalogue: triply stainless steel cookware, serving bowl sets, kitchen storage containers, bhojan thalis and seven-cup masala spice boxes. Manufactured in New Delhi for wholesale, OEM, private-label and export orders with defined MOQs.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/products" },
  keywords: [
    "stainless steel product catalogue",
    "triply cookware wholesale",
    "stainless steel storage containers bulk",
    "bhojan thali manufacturer",
    "masala dabba wholesale",
    "stainless steel serveware supplier",
  ],
  openGraph: {
    type: "website",
    url: `${SITE.url}/products`,
    title: TITLE,
    description: DESCRIPTION,
    siteName: SITE.name,
    locale: SITE.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default async function ProductsPage() {
  const products = await getProducts();

  const categoryCounts = PRODUCT_CATEGORIES.map((category) => ({
    category,
    count: products.filter((p) => p.category === category).length,
  })).filter((c) => c.count > 0);

  const breadcrumb = breadcrumbSchema("/products", [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
  ]);

  return (
    <div>
      <Header />

      <main id="main">
        {/* Page head */}
        <section className="border-b border-(--line) bg-paper pb-16 pt-40 md:pb-20 md:pt-48">
          <div className="mx-auto max-w-350 px-6 md:px-10">
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-steel-500">
                <li>
                  <Link href="/" className="transition-colors hover:text-ink">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  Products
                </li>
              </ol>
            </nav>

            <p className="eyebrow mb-5">The Complete Range</p>
            <h1 className="font-display display-lg max-w-[16ch] font-light">
              Stainless steel, <span className="italic">catalogued</span>.
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-steel-600 md:text-lg">
              {products.length} stainless steel lines manufactured at our
              Wazirpur Industrial Area works in New Delhi -triply cookware,
              serveware, kitchen storage, bhojan thalis and masala spice boxes.
              Every line is available for bulk, private-label and export orders
              with defined MOQs and finish options.
            </p>

            <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6">
              {categoryCounts.map(({ category, count }) => (
                <div key={category}>
                  <dt className="eyebrow text-steel-500">{category}</dt>
                  <dd className="mt-1 font-display text-3xl font-light">
                    {count}
                  </dd>
                </div>
              ))}
            </dl>

            <a
              href={CATALOGUE.href}
              download={CATALOGUE.downloadName}
              className="mt-12 inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink px-7 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              {CATALOGUE.label} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        {/* Grid */}
        <section
          className="bg-paper py-16 md:py-24"
          aria-label="Product catalogue"
        >
          <div className="mx-auto max-w-350 px-6 md:px-10">
            <ProductGrid products={products} />
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-(--line) bg-(--paper-2) py-20 md:py-28">
          <div className="mx-auto flex max-w-350 flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center md:px-10">
            <div>
              <h2 className="font-display text-3xl font-light md:text-5xl">
                Need pricing on a full line?
              </h2>
              <p className="mt-3 max-w-lg text-steel-600">
                Send us the categories, quantities and finish you need -we
                respond with a quotation and lead times.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={CATALOGUE.href}
                download={CATALOGUE.downloadName}
                className="inline-flex h-14 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink px-8 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
              >
                Download Catalogue <span aria-hidden="true">↓</span>
              </a>
              <Link
                href="/#enquiry"
                className="inline-flex h-14 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink px-8 text-sm font-semibold text-paper transition-transform duration-300 hover:-translate-y-0.5"
              >
                Request a Quote <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <JsonLd
        id="ld-products"
        data={graph(
          webPageSchema({
            path: "/products",
            name: TITLE,
            description: DESCRIPTION,
            breadcrumbId: breadcrumb["@id"],
          }),
          breadcrumb,
          productListSchema(products),
        )}
      />
    </div>
  );
}
