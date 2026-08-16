#!/usr/bin/env node
/**
 * IndexNow ping.
 *
 * One POST tells Bing, Yandex, Seznam, Naver and Yep about changed URLs
 * immediately, instead of waiting for a crawl. Google does not participate in
 * IndexNow -for Google, submit the sitemap in Search Console once.
 *
 * Usage:
 *   node scripts/indexnow.mjs                 # submit every URL in the sitemap
 *   node scripts/indexnow.mjs /products/x     # submit specific paths
 */

const HOST = process.env.INDEXNOW_HOST ?? "shreegautamsteel.net";
const KEY = process.env.INDEXNOW_KEY ?? "6afcf19ebcbadccc4d70f9619f88fe58";
const ORIGIN = `https://${HOST}`;

async function urlsFromSitemap() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml responded ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

async function main() {
  const args = process.argv.slice(2);
  const urlList =
    args.length > 0
      ? args.map((p) => new URL(p, ORIGIN).toString())
      : await urlsFromSitemap();

  if (urlList.length === 0) {
    console.error("No URLs to submit.");
    process.exit(1);
  }

  const res = await fetch("https://api.indexnow.org/IndexNow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: `${ORIGIN}/${KEY}.txt`,
      urlList,
    }),
  });

  console.log(
    `IndexNow → ${res.status} ${res.statusText} (${urlList.length} URLs)`,
  );
  if (res.status >= 400) {
    console.error(await res.text());
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
