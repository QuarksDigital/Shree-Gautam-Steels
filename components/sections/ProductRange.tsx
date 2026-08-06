import ProductGrid from "@/components/sections/ProductGrid";
import Reveal from "@/components/ui/Reveal";
import type { Product } from "@/types/product";
import Link from "next/link";

/**
 * Homepage product section. Products are fetched once in the page (backend-first,
 * logging pdtfb:1 / pdtfb:0) and passed down, so the catalogue is read a single
 * time per render and the same list feeds both the grid and the page's JSON-LD.
 */
export default function ProductRange({ products }: { products: Product[] }) {
  return (
    <section id="products" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-350 px-6 md:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal as="p" className="eyebrow mb-4">
              The Range
            </Reveal>
            <Reveal
              as="h2"
              className="font-display display-lg max-w-[14ch] font-light"
            >
              A catalogue built for <span className="italic">buyers</span>.
            </Reveal>
          </div>
          <Reveal as="p" className="max-w-sm text-steel-600">
            From flagship containers to triply cookware -every line is available
            for bulk, private-label and export orders with defined MOQs and
            finish options.
          </Reveal>
        </div>

        <ProductGrid products={products} />

        <div className="mt-14">
          <Link
            href="/products"
            className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-(--line-strong) px-8 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Browse all {products.length} products
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
