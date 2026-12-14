"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/data/articles";
import ArticleAudioReader from "./ArticleAudioReader";

export default function ArticleBodyWithTools({ article }: { article: Article }) {
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");

  const textSizeClass =
    fontSize === "sm"
      ? "text-sm leading-relaxed"
      : fontSize === "lg"
      ? "text-lg leading-loose"
      : "text-base leading-relaxed";

  // Clean content array for TTS audio reader so raw [IMAGE:] or [BUTTON:] tags are skipped
  const cleanAudioContent = useMemo(
    () =>
      article.content
        .filter(
          (block) =>
            !block.trim().startsWith("[IMAGE:") &&
            !block.trim().startsWith("[BUTTON:")
        )
        .map((block) =>
          block
            .replace(/^##\s+/, "")
            .replace(/^###\s+/, "")
            .replace(/^-\s+/, "")
        ),
    [article.content]
  );

  return (
    <div>
      {/* Audio Player & Font Size Controls */}
      <ArticleAudioReader
        title={article.title}
        content={cleanAudioContent}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
      />

      {/* Wikipedia-Style Editorial Fact Box */}
      <aside className="mb-6 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs dark:border-zinc-800 dark:bg-zinc-900/70">
        <div className="mb-2 border-b border-zinc-200 pb-2 font-extrabold uppercase tracking-wider text-zinc-900 dark:border-zinc-800 dark:text-white">
          Report Dossier & Metadata
        </div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
          <div>
            <dt className="text-zinc-500">Desk / Category</dt>
            <dd className="font-bold text-red-600">{article.category}</dd>
          </div>
          <div>
            <dt className="text-zinc-500">Region</dt>
            <dd className="font-semibold">{article.region}</dd>
          </div>
          <div>
            <dt className="text-zinc-500">Dateline</dt>
            <dd className="font-semibold">{article.location}</dd>
          </div>
          <div>
            <dt className="text-zinc-500">Reading Time</dt>
            <dd className="font-semibold">{article.readTime}</dd>
          </div>
        </dl>
      </aside>

      {/* Executive Key Takeaways */}
      <div className="mb-7 rounded-xl border-l-4 border-red-600 bg-zinc-50 p-4 sm:p-5 dark:bg-zinc-900/60">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-red-600">
          Key Briefing Takeaways
        </h2>
        <ul className="mt-2.5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
          {article.takeaways.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Rich Editorial Article Body */}
      <div
        className={`space-y-4 text-zinc-800 dark:text-zinc-200 ${textSizeClass}`}
      >
        {article.content.map((block, idx) => {
          const trimmed = block.trim();

          // 1. Section Heading (##)
          if (trimmed.startsWith("## ")) {
            return (
              <h2
                key={idx}
                className="mt-9 mb-3 border-l-4 border-red-600 pl-3.5 text-xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-2xl"
              >
                {trimmed.replace("## ", "")}
              </h2>
            );
          }

          // 2. Subheading (###)
          if (trimmed.startsWith("### ")) {
            return (
              <h3
                key={idx}
                className="mt-6 mb-2 text-lg font-bold text-zinc-900 dark:text-zinc-100"
              >
                {trimmed.replace("### ", "")}
              </h3>
            );
          }

          // 3. Inline Image ([IMAGE: url | caption])
          if (trimmed.startsWith("[IMAGE:") && trimmed.endsWith("]")) {
            const inner = trimmed.slice(7, -1);
            const [rawUrl, rawCaption] = inner.split("|").map((s) => s.trim());
            return (
              <figure
                key={idx}
                className="my-7 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50"
              >
                <Image
                  src={rawUrl}
                  alt={rawCaption || article.title}
                  loading="lazy"
                  width={1200}
                  height={675}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="aspect-video w-full object-cover"
                />
                {rawCaption && (
                  <figcaption className="px-4 py-2.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {rawCaption}
                  </figcaption>
                )}
              </figure>
            );
          }

          // 4. CTA Button ([BUTTON: label | href])
          if (trimmed.startsWith("[BUTTON:") && trimmed.endsWith("]")) {
            const inner = trimmed.slice(8, -1);
            const [label, href] = inner.split("|").map((s) => s.trim());
            const targetHref = href || "/";
            const isExternal = targetHref.startsWith("http");

            return (
              <div key={idx} className="my-6">
                {isExternal ? (
                  <a
                    href={targetHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:bg-zinc-900 dark:hover:bg-white dark:hover:text-zinc-900"
                  >
                    {label} →
                  </a>
                ) : (
                  <Link
                    href={targetHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm transition hover:bg-zinc-900 dark:hover:bg-white dark:hover:text-zinc-900"
                  >
                    {label} →
                  </Link>
                )}
              </div>
            );
          }

          // 5. Bullet Point (- )
          if (trimmed.startsWith("- ")) {
            return (
              <div
                key={idx}
                className="my-1.5 flex items-start gap-3 pl-1 text-zinc-700 dark:text-zinc-300"
              >
                <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red-600" />
                <span>{trimmed.replace("- ", "")}</span>
              </div>
            );
          }

          // 6. Q&A Question (Q: )
          if (trimmed.startsWith("Q: ")) {
            return (
              <div
                key={idx}
                className="mt-5 rounded-t-xl border-x border-t border-zinc-200 bg-zinc-50 px-4 pt-3.5 pb-1 text-sm font-extrabold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-white"
              >
                {trimmed}
              </div>
            );
          }

          // 7. Q&A Answer (A: )
          if (trimmed.startsWith("A: ")) {
            return (
              <div
                key={idx}
                className="mb-3 rounded-b-xl border-x border-b border-zinc-200 bg-zinc-50/50 px-4 pt-1 pb-3.5 text-sm leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-300"
              >
                {trimmed}
              </div>
            );
          }

          // 8. Standard Editorial Paragraph (with Drop Cap on paragraph 0)
          return (
            <p
              key={idx}
              className={
                idx === 0
                  ? "first-letter:float-left first-letter:mr-3 first-letter:text-4xl first-letter:font-black first-letter:text-red-600"
                  : ""
              }
            >
              {block}
            </p>
          );
        })}
      </div>
    </div>
  );
}