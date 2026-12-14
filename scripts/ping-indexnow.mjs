// scripts/ping-indexnow.mjs
const HOST = "nexus-global.chatherusman05.workers.dev";
const KEY = "a8f4c92e71b34d069e5a2c8f104b7d39";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;

async function pingIndexNow() {
  console.log("Fetching live sitemap:", SITEMAP_URL);
  const sitemapRes = await fetch(SITEMAP_URL);

  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch sitemap: HTTP ${sitemapRes.status}`);
  }

  const xml = await sitemapRes.text();
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) =>
    m[1].trim()
  );

  if (urlList.length === 0) {
    console.log("No URLs found in sitemap.");
    return;
  }

  console.log(`Submitting ${urlList.length} URLs to IndexNow...`);

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });

  if (response.status === 200 || response.status === 202) {
    console.log(`IndexNow accepted (${response.status}):`, urlList);
  } else {
    const errText = await response.text();
    console.error(`IndexNow failed (${response.status}):`, errText);
    process.exit(1);
  }
}

pingIndexNow().catch((err) => {
  console.error(err);
  process.exit(1);
});