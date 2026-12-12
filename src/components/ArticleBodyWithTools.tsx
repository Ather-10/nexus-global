"use client";

import { useState } from "react";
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

  return (
    <div>
      {/* Audio Player & Font Size Controls */}
      <ArticleAudioReader
        title={article.title}
        content={article.content}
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
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-600" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Article Prose */}
      <div
        className={`space-y-5 text-zinc-800 dark:text-zinc-200 ${textSizeClass}`}
      >
        {article.content.map((paragraph, idx) => (
          <p
            key={idx}
            className={
              idx === 0
                ? "first-letter:float-left first-letter:mr-3 first-letter:text-4xl first-letter:font-black first-letter:text-red-600"
                : ""
            }
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}