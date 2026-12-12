"use client";

import { useState, useEffect, useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import type { Article } from "@/data/articles";

interface MarketItem {
  symbol: string;
  query: string;
  value: string;
  change: string;
  up: boolean;
}

const DEFAULT_MARKET_PULSE: MarketItem[] = [
  { symbol: "S&P 500", query: "SPY", value: "6,142.80", change: "+0.84%", up: true },
  { symbol: "NASDAQ", query: "QQQ", value: "20,418.15", change: "+1.12%", up: true },
  { symbol: "DOW 30", query: "DIA", value: "44,290.30", change: "+0.41%", up: true },
  { symbol: "GOLD", query: "GLD", value: "$2,685.40", change: "+0.42%", up: true },
  { symbol: "BRENT", query: "USO", value: "$74.20", change: "-0.65%", up: false },
];

const COVERAGE_DESKS = [
  { name: "World", desc: "Diplomacy, summits & global policy" },
  { name: "Tech", desc: "AI governance, chips & cybersecurity" },
  { name: "Business", desc: "Trade corridors, supply chains & finance" },
  { name: "Science", desc: "Grid energy, climate & space research" },
  { name: "Health", desc: "Biotech, public health & medicine" },
  { name: "Sports", desc: "International tournaments & athletics" },
  { name: "Culture", desc: "Design, architecture & global society" },
] as const;

const WORLD_REGIONS = [
  { name: "Americas", bureau: "New York & Washington" },
  { name: "Europe", bureau: "Geneva & London" },
  { name: "Asia-Pacific", bureau: "Tokyo & Singapore" },
  { name: "Middle East & Africa", bureau: "Dubai & Nairobi" },
] as const;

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

export default function NewsPortalClient({
  articles,
}: {
  articles: Article[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const selectedCategory = searchParams.get("category") || "All";
  const selectedRegion = searchParams.get("region") || "All Regions";
  const searchQuery = searchParams.get("q") || "";

  const [marketPulse, setMarketPulse] = useState<MarketItem[]>(DEFAULT_MARKET_PULSE);
  const [isLiveMarket, setIsLiveMarket] = useState<boolean>(false);

  const bookmarkedSlugs = useSyncExternalStore(
    subscribeBookmarks,
    getBookmarksSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    let active = true;
    const apiKey = process.env.NEXT_PUBLIC_FINNHUB_KEY;

    if (!apiKey) return;

    async function fetchLiveMarkets() {
      try {
        const tracked = [
          { symbol: "S&P 500", query: "SPY", prefix: "" },
          { symbol: "NASDAQ", query: "QQQ", prefix: "" },
          { symbol: "DOW 30", query: "DIA", prefix: "" },
          { symbol: "GOLD", query: "GLD", prefix: "$" },
          { symbol: "BRENT", query: "USO", prefix: "$" },
        ];

        const results = await Promise.all(
          tracked.map(async (item) => {
            const res = await fetch(
              `https://finnhub.io/api/v1/quote?symbol=${item.query}&token=${apiKey}`
            );
            const data = await res.json();
            if (!data || typeof data.c !== "number" || data.c === 0) return null;

            const pct = Number(data.dp || 0);
            return {
              symbol: item.symbol,
              query: item.query,
              value: `${item.prefix}${data.c.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}`,
              change: `${pct >= 0 ? "+" : ""}${pct.toFixed(2)}%`,
              up: pct >= 0,
            };
          })
        );

        const valid = results.filter((r): r is MarketItem => r !== null);
        if (active && valid.length > 0) {
          setMarketPulse(valid);
          setIsLiveMarket(true);
        }
      } catch {
        // Keep fallback market values silently if offline or rate-limited
      }
    }

    fetchLiveMarkets();
    const interval = setInterval(fetchLiveMarkets, 60000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const toggleBookmark = (e: React.MouseEvent, slug: string) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = bookmarkedSlugs.includes(slug)
      ? bookmarkedSlugs.filter((item) => item !== slug)
      : [...bookmarkedSlugs, slug];
    localStorage.setItem("nexus_saved_articles", JSON.stringify(updated));
    window.dispatchEvent(new Event("nexus-bookmarks-updated"));
  };

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      const matchesRegion =
        selectedRegion === "All Regions" || article.region === selectedRegion;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.location.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);

      return matchesCategory && matchesRegion && matchesSearch;
    });
  }, [articles, selectedCategory, selectedRegion, searchQuery]);

  const featuredArticle = useMemo(() => {
    return (
      filteredArticles.find((a) => a.featured) || filteredArticles[0] || null
    );
  }, [filteredArticles]);

  const secondaryHeroArticles = useMemo(() => {
    if (!featuredArticle) return [];
    return filteredArticles
      .filter((a) => a.slug !== featuredArticle.slug)
      .slice(0, 2);
  }, [filteredArticles, featuredArticle]);

  const remainingArticles = useMemo(() => {
    if (!featuredArticle) return [];
    const heroSlugs = new Set([
      featuredArticle.slug,
      ...secondaryHeroArticles.map((a) => a.slug),
    ]);
    return filteredArticles.filter((a) => !heroSlugs.has(a.slug));
  }, [filteredArticles, featuredArticle, secondaryHeroArticles]);

  const hasActiveFilter =
    selectedCategory !== "All" ||
    selectedRegion !== "All Regions" ||
    Boolean(searchQuery);

  return (
    <div className="w-full">
      {/* Live Auto-Updating Global Market Pulse Strip */}
      <div className="border-b border-zinc-200 bg-zinc-50/90 py-1.5 text-[11px] dark:border-zinc-800/80 dark:bg-zinc-900/50">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 overflow-x-auto px-3 sm:px-6">
          <div className="flex items-center gap-4 whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-zinc-500">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isLiveMarket ? "animate-pulse bg-emerald-500" : "bg-zinc-400"
                }`}
              />
              Markets:
            </span>
            {marketPulse.map((ticker) => (
              <div key={ticker.symbol} className="flex items-center gap-1">
                <span className="font-bold text-zinc-800 dark:text-zinc-200">
                  {ticker.symbol}
                </span>
                <span className="text-zinc-500">{ticker.value}</span>
                <span
                  className={`font-bold ${
                    ticker.up ? "text-emerald-600" : "text-red-500"
                  }`}
                >
                  {ticker.change}
                </span>
              </div>
            ))}
          </div>
          <span className="hidden shrink-0 font-semibold text-zinc-400 lg:inline">
            {isLiveMarket ? "LIVE FEED • AUTO-UPDATING" : "GLOBAL EDITION"}
          </span>
        </div>
      </div>

      {/* Main Newsroom Content */}
      <main className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 sm:py-8">
        {/* Clean Active Filter Status Bar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
          <div className="flex flex-wrap items-center gap-1.5">
            <span>
              Showing{" "}
              <strong className="text-zinc-900 dark:text-zinc-100">
                {filteredArticles.length}
              </strong>{" "}
              {filteredArticles.length === 1 ? "report" : "reports"} in{" "}
              <strong className="text-red-600">{selectedCategory}</strong>
            </span>
            {selectedRegion !== "All Regions" && (
              <span>• {selectedRegion}</span>
            )}
            {searchQuery && (
              <span>
                • Matching &ldquo;<strong>{searchQuery}</strong>&rdquo;
              </span>
            )}
          </div>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => router.push("/")}
              className="font-bold text-red-600 hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {filteredArticles.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center dark:border-zinc-800">
            <p className="text-sm font-bold sm:text-base">
              No matching articles found
            </p>
            <p className="mt-1 text-xs text-zinc-500">
              Open the menu to adjust your search or region filter.
            </p>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
            >
              Show All Headlines
            </button>
          </div>
        ) : (
          <>
            {/* Section 1: Top Editorial Bento Grid */}
            <section className="mb-10 grid gap-5 sm:gap-6 lg:grid-cols-12">
              {featuredArticle && (
                <Link
                  href={`/news/${featuredArticle.slug}`}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 transition hover:border-red-600/60 dark:border-zinc-800 dark:bg-zinc-900/60 lg:col-span-8"
                >
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={featuredArticle.image}
                      alt={featuredArticle.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                      priority
                    />
                    <span className="absolute left-3 top-3 rounded bg-red-600 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow sm:left-4 sm:top-4 sm:px-2.5 sm:py-1">
                      Lead • {featuredArticle.category}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => toggleBookmark(e, featuredArticle.slug)}
                      aria-label="Bookmark article"
                      className="absolute right-3 top-3 rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs hover:bg-red-600 sm:right-4 sm:top-4 sm:px-2.5 sm:py-1 sm:text-[11px]"
                    >
                      {bookmarkedSlugs.includes(featuredArticle.slug)
                        ? "★ Saved"
                        : "☆ Save"}
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-500 sm:text-xs">
                        <span className="text-red-600">
                          {featuredArticle.region}
                        </span>
                        <span>•</span>
                        <span>{featuredArticle.location}</span>
                      </div>
                      <h1 className="mt-2 text-lg font-extrabold leading-snug group-hover:text-red-600 sm:text-2xl lg:text-3xl">
                        {featuredArticle.title}
                      </h1>
                      <p className="mt-2.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                        {featuredArticle.excerpt}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-zinc-200 pt-3 text-[11px] text-zinc-500 dark:border-zinc-800 sm:mt-6 sm:pt-4 sm:text-xs">
                      <span className="truncate pr-2">
                        By {featuredArticle.author}
                      </span>
                      <span className="shrink-0 font-semibold text-zinc-800 dark:text-zinc-200">
                        {featuredArticle.readTime} →
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              {/* Right Column: Secondary Top Dispatches */}
              <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-4">
                {secondaryHeroArticles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/news/${article.slug}`}
                    className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition hover:border-red-600/60 dark:border-zinc-800 dark:bg-zinc-900/40"
                  >
                    <div className="relative aspect-video w-full overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <button
                        type="button"
                        onClick={(e) => toggleBookmark(e, article.slug)}
                        aria-label="Bookmark article"
                        className="absolute right-3 top-3 rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs hover:bg-red-600"
                      >
                        {bookmarkedSlugs.includes(article.slug)
                          ? "★ Saved"
                          : "☆ Save"}
                      </button>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-red-600">
                          {article.category} • {article.region}
                        </div>
                        <h2 className="mt-1.5 text-sm font-bold leading-snug group-hover:text-red-600 sm:text-base">
                          {article.title}
                        </h2>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
                        <span>{article.location}</span>
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Section 2: Remaining Stories Grid */}
            {remainingArticles.length > 0 && (
              <section className="mb-10">
                <div className="mb-4 flex items-center gap-3">
                  <h2 className="text-xs font-black uppercase tracking-wider sm:text-sm">
                    Latest Global Dispatches
                  </h2>
                  <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {remainingArticles.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/news/${article.slug}`}
                      className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/40"
                    >
                      <div className="relative aspect-video w-full overflow-hidden">
                        <Image
                          src={article.image}
                          alt={article.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                        <button
                          type="button"
                          onClick={(e) => toggleBookmark(e, article.slug)}
                          aria-label="Bookmark article"
                          className="absolute right-3 top-3 rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-xs hover:bg-red-600"
                        >
                          {bookmarkedSlugs.includes(article.slug)
                            ? "★ Saved"
                            : "☆ Save"}
                        </button>
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider">
                            <span className="text-red-600">
                              {article.category}
                            </span>
                            <span className="text-zinc-400">•</span>
                            <span className="text-zinc-500">
                              {article.region}
                            </span>
                          </div>
                          <h3 className="mt-1.5 text-sm font-bold leading-snug group-hover:text-red-600 sm:text-base">
                            {article.title}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                            {article.excerpt}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-[11px] text-zinc-500 dark:border-zinc-800">
                          <span>{article.location}</span>
                          <span>{article.readTime}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Section 3: Trending Global Wire */}
            <section className="mb-10 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-600" />
                  <h2 className="text-xs font-black uppercase tracking-wider sm:text-sm">
                    Trending Worldwide Wire
                  </h2>
                </div>
                <span className="text-[11px] font-medium text-zinc-500">
                  Most Read Reports
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {articles.slice(0, 3).map((item, idx) => (
                  <Link
                    key={item.slug}
                    href={`/news/${item.slug}`}
                    className="group flex items-start gap-3 rounded-xl border border-zinc-200/80 bg-white p-3.5 transition hover:border-red-600 dark:border-zinc-800 dark:bg-zinc-950"
                  >
                    <span className="text-xl font-black text-zinc-300 group-hover:text-red-600 dark:text-zinc-700">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-red-600">
                        {item.category} • {item.location}
                      </div>
                      <h3 className="mt-1 line-clamp-2 text-xs font-bold leading-snug group-hover:text-red-600 sm:text-sm">
                        {item.title}
                      </h3>
                      <span className="mt-1.5 block text-[11px] text-zinc-500">
                        {item.readTime}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Section 4: Explore All 7 Global Coverage Desks */}
            <section className="mb-10">
              <div className="mb-4 flex items-center gap-3">
                <h2 className="text-xs font-black uppercase tracking-wider sm:text-sm">
                  Global Coverage Desks
                </h2>
                <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {COVERAGE_DESKS.map((desk) => {
                  const count = articles.filter(
                    (a) => a.category === desk.name
                  ).length;
                  return (
                    <Link
                      key={desk.name}
                      href={`/?category=${desk.name}`}
                      className="group rounded-xl border border-zinc-200 bg-white p-3.5 transition hover:border-red-600 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-red-600">
                          {desk.name}
                        </span>
                        <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                          {count}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-500 sm:text-xs">
                        {desk.desc}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </section>

            {/* Section 5: World Regional Bureaus */}
            <section>
              <div className="mb-4 flex items-center gap-3">
                <h2 className="text-xs font-black uppercase tracking-wider sm:text-sm">
                  World Regional Bureaus
                </h2>
                <div className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {WORLD_REGIONS.map((reg) => (
                  <Link
                    key={reg.name}
                    href={`/?region=${encodeURIComponent(reg.name)}`}
                    className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3.5 transition hover:border-red-600 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-4"
                  >
                    <div className="text-xs font-extrabold text-zinc-900 dark:text-zinc-100">
                      {reg.name}
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-500">
                      {reg.bureau}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}