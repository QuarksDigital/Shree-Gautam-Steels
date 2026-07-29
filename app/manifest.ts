import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.shortName,
    description: SITE.shortDescription,
    start_url: "/",
    scope: "/",
    id: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#fafaf8",
    theme_color: "#0a0a0a",
    lang: SITE.lang,
    dir: "ltr",
    categories: ["business", "shopping", "manufacturing"],
    // Served from public/ so the paths are stable and hash-free.
    icons: [
      { src: "/logo.png", sizes: "500x500", type: "image/png", purpose: "any" },
      { src: "/logo.png", sizes: "500x500", type: "image/png", purpose: "maskable" },
    ],
  };
}
