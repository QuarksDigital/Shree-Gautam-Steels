import type { Product } from "@/types/product";

/**
 * Frontend fallback catalogue.
 *
 * Product photography is bundled locally under `public/products/` so the site
 * renders real images even when the backend API is unreachable. Prices are
 * approximate (prefixed with "~") and reference the public listings on
 * shreegautamsteel.com.
 *
 * Mirrors the MongoDB-backed API (see backend `src/data/products.ts`).
 */

// Local product photography (served from `public/products/`).
const IMG_SAUCEPAN = "/products/tri-ply-saucepan.png";
const IMG_CASSEROLE = "/products/triply-casserole.png";
const IMG_CASSEROLE_26 = "/products/triply-casserole-26cm.png";
const IMG_TOPE_24 = "/products/tri-ply-tope-24cm.png";

export const products: Product[] = [
  {
    id: "sg-001",
    slug: "tri-ply-stainless-steel-saucepan",
    name: "Tri Ply Stainless Steel Saucepan",
    category: "Cookware",
    tagline: "Triply saucepan with a long stay-cool handle.",
    description:
      "Triply stainless steel saucepan -steel bonded over an aluminium core over steel for even, edge-to-edge heat. Single long tubular handle with a heat-guard collar, mirror-finished body and a single pouring lip. Induction compatible and food-grade.",
    image: IMG_SAUCEPAN,
    specs: {
      material: "Stainless Steel (Triply)",
      gauge: "2.5 mm",
      capacity: "2.5 L",
      finish: "Mirror Finish",
      dimensions: "14 / 16 / 18 cm",
    },
    price: "~ ₹ 400 / Piece",
    moq: 50,
    featured: true,
  },
  {
    id: "sg-002",
    slug: "triply-stainless-steel-casserole",
    name: "Triply Stainless Steel Casserole",
    category: "Cookware",
    tagline: "Two-handled triply casserole, canteen-grade.",
    description:
      "Food-grade triply casserole / tope with two riveted side handles for a secure carry. Straight round body in bonded steel-aluminium-steel construction for even heating and efficient fuel use. Offered as a graduated set of four.",
    image: IMG_CASSEROLE,
    specs: {
      material: "Stainless Steel (Triply)",
      capacity: "1.5 L – 5 L",
      finish: "Steel Finish",
      dimensions: "Set of 4",
    },
    price: "~ ₹ 450 / Piece",
    moq: 50,
    featured: true,
  },
  {
    id: "sg-003",
    slug: "triply-casserole-26cm",
    name: "Triply Casserole 26cm",
    category: "Cookware",
    tagline: "26 cm triply casserole, side-handled.",
    description:
      "5 L triply casserole in a 26 cm round form with two side handles and brass-tone handle brackets. Plain, deep body built for volume service; bonded triply base for even heat. Supplied as a set of four.",
    image: IMG_CASSEROLE_26,
    specs: {
      material: "Stainless Steel (Triply)",
      capacity: "5 L",
      finish: "Steel Finish",
      dimensions: "26 cm · Set of 4",
    },
    price: "~ ₹ 450 / Piece",
    moq: 50,
    featured: false,
  },
  {
    id: "sg-004",
    slug: "tri-ply-tope-24cm",
    name: "Tri Ply Tope 24cm",
    category: "Cookware",
    tagline: "24 cm triply tope / patila, straight-walled.",
    description:
      "Straight-walled triply tope (patila) in a 24 cm size with a rolled rim and mirror-finished body. Three-layer bonded construction (steel-aluminium-steel) for even heating; works on all stovetops including induction. Made by Shree Gautam Enterprises.",
    image: IMG_TOPE_24,
    specs: {
      material: "Stainless Steel (Triply)",
      capacity: "5 L",
      finish: "Mirror Finish",
      dimensions: "24 cm",
    },
    price: "~ ₹ 450 / Piece",
    moq: 50,
    featured: true,
  },
];
