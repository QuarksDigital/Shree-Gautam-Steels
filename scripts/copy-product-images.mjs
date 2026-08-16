/**
 * One-off helper: copy the four product photos into `public/products/`.
 *
 * Source images are read from your Downloads folder. Run from the repo root:
 *
 *   node scripts/copy-product-images.mjs
 *
 * Matching strategy:
 *   1. If the exact expected filenames exist in the source folder, use them.
 *   2. Otherwise fall back to the 4 most-recent images, mapped IN THIS ORDER:
 *        saucepan → casserole → casserole-26cm → tope-24cm
 *      (the order the images were shared during setup).
 *
 * Override the source folder with:  PRODUCT_IMAGE_SRC="D:/path" node scripts/...
 * Safe to re-run -it overwrites the destination files.
 */

import {
  existsSync,
  mkdirSync,
  copyFileSync,
  readdirSync,
  statSync,
} from "node:fs";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_PRODUCTS = join(__dirname, "..", "public", "products");

// Source folder (your Downloads by default).
const SRC_DIR = process.env.PRODUCT_IMAGE_SRC || join(homedir(), "Downloads");

// Destination filenames referenced by the product data, in intended order.
const DEST_IN_ORDER = [
  "tri-ply-saucepan.png", // Image 1 -long-handled saucepan
  "triply-casserole.png", // Image 2 -two-handled tope (top view)
  "triply-casserole-26cm.png", // Image 3 -two-handled tope, brass brackets
  "tri-ply-tope-24cm.png", // Image 4 -labelled 24 cm tope
];

// Exact source filenames as originally shared (used if still present).
const EXACT_NAMES = [
  "ChatGPT Image Aug 4, 2026, 03_25_44 AM.png",
  "ChatGPT Image Aug 4, 2026, 03_27_16 AM.png",
  "ChatGPT Image Aug 4, 2026, 03_29_09 AM.png",
  "ChatGPT Image Aug 4, 2026, 03_36_15 AM.png",
];

const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

function resolveSources() {
  // 1) Exact filenames present? Use them (deterministic).
  if (EXACT_NAMES.every((n) => existsSync(join(SRC_DIR, n)))) {
    console.log("Matched originals by exact filename.");
    return EXACT_NAMES.map((n) => join(SRC_DIR, n));
  }

  // 2) Fall back to the 4 most-recent images in the folder.
  const files = readdirSync(SRC_DIR)
    .filter((f) => IMAGE_EXTS.has(extname(f).toLowerCase()))
    .map((f) => ({ f, mtime: statSync(join(SRC_DIR, f)).mtimeMs }))
    .sort((a, b) => b.mtime - a.mtime)
    .slice(0, 4)
    .sort((a, b) => a.mtime - b.mtime) // oldest → newest = shared order
    .map((x) => join(SRC_DIR, x.f));

  console.log("Using the 4 most-recent images (oldest → newest):");
  files.forEach((p, i) =>
    console.log(`  ${i + 1}. ${p}  →  ${DEST_IN_ORDER[i]}`),
  );
  return files;
}

mkdirSync(PUBLIC_PRODUCTS, { recursive: true });

if (!existsSync(SRC_DIR)) {
  console.error(`Source folder not found: ${SRC_DIR}`);
  console.error(
    "Set PRODUCT_IMAGE_SRC to the folder holding the images and re-run.",
  );
  process.exit(1);
}

const sources = resolveSources();
if (sources.length < DEST_IN_ORDER.length) {
  console.error(
    `Expected ${DEST_IN_ORDER.length} images in ${SRC_DIR}, found ${sources.length}.`,
  );
  process.exit(1);
}

let ok = 0;
for (let i = 0; i < DEST_IN_ORDER.length; i++) {
  const to = join(PUBLIC_PRODUCTS, DEST_IN_ORDER[i]);
  copyFileSync(sources[i], to);
  console.log(`  ✓ ${DEST_IN_ORDER[i]}`);
  ok++;
}

console.log(
  `\nCopied ${ok}/${DEST_IN_ORDER.length} images into ${PUBLIC_PRODUCTS}`,
);
