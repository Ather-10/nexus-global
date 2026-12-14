import type { MetadataRoute } from "next";
import { ARTICLES } from "@/data/articles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://nexus-global.chatherusman05.workers.dev"; // Replace with your custom domain when live

  const articleUrls = ARTICLES.map((article) => ({
    url: `${baseUrl}/news/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 1.0,
    },
    { url: `${baseUrl}/about`,
     lastModified: new Date(), 
     changeFrequency: "monthly", 
     priority: 0.6 
    },
    ...articleUrls,
  ];
}