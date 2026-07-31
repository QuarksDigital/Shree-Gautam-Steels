import { ImageResponse } from "next/og";
import { BRAND, SITE } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

export type OgCardOptions = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  facts?: string[];
};

function clamp(text: string, max: number) {
  return text.length <= max ? text : text.slice(0, max - 1) + "…";
}

export async function renderOgImage({
  eyebrow = "B2B Stainless Steel Manufacturer",
  title,
  subtitle,
  facts = [],
}: OgCardOptions) {
  const headline = clamp(title, 58);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          background: "#fafaf8",
          color: "#111",
          padding: 64,
          justifyContent: "space-between",
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#666",
            }}
          >
            {eyebrow}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 76,
              fontFamily: "Georgia",
              fontWeight: 400,
              lineHeight: 1.05,
            }}
          >
            {headline}
          </div>

          {subtitle ? (
            <div
              style={{
                display: "flex",
                marginTop: 24,
                fontSize: 28,
                color: "#555",
                maxWidth: 900,
              }}
            >
              {subtitle}
            </div>
          ) : null}

          {facts.length ? (
            <div
              style={{
                display: "flex",
                gap: 12,
                marginTop: 28,
              }}
            >
              {facts.slice(0,3).map(f => (
                <div
                  key={f}
                  style={{
                    display: "flex",
                    border: "1px solid #bbb",
                    borderRadius: 999,
                    padding: "8px 18px",
                    fontSize: 18,
                  }}
                >
                  {f}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #ccc",
            paddingTop: 18,
            fontSize: 18,
          }}
        >
          <div style={{display:"flex"}}>shreegautamsteel.net</div>
          <div style={{display:"flex"}}>Wazirpur, New Delhi · Est. {SITE.founded}</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}