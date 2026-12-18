import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://nexus-global.chatherusman05.workers.dev"),
  title: {
    default: "NEXUS GLOBAL — Worldwide Breaking News, Tech, Markets & Analysis",
    template: "%s | NEXUS GLOBAL",
  },
  description:
    "Real-time global coverage across World Affairs, Technology, Markets, Science, Health, Sports, and Culture.",
  openGraph: {
    title: "NEXUS GLOBAL — Worldwide Breaking News",
    description:
      "Fast, verified global reporting across Americas, Europe, Asia-Pacific, and Middle East & Africa.",
    siteName: "NEXUS GLOBAL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="alternate" type="application/rss+xml" title="NEXUS Global RSS Feed" href="/feed.xml" />
        <meta name="google-site-verification" content="Y7KchLvUnJPVpDAiFH1yfrILMlFEk1gBXgtXjrNlFuo" />
        <meta name="msvalidate.01" content="5175F01267C8F9B62AD6E897B4ADFD2D" />
      </head>
      <body
        className={`${inter.className} flex min-h-screen flex-col overflow-x-hidden bg-white text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100`}
      >
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}