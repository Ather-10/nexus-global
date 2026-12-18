import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const inter = Inter({ subsets: ["latin"] });

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nexus-global.chatherusman05.workers.dev";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "NEXUS GLOBAL",
  title: {
    default: "NEXUS GLOBAL — Worldwide Breaking News, Tech, Markets & Analysis",
    template: "%s | NEXUS GLOBAL",
  },
  description:
    "Real-time global coverage across World Affairs, Technology, Markets, Science, Health, Sports, and Culture.",
  keywords: [
    "breaking news",
    "world news",
    "global news",
    "politics",
    "technology",
    "markets",
    "geopolitics",
    "NEXUS GLOBAL",
  ],
  authors: [{ name: "NEXUS Global Desk", url: SITE_URL }],
  creator: "NEXUS GLOBAL",
  publisher: "NEXUS GLOBAL",
  category: "news",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [
        {
          url: "/feed.xml",
          title: "NEXUS Global RSS Feed",
        },
      ],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "NEXUS GLOBAL",
    title: "NEXUS GLOBAL — Worldwide Breaking News, Tech, Markets & Analysis",
    description:
      "Fast, verified global reporting across Americas, Europe, Asia-Pacific, and Middle East & Africa.",
    images: [
      {
        url: "/images/og-default.jpeg",
        width: 1200,
        height: 630,
        alt: "NEXUS GLOBAL — Worldwide Breaking News",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@NexusGlobalDail",
    creator: "@NexusGlobalDail",
    title: "NEXUS GLOBAL — Worldwide Breaking News",
    description:
      "Fast, verified global reporting across Americas, Europe, Asia-Pacific, and Middle East & Africa.",
    images: ["/images/og-default.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  verification: {
    google: "Y7KchLvUnJPVpDAiFH1yfrILMlFEk1gBXgtXjrNlFuo",
    other: {
      "msvalidate.01": "5175F01267C8F9B62AD6E897B4ADFD2D",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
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
