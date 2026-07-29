"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Product photography with a brushed-steel fallback.
 *
 * Uses next/image so every photo ships width/height-derived aspect ratio,
 * responsive `srcset` and modern formats — which keeps CLS at zero and LCP low.
 * Both are Core Web Vitals that feed directly into Google's page experience
 * signals. If the remote CDN 404s we swap in the steel placeholder rather than
 * rendering a broken image.
 */
export default function ProductPhoto({
  src,
  alt,
  fallbackLetter,
  priority = false,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw",
  className = "",
}: {
  src: string;
  alt: string;
  fallbackLetter: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="steel-surface sheen-sweep flex h-full w-full items-center justify-center"
      >
        <span
          aria-hidden="true"
          className="font-display text-6xl font-light text-white/60 mix-blend-overlay"
        >
          {fallbackLetter}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      onError={() => setFailed(true)}
      className={`object-contain transition-transform duration-700 ease-out group-hover:scale-105 ${className}`}
    />
  );
}
