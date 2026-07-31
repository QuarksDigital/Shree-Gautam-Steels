import { ImageResponse } from "next/og";
import { BRAND, SITE } from "@/lib/site";

export const OG_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const OG_CONTENT_TYPE = "image/png";

function SteelPlate() {
  return (
    <div
      style={{
        position: "absolute",
        right: -132,
        top: 92,
        width: 542,
        height: 542,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 9999,
        background:
          "radial-gradient(circle at 34% 24%, #ffffff 0%, #dde1e4 20%, #a8b0b6 46%, #eceef0 60%, #8f979e 80%, #c6ccd0 100%)",
        boxShadow: "0 40px 80px rgba(20,25,30,0.24)",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 494,
          height: 494,
          borderRadius: 9999,
          border: "1px solid rgba(255,255,255,0.8)",
        }}
      />

      <div
        style={{
          width: 408,
          height: 408,
          borderRadius: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 40% 28%, #fbfbfc 0%, #cbd1d5 32%, #9ba3aa 58%, #e4e7e9 78%, #adb4ba 100%)",
          boxShadow: "inset 0 8px 26px rgba(20,25,30,0.24)",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 408,
            height: 408,
            borderRadius: 9999,
            background:
              "linear-gradient(128deg, rgba(255,255,255,0.70) 0%, rgba(255,255,255,0) 30%, rgba(20,25,30,0.16) 52%, rgba(255,255,255,0.55) 72%, rgba(255,255,255,0) 100%)",
          }}
        />

        <div
          style={{
            width: 146,
            height: 146,
            borderRadius: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "radial-gradient(circle at 36% 28%, #ffffff 0%, #d5dade 42%, #a5adb4 76%, #dfe3e5 100%)",
            boxShadow: "0 8px 18px rgba(20,25,30,0.28)",
          }}
        >
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 9999,
              border: "1px solid rgba(10,10,10,0.14)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

function clamp(text: string, max: number) {
  return text.length <= max ? text : text.slice(0, max - 1) + "…";
}

export type OgCardOptions = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  facts?: string[];
};

export async function renderOgImage({
  eyebrow = "B2B Stainless Steel Manufacturer",
  title,
  subtitle,
  facts = [],
}: OgCardOptions) {
  const headline = clamp(title, 58);
  const sub = subtitle ? clamp(subtitle, 150) : undefined;
  const titleSize =
    headline.length > 44 ? 56 : headline.length > 26 ? 66 : 80;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          backgroundColor: BRAND.paper,
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(1100px 520px at 12% 0%, #ffffff 0%, rgba(255,255,255,0) 62%)",
          }}
        />

        <SteelPlate />

        <div
          style={{
            position: "absolute",
            left: 34,
            top: 34,
            right: 34,
            bottom: 34,
            border: "1px solid rgba(10,10,10,0.10)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            width: 760,
            height: "100%",
            padding: "64px 0 62px 76px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 9999,
                background:
                  "linear-gradient(135deg,#eef0f1,#9ba3aa,#e9ebed)",
                border: "1px solid rgba(10,10,10,0.14)",
              }}
            />

            <div
              style={{
                marginLeft: 13,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: BRAND.ink,
              }}
            >
              Shree Gautam Enterprises
            </div>
          </div>

          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.28em",
                textTransform: "uppercase",
                color: BRAND.steel500,
              }}
            >
              {eyebrow}
            </div>

            <div
              style={{
                marginTop: 18,
                fontSize: titleSize,
                fontWeight: 300,
                lineHeight: 1.04,
                color: BRAND.ink,
                maxWidth: 620,
                fontFamily: "Georgia, serif",
              }}
            >
              {headline}
            </div>

            {sub && (
              <div
                style={{
                  marginTop: 20,
                  fontSize: 22,
                  lineHeight: 1.4,
                  color: BRAND.steel700,
                  maxWidth: 580,
                }}
              >
                {sub}
              </div>
            )}

            {facts.length > 0 && (
              <div
                style={{
                  marginTop: 24,
                  display: "flex",
                }}
              >
                {facts.slice(0, 3).map((fact) => (
                  <div
                    key={fact}
                    style={{
                      marginRight: 10,
                      padding: "8px 17px",
                      borderRadius: 9999,
                      border: "1px solid rgba(10,10,10,0.18)",
                      fontSize: 17,
                      fontWeight: 700,
                      color: BRAND.steel700,
                    }}
                  >
                    {clamp(fact, 26)}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div
              style={{
                width: 600,
                height: 1,
                background: "rgba(10,10,10,0.16)",
              }}
            />

            <div
              style={{
                marginTop: 18,
                display: "flex",
                justifyContent: "space-between",
                width: 600,
                fontSize: 16,
                letterSpacing: "0.13em",
                textTransform: "uppercase",
                color: BRAND.steel500,
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  color: BRAND.ink,
                }}
              >
                shreegautamsteel.net
              </div>

              <div>Wazirpur, New Delhi · Est. {SITE.founded}</div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    }
  );
}