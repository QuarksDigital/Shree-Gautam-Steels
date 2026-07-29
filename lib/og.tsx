import { ImageResponse } from "next/og";
import { BRAND, SITE } from "@/lib/site";

/**
 * Shared Open Graph / Twitter card renderer.
 *
 * Every social and messaging unfurler (Facebook, X, LinkedIn, Slack, WhatsApp,
 * Telegram, Discord, iMessage, Pinterest) reads the same 1200x630 PNG, so the
 * card is designed once here and re-used by every `opengraph-image.tsx` route.
 *
 * Visually it mirrors the site: paper ground, ink type, a Fraunces display
 * headline and the brushed steel plate that anchors the hero.
 */

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png";

/* ------------------------------------------------------------------ fonts */

type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 300 | 400 | 600 | 700;
  style: "normal";
};

/**
 * Satori needs TTF/OTF/WOFF — not WOFF2 — so we ask the Google Fonts CSS API
 * with a legacy user-agent, which makes it serve a TrueType `src`.
 *
 * Resolved once per server process. If the network is unavailable at build or
 * request time the promise resolves to `[]` and `ImageResponse` falls back to
 * its bundled default font: the card still renders, the build never fails.
 */
let fontPromise: Promise<OgFont[]> | null = null;

async function loadGoogleFont(
  family: string,
  weight: OgFont["weight"],
): Promise<OgFont | null> {
  try {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
      family,
    )}:wght@${weight}&display=swap`;

    const css = await fetch(cssUrl, {
      headers: {
        // Legacy UA => Google returns a TrueType URL instead of WOFF2.
        "User-Agent":
          "Mozilla/4.0 (compatible; MSIE 6.0; Windows NT 5.1; SV1; .NET CLR 1.1.4322)",
      },
    }).then((r) => (r.ok ? r.text() : ""));

    const src = css.match(/src:\s*url\((https:\/\/[^)]+)\)/)?.[1];
    if (!src) return null;

    const res = await fetch(src);
    if (!res.ok) return null;

    return {
      name: family,
      data: await res.arrayBuffer(),
      weight,
      style: "normal",
    };
  } catch {
    return null;
  }
}

async function ogFonts(): Promise<OgFont[]> {
  fontPromise ??= Promise.all([
    loadGoogleFont("Fraunces", 300),
    loadGoogleFont("Manrope", 600),
    loadGoogleFont("Manrope", 400),
  ])
    .then((fonts) => fonts.filter((f): f is OgFont => f !== null))
    .catch(() => []);

  return fontPromise;
}

const display = (fonts: OgFont[]) =>
  fonts.some((f) => f.name === "Fraunces") ? "Fraunces" : "serif";
const sans = (fonts: OgFont[]) =>
  fonts.some((f) => f.name === "Manrope") ? "Manrope" : "sans-serif";

/* ---------------------------------------------------------------- artwork */

/**
 * The brushed steel plate from the hero, rebuilt with layered gradients that
 * Satori can rasterise (no SVG filters, no blend modes).
 */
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
      {/* outer rim */}
      <div
        style={{
          position: "absolute",
          width: 494,
          height: 494,
          borderRadius: 9999,
          border: "1px solid rgba(255,255,255,0.8)",
          display: "flex",
        }}
      />
      {/* well */}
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
        {/* sheen sweep */}
        <div
          style={{
            position: "absolute",
            width: 408,
            height: 408,
            borderRadius: 9999,
            display: "flex",
            background:
              "linear-gradient(128deg, rgba(255,255,255,0.70) 0%, rgba(255,255,255,0) 30%, rgba(20,25,30,0.16) 52%, rgba(255,255,255,0.55) 72%, rgba(255,255,255,0) 100%)",
          }}
        />
        {/* centre boss */}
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
              display: "flex",
              border: "1px solid rgba(10,10,10,0.14)",
            }}
          />
        </div>
      </div>
    </div>
  );
}

/** Clamp a string so it can't blow the fixed-height card layout apart. */
function clamp(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}

/* ------------------------------------------------------------------- card */

export type OgCardOptions = {
  /** Small letterspaced line above the headline. */
  eyebrow?: string;
  /** The headline. Keep it under ~55 characters so it stays on three lines. */
  title: string;
  /** One supporting sentence. */
  subtitle?: string;
  /** Up to three short chips rendered along the bottom (specs, category, MOQ). */
  facts?: string[];
};

export async function renderOgImage({
  eyebrow = "B2B Stainless Steel Manufacturer",
  title,
  subtitle,
  facts = [],
}: OgCardOptions) {
  const fonts = await ogFonts();
  const displayFamily = display(fonts);
  const sansFamily = sans(fonts);

  const headline = clamp(title, 58);
  const sub = subtitle ? clamp(subtitle, 150) : undefined;
  // Long headlines step down so three lines always clear the footer rule.
  const titleSize = headline.length > 44 ? 56 : headline.length > 26 ? 66 : 80;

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
          fontFamily: sansFamily,
        }}
      >
        {/* paper texture wash */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background:
              "radial-gradient(1100px 520px at 12% 0%, #ffffff 0%, rgba(255,255,255,0) 62%)",
          }}
        />

        <SteelPlate />

        {/* hairline frame */}
        <div
          style={{
            position: "absolute",
            left: 34,
            top: 34,
            right: 34,
            bottom: 34,
            display: "flex",
            border: `1px solid rgba(10,10,10,0.10)`,
          }}
        />

        {/* content column */}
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
          {/* brand lockup */}
          <div style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: 9999,
                display: "flex",
                background:
                  "linear-gradient(135deg, #eef0f1 0%, #9ba3aa 52%, #e9ebed 100%)",
                border: "1px solid rgba(10,10,10,0.14)",
              }}
            />
            <div
              style={{
                marginLeft: 13,
                fontSize: 16,
                fontWeight: 600,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: BRAND.ink,
              }}
            >
              Shree Gautam Enterprises
            </div>
          </div>

          {/* headline block — takes the slack, vertically centred */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              paddingTop: 18,
              paddingBottom: 18,
            }}
          >
            <div
              style={{
                fontSize: 17,
                fontWeight: 600,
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
                display: "flex",
                fontFamily: displayFamily,
                fontWeight: 300,
                fontSize: titleSize,
                lineHeight: 1.04,
                letterSpacing: "-0.02em",
                color: BRAND.ink,
                maxWidth: 620,
              }}
            >
              {headline}
            </div>

            {sub ? (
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
            ) : null}

            {facts.length > 0 ? (
              <div style={{ marginTop: 24, display: "flex" }}>
                {facts.slice(0, 3).map((fact) => (
                  <div
                    key={fact}
                    style={{
                      display: "flex",
                      marginRight: 10,
                      padding: "8px 17px",
                      borderRadius: 9999,
                      border: "1px solid rgba(10,10,10,0.18)",
                      fontSize: 17,
                      fontWeight: 600,
                      color: BRAND.steel700,
                    }}
                  >
                    {clamp(fact, 26)}
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          {/* footer rule */}
          <div style={{ display: "flex", flexDirection: "column", flexShrink: 0 }}>
            <div
              style={{
                display: "flex",
                width: 600,
                height: 1,
                backgroundColor: "rgba(10,10,10,0.16)",
              }}
            />
            <div
              style={{
                marginTop: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: 600,
                fontSize: 16,
                letterSpacing: "0.13em",
                textTransform: "uppercase",
                color: BRAND.steel500,
              }}
            >
              <div style={{ display: "flex", fontWeight: 600, color: BRAND.ink }}>
                shreegautamsteel.net
              </div>
              <div style={{ display: "flex" }}>
                Wazirpur, New Delhi · Est. {SITE.founded}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      ...(fonts.length > 0 ? { fonts } : {}),
    },
  );
}
