"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ARTICLES } from "@/data/articles";

const CATEGORIES = [
  "All",
  "World",
  "Tech",
  "Business",
  "Science",
  "Health",
  "Sports",
  "Culture",
  "Entertainment",
] as const;

const REGIONS = [
  "All Regions",
  "Americas",
  "Europe",
  "Asia-Pacific",
  "Middle East & Africa",
] as const;

function HeaderControls() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get("category") || "All";
  const currentRegion = searchParams.get("region") || "All Regions";
  const currentQuery = searchParams.get("q") || "";

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState(currentQuery);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const syncCount = () => {
      try {
        const saved = JSON.parse(
          localStorage.getItem("nexus_saved_articles") || "[]"
        );
        setSavedCount(Array.isArray(saved) ? saved.length : 0);
      } catch {
        setSavedCount(0);
      }
    };
    syncCount();
    window.addEventListener("nexus-bookmarks-updated", syncCount);
    window.addEventListener("storage", syncCount);
    return () => {
      window.removeEventListener("nexus-bookmarks-updated", syncCount);
      window.removeEventListener("storage", syncCount);
    };
  }, [pathname]);

  const updateFilters = (params: {
    category?: string;
    region?: string;
    q?: string;
  }) => {
    const next = new URLSearchParams(searchParams.toString());

    const cat = params.category ?? currentCategory;
    const reg = params.region ?? currentRegion;
    const query = params.q ?? searchInput;

    if (cat && cat !== "All") next.set("category", cat);
    else next.delete("category");

    if (reg && reg !== "All Regions") next.set("region", reg);
    else next.delete("region");

    if (query.trim()) next.set("q", query.trim());
    else next.delete("q");

    const qs = next.toString();
    router.push(qs ? `/?${qs}` : "/");
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFilters({ q: searchInput });
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Breaking News Marquee Ticker */}
      <div className="overflow-hidden bg-red-600 py-1.5 text-[11px] font-medium text-white sm:text-xs">
        <div className="mx-auto flex max-w-7xl items-center gap-2.5 px-3 sm:px-6">
          <span className="shrink-0 rounded bg-white px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-red-600 sm:px-2 sm:text-[10px]">
            Breaking
          </span>
          <div className="flex-1 overflow-hidden whitespace-nowrap">
            <div
                  className="animate-marquee gap-8 hover:[animation-play-state:paused]"
                  style={{ animationDuration: `${Math.max(25, ARTICLES.length * 8.5)}s` }}
                >
              {[...ARTICLES, ...ARTICLES].map((item, idx) => (
                <Link
                  key={`${item.slug}-${idx}`}
                  href={`/news/${item.slug}`}
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <span className="opacity-80">[{item.region}]</span>
                  <span>{item.title}</span>
                  <span className="mx-2 opacity-50">•</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Single Unified Sticky Main Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/95 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/95">
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div className="flex h-14 items-center justify-between gap-2 sm:h-16">
            {/* Left: Hamburger Button + Brand Logo */}
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Menu"
                className="shrink-0 rounded-lg border border-zinc-200 p-1.5 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900 md:hidden"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              <Link
                href="/"
                onClick={() => setSearchInput("")}
                className="flex items-center gap-2 whitespace-nowrap"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-red-600 text-sm font-black text-white sm:h-8 sm:w-8 sm:rounded-lg sm:text-base">
                  N
                </span>
                <span className="text-sm font-black tracking-tight sm:text-xl">
                  NEXUS <span className="text-red-600">GLOBAL</span>
                </span>
              </Link>
            </div>

            {/* Desktop Search, Region, Home & Saved Links */}
            <div className="hidden flex-1 items-center justify-end gap-2.5 md:flex">
              <form onSubmit={handleSearchSubmit} className="relative w-52 lg:w-64">
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    updateFilters({ q: e.target.value });
                  }}
                  placeholder="Search global news..."
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs outline-none focus:border-red-600 dark:border-zinc-800 dark:bg-zinc-900"
                />
              </form>

              <select
                value={currentRegion}
                onChange={(e) => updateFilters({ region: e.target.value })}
                aria-label="World Region"
                className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-semibold outline-none focus:border-red-600 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>

              <Link
                href="/"
                onClick={() => setSearchInput("")}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  pathname === "/"
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "border border-zinc-200 text-zinc-700 hover:border-red-600 dark:border-zinc-800 dark:text-zinc-300"
                }`}
              >
                Live
              </Link>

              <Link
                href="/saved"
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  pathname === "/saved"
                    ? "bg-red-600 text-white"
                    : "border border-zinc-200 text-zinc-700 hover:border-red-600 dark:border-zinc-800 dark:text-zinc-300"
                }`}
              >
                ★ Saved ({savedCount})
              </Link>
            </div>

            {/* Mobile Right Control: Clean Single Home Button (Saved is inside Hamburger Drawer) */}
            <div className="flex shrink-0 items-center md:hidden">
              <Link
                href="/"
                onClick={() => setSearchInput("")}
                aria-label="Live"
                className={`rounded-md px-2.5 py-1.5 text-[11px] font-bold transition ${
                  pathname === "/"
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "border border-zinc-200 text-zinc-700 dark:border-zinc-800 dark:text-zinc-200"
                }`}
              >
                Live
              </Link>
            </div>
          </div>

          {/* Desktop Category Strip */}
          <nav className="hidden items-center gap-1 overflow-x-auto border-t border-zinc-100 py-2 dark:border-zinc-900 md:flex">
            {CATEGORIES.map((category) => {
              const active = pathname === "/" && currentCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => updateFilters({ category })}
                  className={`rounded-md px-3 py-1 text-xs font-bold uppercase tracking-wider transition ${
                    active
                      ? "bg-red-600 text-white"
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-red-600 dark:text-zinc-400 dark:hover:bg-zinc-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile Hamburger Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col overflow-y-auto bg-white p-4 shadow-2xl dark:bg-zinc-950">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
              <span className="text-sm font-black tracking-tight">
                NEXUS <span className="text-red-600">GLOBAL</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
              >
                ✕
              </button>
            </div>

            {/* Quick Navigation Links */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Link
                href="/"
                onClick={() => {
                  setSearchInput("");
                  setMobileMenuOpen(false);
                }}
                className="rounded-lg bg-zinc-900 py-2 text-center text-xs font-bold text-white dark:bg-zinc-100 dark:text-zinc-900"
              >
                Live Feed
              </Link>
              <Link
                href="/saved"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-red-600 py-2 text-center text-xs font-bold text-white"
              >
                ★ Saved ({savedCount})
              </Link>
            </div>

            {/* Mobile Search */}
            <form onSubmit={handleSearchSubmit} className="mt-4">
              <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                Search Stories
              </label>
              <input
                type="search"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  updateFilters({ q: e.target.value });
                }}
                placeholder="Keywords, country..."
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-xs outline-none focus:border-red-600 dark:border-zinc-800 dark:bg-zinc-900"
              />
            </form>

            {/* Mobile Region Filter */}
            <div className="mt-4">
              <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                World Region
              </label>
              <select
                value={currentRegion}
                onChange={(e) => {
                  updateFilters({ region: e.target.value });
                  setMobileMenuOpen(false);
                }}
                className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-xs font-semibold outline-none dark:border-zinc-800 dark:bg-zinc-900"
              >
                {REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>

            {/* Mobile Category Navigation */}
            <div className="mt-5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                Categories
              </p>
              <div className="mt-2 flex flex-col gap-1">
                {CATEGORIES.map((category) => {
                  const active = pathname === "/" && currentCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        updateFilters({ category });
                        setMobileMenuOpen(false);
                      }}
                      className={`rounded-lg px-3 py-2 text-left text-xs font-bold uppercase tracking-wider ${
                        active
                          ? "bg-red-600 text-white"
                          : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

export default function SiteHeader() {
  return (
    <Suspense
      fallback={
        <header className="h-14 border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950" />
      }
    >
      <HeaderControls />
    </Suspense>
  );
}