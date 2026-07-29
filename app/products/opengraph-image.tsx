import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt =
  "The Shree Gautam Enterprises stainless steel range — cookware, serveware, storage, thalis and spice boxes.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpengraphImage() {
  return renderOgImage({
    eyebrow: "The Complete Range",
    title: "Stainless steel, catalogued.",
    subtitle:
      "Triply cookware, serveware, kitchen storage, bhojan thalis and masala spice boxes — bulk, private-label and export ready.",
    facts: ["5 Categories", "Defined MOQs", "Made in India"],
  });
}
