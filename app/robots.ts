import type { MetadataRoute } from "next";
import { absoluteUrl, SITE } from "@/lib/site";

/**
 * robots.txt
 *
 * Everything on this site is public marketing content, so the policy is
 * "allow all" — the explicit per-agent rules exist so that crawlers with
 * stricter parsers (Yandex, Baidu, Naver) and the AI/answer-engine crawlers see
 * an unambiguous Allow directive rather than inferring one from the wildcard.
 */

/** Traditional web search engines. */
const SEARCH_ENGINE_BOTS = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-News",
  "Storebot-Google",
  "Google-InspectionTool",
  "AdsBot-Google",
  "AdsBot-Google-Mobile",
  "Bingbot",
  "msnbot",
  "Slurp", // Yahoo
  "DuckDuckBot",
  "DuckAssistBot",
  "Baiduspider",
  "YandexBot",
  "YandexImages",
  "Naver",
  "Yeti", // Naver
  "Seznambot",
  "Qwantbot",
  "Applebot",
  "Mojeekbot",
  "Teoma",
  "ia_archiver",
];

/**
 * AI / answer-engine crawlers. Allowing these is what gets the business quoted
 * inside ChatGPT, Claude, Perplexity, Gemini and Copilot answers. Remove an
 * entry here (or move it to `disallow`) to opt out of that engine.
 */
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-Web",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "GoogleOther",
  "Gemini-Deep-Research",
  "Applebot-Extended",
  "Bingbot-Extended",
  "cohere-ai",
  "cohere-training-data-crawler",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "FacebookBot",
  "Amazonbot",
  "YouBot",
  "Diffbot",
  "AI2Bot",
  "Timpibot",
  "Bytespider",
  "PetalBot",
  "MistralAI-User",
  "DeepSeekBot",
  "xAI-Bot",
  "Grokbot",
];

/** Social / messaging unfurlers that fetch Open Graph tags. */
const SOCIAL_BOTS = [
  "facebookexternalhit",
  "Twitterbot",
  "LinkedInBot",
  "Slackbot",
  "Slackbot-LinkExpanding",
  "WhatsApp",
  "TelegramBot",
  "Discordbot",
  "Pinterest",
  "redditbot",
  "SkypeUriPreview",
  "vkShare",
  "Embedly",
  "Iframely",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Nothing sensitive lives here; these are just non-content endpoints.
        disallow: ["/api/", "/_next/static/chunks/"],
      },
      { userAgent: SEARCH_ENGINE_BOTS, allow: "/" },
      { userAgent: AI_BOTS, allow: "/" },
      { userAgent: SOCIAL_BOTS, allow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE.url,
  };
}
