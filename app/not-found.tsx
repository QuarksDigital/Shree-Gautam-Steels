import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";

/**
 * 404 page.
 *
 * `robots` must be set explicitly: without it the root layout's `index, follow`
 * is inherited and sits alongside the `noindex` Next emits for the not-found
 * boundary, which is a conflicting signal. Overriding it here makes both tags
 * agree — noindex (so soft-404s never enter the index) and follow (so crawlers
 * keep discovering the links back into the site).
 */
export const metadata: Metadata = {
  title: "Page not found",
  description:
    "This page could not be found. Browse the Shree Gautam Enterprises stainless steel range or contact our sales team.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div>
      <Header />
      <main
        id="main"
        className="mx-auto flex min-h-[70svh] max-w-350 flex-col justify-center px-6 py-40 md:px-10"
      >
        <p className="eyebrow mb-5">Error 404</p>
        <h1 className="font-display display-lg max-w-[14ch] font-light">
          This page has been <span className="italic">re-tooled</span>.
        </h1>
        <p className="mt-8 max-w-lg text-steel-600">
          The page you were looking for doesn&rsquo;t exist. It may have moved,
          or the link may be out of date.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full bg-ink px-8 text-sm font-semibold text-paper transition-transform duration-300 hover:-translate-y-0.5"
          >
            Back to home
          </Link>
          <Link
            href="/products"
            className="inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full border border-(--line-strong) px-8 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            View the range
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
