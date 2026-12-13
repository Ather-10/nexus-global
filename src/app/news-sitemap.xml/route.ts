import { ARTICLES } from "@/data/articles";

export const dynamic = "force-static";

const BASE_URL = "https://nexus-global.chatherusman05.workers.dev";
const PUBLICATION_NAME = "NEXUS GLOBAL";
const FORTY_EIGHT_HOURS_MS = 48 * 60 * 60 * 1000;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const cutoffTime = Date.now() - FORTY_EIGHT_HOURS_MS;

  const recentArticles = ARTICLES.filter((article) => {
    const publishedTime = new Date(article.publishedAt).getTime();
    return !Number.isNaN(publishedTime) && publishedTime >= cutoffTime;
  })
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, 1000);

  const urlEntries = recentArticles
    .map((article) => {
      const articleUrl = `${BASE_URL}/news/${article.slug}`;
      const publicationDate = new Date(article.publishedAt).toISOString();

      return `  <url>
    <loc>${escapeXml(articleUrl)}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(PUBLICATION_NAME)}</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${publicationDate}</news:publication_date>
      <news:title>${escapeXml(article.title)}</news:title>
    </news:news>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urlEntries}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}