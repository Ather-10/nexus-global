import type { Metadata } from "next";
import Link from "next/link";

const BASE_URL = "https://nexus-global.chatherusman05.workers.dev";

export const metadata: Metadata = {
  title: "About NEXUS GLOBAL — Editorial Standards, Fact-Checking Policy & Masthead",
  description:
    "Learn about NEXUS GLOBAL's independent newsroom mission, multi-source verification workflow, corrections policy, and global editorial desk.",
  alternates: {
    canonical: `${BASE_URL}/about`,
  },
  openGraph: {
    title: "About NEXUS GLOBAL — Editorial Standards & Masthead",
    description:
      "Independent global reporting, multi-source verification protocols, and editorial transparency at NEXUS GLOBAL.",
    url: `${BASE_URL}/about`,
    siteName: "NEXUS GLOBAL",
    type: "website",
  },
};

const EDITORIAL_TEAM = [
  {
    name: "Elena Rostova",
    role: "Senior Culture, Media & European Affairs Correspondent",
    beat: "Global Culture, Diplomacy & Transatlantic Policy",
    location: "Geneva & Los Angeles",
    bio: "Elena Rostova covers international cultural shifts, entertainment history, and European diplomatic developments. Prior to joining NEXUS GLOBAL, she reported on cross-border media policy and multilateral summits across Geneva, Brussels, and Los Angeles.",
  },
  {
    name: "Marcus Vance",
    role: "Chief Geopolitics & Macroeconomic Editor",
    beat: "G20 Summits, Sovereign Debt & Trade Corridors",
    location: "New York, United States",
    bio: "Marcus Vance leads NEXUS GLOBAL's macroeconomic and diplomatic desk, analyzing G20 monetary coordination, supply-chain realignments, and international security frameworks.",
  },
  {
    name: "Tariq Al-Mansoor",
    role: "Middle East Energy & Maritime Security Analyst",
    beat: "Energy Markets, OPEC+ & Strait of Hormuz Transit",
    location: "Dubai, United Arab Emirates",
    bio: "Tariq Al-Mansoor specializes in Gulf energy infrastructure, maritime freight corridors, and sovereign wealth investment strategies across the Middle East and North Africa.",
  },
  {
    name: "Kenji Takahashi",
    role: "Asia-Pacific Technology & Climate Infrastructure Reporter",
    beat: "Grid Storage, Semiconductors & Frontier AI Governance",
    location: "Tokyo, Japan",
    bio: "Kenji Takahashi reports on battery manufacturing breakthroughs, semiconductor supply chains, and AI safety standards across Tokyo, Seoul, and Taipei.",
  },
];

