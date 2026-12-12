import { Suspense } from "react";
import { ARTICLES } from "@/data/articles";
import NewsPortalClient from "@/components/NewsPortalClient";

export default function HomePage() {
  const sortedArticles = [...ARTICLES].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-zinc-500">
          Loading global headlines...
        </div>
      }
    >
      <NewsPortalClient articles={sortedArticles} />
    </Suspense>
  );
}