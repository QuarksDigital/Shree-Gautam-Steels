"use client";

import type { Product } from "@/types/product";
import ProductPhoto from "@/components/ui/ProductPhoto";
import { ENQUIRY_HANDOFF_KEY } from "@/lib/enquiry-handoff";
import Link from "next/link";

/**
 * Premium product card.
 *
 * The product name is a real anchor to `/products/<slug>` so every product page
 * is reachable by crawlers straight from the grid, and the photo carries
 * descriptive alt text for image search.
 */
export default function ProductCard({ product }: { product: Product }) {
  const href = `/products/${product.slug}`;

  const handleEnquireClick = () => {
    try {
      sessionStorage.setItem(
        ENQUIRY_HANDOFF_KEY,
        JSON.stringify({ name: product.name, category: product.category }),
      );
    } catch {
      // Storage unavailable -the enquiry form just opens empty.
    }
    window.dispatchEvent(
      new CustomEvent("product:enquire", {
        detail: { category: product.category, name: product.name },
      }),
    );
  };

  return (
    <article
      data-cursor
      className="group relative flex flex-col overflow-hidden border border-(--line) bg-paper transition-colors duration-500 hover:bg-white"
    >
      {/* Visual */}
      <div className="sheen-hover relative aspect-4/5 overflow-hidden bg-white">
        <ProductPhoto
          src={product.image}
          alt={`${product.name} -${product.specs.material} ${product.category.toLowerCase()} manufactured by Shree Gautam Enterprises, New Delhi`}
          fallbackLetter={product.name.charAt(0)}
        />

        <span className="absolute left-4 top-4 z-1 rounded-full bg-paper/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-ink backdrop-blur">
          {product.category}
        </span>

        {/* Spec reveal */}
        <div className="absolute inset-x-0 bottom-0 z-3 translate-y-full bg-ink/90 p-5 text-paper backdrop-blur transition-transform duration-500 group-hover:translate-y-0">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
            <div>
              <dt className="text-steel-400">Material</dt>
              <dd className="mt-0.5">{product.specs.material}</dd>
            </div>
            <div>
              <dt className="text-steel-400">MOQ</dt>
              <dd className="mt-0.5">{product.moq} units</dd>
            </div>
            {product.specs.capacity && (
              <div>
                <dt className="text-steel-400">Capacity</dt>
                <dd className="mt-0.5">{product.specs.capacity}</dd>
              </div>
            )}
            {product.specs.finish && (
              <div>
                <dt className="text-steel-400">Finish</dt>
                <dd className="mt-0.5">{product.specs.finish}</dd>
              </div>
            )}
          </dl>
        </div>
      </div>

      {/* Caption */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-normal">
            <Link
              href={href}
              className="transition-colors hover:text-steel-700"
            >
              {product.name}
            </Link>
          </h3>
          {product.price && (
            <span className="shrink-0 whitespace-nowrap text-sm font-semibold text-ink">
              {product.price}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-steel-500">{product.tagline}</p>

        <div className="mt-4 flex items-center gap-6">
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink"
          >
            Details
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
          <Link
            href="/#enquiry"
            onClick={handleEnquireClick}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-steel-500 transition-colors hover:text-ink"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}
