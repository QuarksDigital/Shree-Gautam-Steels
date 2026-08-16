import type { Product } from "@/types/product";

/**
 * Frontend fallback catalogue.
 *
 * Every product below is a real, photographed Shree Gautam Steel item. Images
 * are white-background cutouts (optimised WebP, ~35–65 KB) served from the
 * jsDelivr CDN off the public GitHub repo:
 *   https://cdn.jsdelivr.net/gh/<owner>/<repo>@<branch>/<path>
 *
 * Shown when the backend API is unreachable; mirrors the MongoDB-backed API
 * (see backend `src/data/products.ts`).
 */
const CDN =
  "https://cdn.jsdelivr.net/gh/QuarksDigital/Shree-Gautam-Steels@main/public/images/products";

const IMG_TOPE = `${CDN}/steel-stockpot-tope.webp`; // deep tope / stockpot, twin side handles
const IMG_TRIPLY = `${CDN}/triply-tope.webp`; // straight-sided triply tope (size 24)
const IMG_SAUCEPAN = `${CDN}/steel-saucepan-tadka.webp`; // saucepan / tadka pan, wire handle
const IMG_FRYPAN = `${CDN}/steel-saucepan-tadka-2.webp`; // deeper tadka / fry pan, wire handle
const IMG_KADAI = `${CDN}/gautam-kadai.webp`; // branded Gautam kadai, twin loop handles
const IMG_KADAI_SHALLOW = `${CDN}/steel-kadai-shallow.webp`; // shallow kadai, twin loop handles
const IMG_BOWL = `${CDN}/steel-serving-bowl.webp`; // deep serving / mixing bowl

export const products: Product[] = [
  {
    id: "sg-001",
    slug: "tri-ply-stainless-steel-saucepan",
    name: "Tri Ply Stainless Steel Saucepan",
    category: "Cookware",
    tagline: "Triply saucepan with a long wire handle.",
    description:
      "Triply stainless steel saucepan - steel bonded over an aluminium core over steel for even, edge-to-edge heat. Single long wire handle, mirror-finished body with a rolled rim. Induction compatible and food-grade.",
    image: IMG_SAUCEPAN,
    specs: {
      material: "Stainless Steel (Triply)",
      gauge: "2.5 mm",
      capacity: "1.5 L",
      finish: "Mirror Finish",
      dimensions: "14 / 16 / 18 cm",
    },
    price: "~ ₹ 400 / Piece",
    moq: 50,
    featured: true,
  },
  {
    id: "sg-002",
    slug: "tri-ply-stainless-steel-tadka-pan",
    name: "Tri Ply Stainless Steel Tadka Pan",
    category: "Cookware",
    tagline: "Deep triply tadka pan, single wire handle.",
    description:
      "Deep triply tadka / tempering pan with a single long wire handle and rolled rim. Three-layer bonded construction (steel-aluminium-steel) heats fast and evenly - ideal for tempering, frying and small-batch cooking. Induction compatible.",
    image: IMG_FRYPAN,
    specs: {
      material: "Stainless Steel (Triply)",
      gauge: "2.5 mm",
      capacity: "1 L",
      finish: "Mirror Finish",
      dimensions: "16 / 18 / 20 cm",
    },
    price: "~ ₹ 450 / Piece",
    moq: 50,
    featured: false,
  },
  {
    id: "sg-003",
    slug: "gautam-tri-ply-kadai",
    name: "Gautam Tri Ply Kadai",
    category: "Cookware",
    tagline: "Branded triply kadai with twin loop handles.",
    description:
      "Signature Gautam triply kadai with two riveted loop handles for a secure carry. Deep round bowl in bonded steel-aluminium-steel for even heat and efficient fuel use. Mirror-finished, induction compatible and food-grade.",
    image: IMG_KADAI,
    specs: {
      material: "Stainless Steel (Triply)",
      capacity: "2 L – 4 L",
      finish: "Mirror Finish",
      dimensions: "24 / 26 / 28 cm",
    },
    price: "~ ₹ 500 / Piece",
    moq: 50,
    featured: true,
  },
  {
    id: "sg-004",
    slug: "tri-ply-stainless-steel-shallow-kadai",
    name: "Tri Ply Stainless Steel Shallow Kadai",
    category: "Cookware",
    tagline: "Shallow triply kadai, twin loop handles.",
    description:
      "Wide, shallow triply kadai with two loop side handles - suited to shallow frying, sautéing and serving. Bonded three-layer base for even heating; mirror-finished body, induction compatible.",
    image: IMG_KADAI_SHALLOW,
    specs: {
      material: "Stainless Steel (Triply)",
      capacity: "1.5 L – 3 L",
      finish: "Mirror Finish",
      dimensions: "24 / 26 cm",
    },
    price: "~ ₹ 450 / Piece",
    moq: 50,
    featured: false,
  },
  {
    id: "sg-005",
    slug: "triply-stainless-steel-casserole",
    name: "Triply Stainless Steel Casserole",
    category: "Cookware",
    tagline: "Two-handled triply tope, canteen-grade.",
    description:
      "Food-grade triply casserole / tope with two riveted side handles - one loop and one long stay-cool handle - for a secure carry. Deep round body in bonded steel-aluminium-steel for even heating. Offered as a graduated set of four.",
    image: IMG_TOPE,
    specs: {
      material: "Stainless Steel (Triply)",
      capacity: "1.5 L – 5 L",
      finish: "Mirror Finish",
      dimensions: "Set of 4",
    },
    price: "~ ₹ 450 / Piece",
    moq: 50,
    featured: true,
  },
  {
    id: "sg-006",
    slug: "tri-ply-tope-24cm",
    name: "Tri Ply Tope 24cm",
    category: "Cookware",
    tagline: "24 cm triply tope / patila, straight-walled.",
    description:
      "Straight-walled triply tope (patila) in a 24 cm size with a rolled rim and mirror-finished body. Three-layer bonded construction (steel-aluminium-steel) for even heating; works on all stovetops including induction. Made by Shree Gautam Enterprises.",
    image: IMG_TRIPLY,
    specs: {
      material: "Stainless Steel (Triply)",
      capacity: "5 L",
      finish: "Mirror Finish",
      dimensions: "24 cm",
    },
    price: "~ ₹ 450 / Piece",
    moq: 50,
    featured: false,
  },
  {
    id: "sg-007",
    slug: "stainless-steel-serving-bowl",
    name: "Stainless Steel Serving Bowl",
    category: "Serveware",
    tagline: "Deep steel serving / mixing bowl.",
    description:
      "Deep stainless steel serving and mixing bowl with a rolled rim and mirror finish - equally at home on the table or in prep. Rust-proof, stackable and dishwasher safe.",
    image: IMG_BOWL,
    specs: {
      material: "Stainless Steel",
      capacity: "1.5 L",
      finish: "Mirror Finish",
      dimensions: "20 / 22 / 24 cm",
    },
    price: "~ ₹ 160 / Piece",
    moq: 100,
    featured: false,
  },
];