export default function AboutPage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: "NEXUS GLOBAL",
    url: BASE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}/icon.svg`,
    },
    description:
      "Independent digital intelligence and global news publication delivering verified reporting across geopolitics, markets, technology, climate, and culture.",
    publishingPrinciples: `${BASE_URL}/about#editorial-standards`,
    correctionsPolicy: `${BASE_URL}/about#corrections-policy`,
    verificationFactCheckingPolicy: `${BASE_URL}/about#fact-checking-policy`,
    foundingDate: "2026",
    knowsLanguage: "en",
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs text-zinc-500"
      >
        <Link href="/" className="font-semibold hover:text-red-600">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-red-600">About & Editorial Policy</span>
      </nav>

      {/* Hero Header */}
      <header className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <span className="rounded bg-red-600 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
          Publisher Transparency & Governance
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
          About NEXUS GLOBAL
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
          NEXUS GLOBAL is an independent digital newsroom delivering fast,
          context-rich reporting on world affairs, financial markets,
          frontier technology, climate science, and global culture. Our mission
          is to separate verified primary facts from speculation during rapidly
          developing news cycles.
        </p>
      </header>

      {/* Core Policy Grid */}
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {/* Editorial Standards */}
        <section
          id="editorial-standards"
          className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-6 dark:border-zinc-800 dark:bg-zinc-900/40"
        >
          <div className="text-xs font-black uppercase tracking-wider text-red-600">
            01 • Independence & Ethics
          </div>
          <h2 className="mt-2 text-xl font-extrabold">Editorial Standards</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Every dispatch published on NEXUS GLOBAL is produced independently
            without political, corporate, or advertiser influence. News analysis
            and market commentary are clearly distinguished from straight factual
            reporting, and headlines are written to reflect verified events
            accurately without sensationalism or clickbait.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li>• Strict separation between newsroom reporting and commercial partnerships</li>
            <li>• Transparent bylines, datelines, and UTC publication timestamps on every report</li>
            <li>• Contextual background so readers understand why breaking events matter</li>
          </ul>
        </section>

        {/* Fact-Checking Policy */}
        <section
          id="fact-checking-policy"
          className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-6 dark:border-zinc-800 dark:bg-zinc-900/40"
        >
          <div className="text-xs font-black uppercase tracking-wider text-red-600">
            02 • Verification Workflow
          </div>
          <h2 className="mt-2 text-xl font-extrabold">Fact-Checking Policy</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Before publication, claims, statistics, and breaking developments
            undergo a multi-step verification review prioritizing primary
            documentation—including official government releases, central bank
            filings, peer-reviewed research, and on-the-record statements.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li>• Cross-referencing breaking wires against at least two independent primary sources</li>
            <li>• Explicit attribution for all economic figures, scientific studies, and official quotes</li>
            <li>• Clear labeling of developing stories when details remain under active investigation</li>
          </ul>
        </section>
      </div>

      {/* Corrections & Ownership Bar */}
      <section
        id="corrections-policy"
        className="mt-8 rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800"
      >
        <div className="text-xs font-black uppercase tracking-wider text-red-600">
          03 • Accountability & Corrections
        </div>
        <h2 className="mt-2 text-xl font-extrabold">
          Corrections Policy & Newsroom Contact
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          Accuracy is non-negotiable. When a factual error, typographical
          inaccuracy, or outdated figure is identified in any published report,
          our editorial desk updates the article promptly and appends a dated
          correction note explaining what was changed and why.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-4 text-xs text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          <div>
            <span className="font-bold text-zinc-900 dark:text-zinc-100">
              Editorial Desk & Corrections:
            </span>{" "}
            editorial@nexusglobaldaily.com
          </div>
          <div>
            <span className="font-bold text-zinc-900 dark:text-zinc-100">
              Newsroom Operations:
            </span>{" "}
            NEXUS GLOBAL Digital Media Group
          </div>
        </div>
      </section>

      {/* Editorial Masthead & Author Profiles */}
      <section id="masthead" className="mt-12">
        <div className="flex items-center justify-between border-b border-zinc-200 pb-4 dark:border-zinc-800">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-red-600">
              Editorial Masthead
            </span>
            <h2 className="mt-1 text-2xl font-extrabold">
              Correspondents & Desk Editors
            </h2>
          </div>
        </div>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {EDITORIAL_TEAM.map((member) => (
            <div
              key={member.name}
              className="rounded-2xl border border-zinc-200 p-6 transition hover:border-red-600/50 dark:border-zinc-800"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-extrabold text-zinc-900 dark:text-zinc-100">
                  {member.name}
                </h3>
                <span className="rounded bg-zinc-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                  {member.location}
                </span>
              </div>
              <p className="mt-1 text-xs font-bold text-red-600">
                {member.role}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {member.bio}
              </p>
              <div className="mt-4 border-t border-zinc-100 pt-3 text-[11px] font-semibold text-zinc-500 dark:border-zinc-800/80">
                Coverage Beat: {member.beat}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Back to Headlines */}
      <div className="mt-12 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-red-600 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-red-600 dark:hover:text-white"
        >
          ← Back to NEXUS GLOBAL Front Page
        </Link>
      </div>
    </div>
  );
}