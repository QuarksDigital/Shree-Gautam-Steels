"use client";

import Link from "next/link";
import { ENQUIRY_HANDOFF_KEY } from "@/lib/enquiry-handoff";

/**
 * "Request a Quote" for a specific product.
 *
 * The enquiry form lives on the homepage, so we stash the product in
 * sessionStorage and let the form pick it up after navigation. It stays a real
 * `<a href>` so crawlers see a normal internal link to `/#enquiry`.
 */
export default function EnquireButton({
  productName,
  category,
  className = "",
}: {
  productName: string;
  category: string;
  className?: string;
}) {
  const remember = () => {
    try {
      sessionStorage.setItem(
        ENQUIRY_HANDOFF_KEY,
        JSON.stringify({ name: productName, category }),
      );
    } catch {
      // Private-mode / storage-disabled browsers simply get an empty form.
    }
  };

  return (
    <Link
      href="/#enquiry"
      onClick={remember}
      className={`inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink px-8 text-sm font-semibold text-paper transition-transform duration-300 hover:-translate-y-0.5 ${className}`}
    >
      Request a Quote for {productName}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
