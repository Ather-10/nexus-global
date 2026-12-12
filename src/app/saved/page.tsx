"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { ARTICLES } from "@/data/articles";

const EMPTY_SLUGS: string[] = [];
let cachedRaw: string | null = null;
let cachedParsed: string[] = EMPTY_SLUGS;

function subscribeBookmarks(callback: () => void) {
  window.addEventListener("nexus-bookmarks-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("nexus-bookmarks-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getBookmarksSnapshot(): string[] {
  const raw = localStorage.getItem("nexus_saved_articles");
  if (raw === cachedRaw) return cachedParsed;
  cachedRaw = raw;
  try {
    cachedParsed = raw ? (JSON.parse(raw) as string[]) : EMPTY_SLUGS;
  } catch {
    cachedParsed = EMPTY_SLUGS;
  }
  return cachedParsed;
}

function getServerSnapshot(): string[] {
  return EMPTY_SLUGS;
}

export default function SavedArticlesPage() {
  const savedSlugs = useSyncExternalStore(
    subscribeBookmarks,
    getBookmarksSnapshot,
    getServerSnapshot
  );

  const savedArticles = useMemo(() => {
    return ARTICLES.filter((article) => savedSlugs.includes(article.slug));
  }, [savedSlugs]);

  const removeBookmark = (slug: string) => {
    const updated = savedSlugs.filter((item) => item !== slug);
    localStorage.setItem("nexus_saved_articles", JSON.stringify(updated));
    window.dispatchEvent(new Event("nexus-bookmarks-updated"));
  };

  const clearAllBookmarks = () => {
    localStorage.setItem("nexus_saved_articles", JSON.stringify([]));
    window.dispatchEvent(new Event("nexus-bookmarks-updated"));
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-3 py-6 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4 dark:border-zinc-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-600">
            <span>Personal Reading List</span>
          </div>
          <h1 className="mt-1 text-xl font-black tracking-tight sm:text-3xl">
            Saved Stories ({savedArticles.length})
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          {savedArticles.length > 0 && (
            <button
              type="button"
              onClick={clearAllBookmarks}
              className="rounded-lg border border-zinc-200 px-3 py-2 text-xs font-bold text-zinc-600 hover:border-red-600 hover:text-red-600 dark:border-zinc-800 dark:text-zinc-400"
            >
              Clear All
            </button>
          )}

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-red-700"
          >
            <span>← Back to Home</span>
          </Link>
        </div>
      </div>

      {savedArticles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center dark:border-zinc-800 sm:p-14">
          <p className="text-base font-extrabold sm:text-lg">
            Your reading list is empty
          </p>
          <p className="mx-auto mt-1.5 max-w-md text-xs text-zinc-500 sm:text-sm">
            Tap the <strong>☆ Save</strong> button on any global news report to
            bookmark it here for later reading.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-red-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-red-600 dark:hover:text-white"
          >
            ← Browse Latest Headlines
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {savedArticles.map((article) => (
            <div
              key={article.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/40"
            >
              <Link
                href={`/news/${article.slug}`}
                className="relative aspect-video w-full overflow-hidden"
              >
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                    <span className="text-red-600">
                      {article.category} • {article.region}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeBookmark(article.slug)}
                      className="rounded bg-zinc-100 px-2 py-0.5 text-zinc-600 hover:bg-red-600 hover:text-white dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      ✕ Remove
                    </button>
                  </div>

                  <Link href={`/news/${article.slug}`}>
                    <h2 className="mt-2 text-sm font-bold leading-snug group-hover:text-red-600 sm:text-base">
                      {article.title}
                    </h2>
                  </Link>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-[11px] text-zinc-500 dark:border-zinc-800">
                  <span>{article.location}</span>
                  <Link
                    href={`/news/${article.slug}`}
                    className="font-bold text-red-600 hover:underline"
                  >
                    Read Report →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}