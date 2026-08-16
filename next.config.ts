import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Canonical URL hygiene: one URL per page, no trailing-slash duplicates.
  trailingSlash: false,
  poweredByHeader: false,
  compress: true,

  images: {
    // Product photography is served from the IndiaMART image CDN.
    remotePatterns: [
      // Product photography (IndiaMART image CDN).
      { protocol: "https", hostname: "**.imimg.com", pathname: "/**" },
      // Own product photography served from jsDelivr (GitHub-backed CDN).
      { protocol: "https", hostname: "cdn.jsdelivr.net", pathname: "/gh/**" },
      // Craft-story process imagery.
      {
        protocol: "https",
        hostname: "d8j0ntlcm91z4.cloudfront.net",
        pathname: "/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 420, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [96, 128, 200, 256, 384],
    // Cache optimised variants for a week — fewer origin hits, faster LCP.
    minimumCacheTTL: 604800,
  },

  async redirects() {
    return [
      // Fold www onto the bare canonical host so link equity is not split.
      // {
      //   source: "/:path*",
      //   has: [{ type: "host", value: "www.shreegautamsteel.net" }],
      //   destination: "https://shreegautamsteel.net/:path*",
      //   permanent: true,
      // },
      // Likely-typed paths that would otherwise 404.
      { source: "/product", destination: "/products", permanent: true },
      { source: "/catalogue", destination: "/products", permanent: true },
      { source: "/catalog", destination: "/products", permanent: true },
      { source: "/contact", destination: "/#enquiry", permanent: true },
      { source: "/about", destination: "/#craft", permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Security headers. Not a ranking factor on their own, but they are
          // checked by site-quality audits and keep the origin trustworthy.
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        // Crawlers re-fetch these constantly; let CDNs hold them briefly.
        source: "/:file(robots.txt|sitemap.xml|llms.txt|manifest.webmanifest)",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
