import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ARTICLES } from "@/data/articles";
import ArticleBodyWithTools from "@/components/ArticleBodyWithTools";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexus-global.chatherusman05.workers.dev";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function toAbsoluteUrl(pathOrUrl?: string): string {
  if (!pathOrUrl) return `${BASE_URL}/images/og-default.jpg`;
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  return `${BASE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

function parseAuthors(authorString: string): string[] {
  return authorString
    .split(/,|&|\band\b/i)
    .map((name) => name.trim())
    .filter(Boolean);
}

function extractFaqPairs(content: string[]) {
  const pairs: { question: string; answer: string }[] = [];

  for (let i = 0; i < content.length - 1; i++) {
    const current = content[i].trim();
    const next = content[i + 1].trim();

    if (current.startsWith("Q:") && next.startsWith("A:")) {
      const question = current.replace(/^Q:\s*/, "").trim();
      const answer = next.replace(/^A:\s*/, "").trim();

      if (question && answer) {
        pairs.push({ question, answer });
      }
    }
  }

  return pairs;
}

function safeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  const articleUrl = `${BASE_URL}/news/${article.slug}`;
  const absoluteImage = toAbsoluteUrl(article.image);
  const authors = parseAuthors(article.author);
  const isoPublished = new Date(article.publishedAt).toISOString();

  return {
    title: article.title,
    description: article.excerpt,
    authors: authors.map((name) => ({ name, url: `${BASE_URL}/about#masthead` })),
    alternates: {
      canonical: articleUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: articleUrl,
      siteName: "NEXUS GLOBAL",
      title: article.title,
      description: article.excerpt,
      publishedTime: isoPublished,
      modifiedTime: isoPublished,
      section: article.category,
      authors,
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 675,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@NexusGlobalDail",
      creator: "@NexusGlobalDail",
      title: article.title,
      description: article.excerpt,
      images: [absoluteImage],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) notFound();

  const sameCategory = ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category === article.category
  );
  const otherArticles = ARTICLES.filter(
    (a) => a.slug !== article.slug && a.category !== article.category
  );
  const relatedArticles = [...sameCategory, ...otherArticles].slice(0, 4);

  const articleUrl = `${BASE_URL}/news/${article.slug}`;
  const absoluteImage = toAbsoluteUrl(article.image);
  const isoPublished = new Date(article.publishedAt).toISOString();
  const authors = parseAuthors(article.author);
  const faqPairs = extractFaqPairs(article.content);

  const newsArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    headline: article.title,
    description: article.excerpt,
    image: [absoluteImage],
    datePublished: isoPublished,
    dateModified: isoPublished,
    author: authors.map((name) => ({
      "@type": "Person",
      name,
      url: `${BASE_URL}/about#masthead`,
    })),
    publisher: {
      "@type": "Organization",
      name: "NEXUS GLOBAL",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/icon.svg`,
      },
    },
    articleSection: article.category,
    inLanguage: "en",
    isAccessibleForFree: true,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: article.category,
        item: `${BASE_URL}/?category=${encodeURIComponent(article.category)}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  const faqJsonLd =
    faqPairs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqPairs.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: {
              "@type": "Answer",
              text: answer,
            },
          })),
        }
      : null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(newsArticleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
        />
      )}

      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs text-zinc-500"
      >
        <Link href="/" className="font-semibold hover:text-red-600">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-red-600">{article.category}</span>
        <span>/</span>
        <span>{article.region}</span>
      </nav>

      {/* Two-Column Editorial Grid */}
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Main Article Column (8 cols) */}
        <article className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider">
            <span className="rounded bg-red-600 px-2.5 py-0.5 text-white">
              {article.category}
            </span>
            <span className="text-zinc-500">{article.region}</span>
            <span className="text-zinc-400">•</span>
            <span className="text-zinc-500">{article.readTime}</span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
            {article.excerpt}
          </p>

          {/* Author & Timestamp Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-y border-zinc-200 py-3 text-xs text-zinc-500 dark:border-zinc-800">
            <div>
              By{" "}
              <Link
                href="/about#masthead"
                className="font-bold text-zinc-900 hover:text-red-600 dark:text-zinc-100"
              >
                {article.author}
              </Link>{" "}
              • <span className="uppercase">{article.location}</span>
            </div>
            <time dateTime={isoPublished}>
              Published{" "}
              {new Date(article.publishedAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </time>
          </div>

          {/* Lead Image */}
          <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <Image
              src={article.image}
              alt={article.title}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Interactive Audio Player, Report Dossier & Rich Body */}
          <ArticleBodyWithTools article={article} />

          {/* Bottom Back Link */}
          <div className="mt-10 border-t border-zinc-200 pt-6 dark:border-zinc-800">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-red-600 dark:hover:text-white"
            >
              ← Back to All Global Headlines
            </Link>
          </div>
        </article>

        {/* Right Sticky Aside Sidebar (4 cols) */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-8">
            {/* Related News Widget */}
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
                <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900 dark:text-white">
                  Related Global Coverage
                </h2>
                <span className="h-2 w-2 rounded-full bg-red-600" />
              </div>

              <div className="mt-4 space-y-4">
                {relatedArticles.map((rel, index) => (
                  <Link
                    key={rel.slug}
                    href={`/news/${rel.slug}`}
                    className="group flex items-start gap-3.5 border-b border-zinc-200/70 pb-4 last:border-none last:pb-0 dark:border-zinc-800/70"
                  >
                    <span className="text-lg font-black text-zinc-300 group-hover:text-red-600 dark:text-zinc-700">
                      0{index + 1}
                    </span>
                    <div className="flex-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-red-600">
                        {rel.category} • {rel.region}
                      </div>
                      <h3 className="mt-1 text-sm font-bold leading-snug text-zinc-900 group-hover:text-red-600 dark:text-zinc-100">
                        {rel.title}
                      </h3>
                      <span className="mt-1 block text-[11px] text-zinc-500">
                        {rel.readTime}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Editorial Briefing Box */}
            <div className="rounded-2xl bg-zinc-900 p-6 text-white dark:border dark:border-zinc-800">
              <span className="rounded bg-red-600 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                Daily Dispatch
              </span>
              <h3 className="mt-3 text-lg font-extrabold leading-snug">
                Global Intelligence in 5 Minutes
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                Verified dispatches from our correspondents in Geneva, Tokyo,
                Dubai, New York, and London—updated every day.
              </p>
              <Link
                href="/about"
                className="mt-4 inline-block w-full rounded-lg bg-white py-2 text-center text-xs font-bold text-zinc-900 transition hover:bg-red-600 hover:text-white"
              >
                Editorial Standards &amp; Masthead
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
