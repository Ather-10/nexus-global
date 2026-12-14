import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-red-600 text-sm font-black text-white">
                N
              </span>
              <span className="text-lg font-black tracking-tight text-zinc-900 dark:text-white">
                NEXUS <span className="text-red-600">GLOBAL</span>
              </span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed">
              Independent international news network delivering fast, verified
              reporting across global affairs, technology, markets, science, and
              culture.
            </p>
          </div>

          {/* News Sections */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
              Sections
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/?category=World" className="hover:text-red-600">
                  World Affairs
                </Link>
              </li>
              <li>
                <Link href="/?category=Tech" className="hover:text-red-600">
                  Technology & AI
                </Link>
              </li>
              <li>
                <Link href="/?category=Business" className="hover:text-red-600">
                  Global Business & Markets
                </Link>
              </li>
              <li>
                <Link href="/?category=Science" className="hover:text-red-600">
                  Science & Energy
                </Link>
              </li>
            </ul>
          </div>

          {/* World Bureaus */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
              World Regions
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>Americas Desk</li>
              <li>Europe & Geneva Bureau</li>
              <li>Asia-Pacific Desk</li>
              <li>Middle East & Africa Bureau</li>
            </ul>
          </div>

          {/* SEO & Publication Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
              Network & Feeds
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-red-600">
                  Latest Headlines
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-red-600">
                  XML News Sitemap
                </Link>
              </li>
              <li>
                <Link href="/robots.txt" className="hover:text-red-600">
                  Crawler Policy (Robots.txt)
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-red-600">
                  About NEXUS GLOBAL
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-6 text-xs dark:border-zinc-800 sm:flex-row">
          <p>© {new Date().getFullYear()} NEXUS GLOBAL Media Network. All rights reserved.</p>
          <p className="text-zinc-500">Global Edition • Updated Daily</p>
        </div>
      </div>
    </footer>
  );
}