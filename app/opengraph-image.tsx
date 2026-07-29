import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt =
  "Shree Gautam Enterprises — B2B stainless steel manufacturer in Wazirpur, New Delhi, established 1981.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function OpengraphImage() {
  return renderOgImage({
    eyebrow: "B2B Stainless Steel Manufacturer",
    title: "Steel, engineered since 1981.",
    subtitle:
      "Triply cookware, serveware, storage, thalis and spice boxes — manufactured in Delhi for wholesale, private-label and export partners.",
    facts: ["OEM & Private Label", "Export Ready", "Since 1981"],
  });
}
