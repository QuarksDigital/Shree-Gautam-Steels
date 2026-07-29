"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

/**
 * Root-relative hrefs (not bare hashes) so the nav works identically from
 * `/products` and `/products/<slug>` — and so crawlers see real internal links
 * rather than same-page fragments.
 */
const NAV = [
  { label: "Craft", href: "/#craft" },
  { label: "Products", href: "/products" },
  { label: "Partner", href: "/#partner" },
  { label: "Capacity", href: "/#numbers" },
  { label: "Contact", href: "/#enquiry" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-paper/80 backdrop-blur-md border-b border-[var(--line)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10">
        <Link
          href="/"
          aria-label="Shree Gautam Enterprises — home"
          className="group flex items-center gap-3"
          data-cursor
        >
          <Image
            src="/logo.png"
            alt="Shree Gautam Enterprises logo"
            width={40}
            height={40}
            priority
            className="h-10 w-10 object-contain"
          />
          <span className="hidden text-sm font-semibold leading-tight sm:block">
            Shree Gautam
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-steel-500">
              Enterprises · Est. 1981
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="group relative text-sm font-medium text-ink/80 transition-colors hover:text-ink"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-ink transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#enquiry"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-transform duration-300 hover:-translate-y-0.5 sm:inline-block"
          >
            Request a Quote
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <span
              className={`h-px w-6 bg-ink transition-all ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-6 bg-ink transition-all ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-[var(--line)] bg-paper md:hidden ${
          open ? "max-h-96" : "max-h-0"
        } transition-[max-height] duration-500`}
      >
        <nav aria-label="Mobile" className="flex flex-col px-6 py-4">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="border-b border-[var(--line)] py-3 text-sm font-medium"
            >
              {n.label}
            </Link>
          ))}
          <Link
            href="/#enquiry"
            onClick={() => setOpen(false)}
            className="mt-4 rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-paper"
          >
            Request a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
