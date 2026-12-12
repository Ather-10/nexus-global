export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: "World" | "Tech" | "Business" | "Science" | "Health" | "Sports" | "Culture";
  region: "Americas" | "Europe" | "Asia-Pacific" | "Middle East & Africa";
  author: string;
  location: string;
  publishedAt: string; // ISO 8601 format for Google News SEO
  readTime: string;
  image: string;
  takeaways: string[];
  content: string[];
  featured?: boolean;
}

export const ARTICLES: Article[] = [
  {
    slug: "geneva-accord-autonomous-ai-governance",
    title: "Geneva Accord Signed: 140 Nations Establish Unified Framework for Autonomous AI Governance",
    excerpt: "Diplomats and leading AI safety researchers finalize binding transparency protocols and cross-border compute auditing standards.",
    category: "Tech",
    region: "Europe",
    author: "Elena Rostova & Marcus Vance",
    location: "GENEVA, SWITZERLAND",
    publishedAt: "2026-12-12T10:30:00Z",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    takeaways: [
      "140 countries ratify mandatory cryptographic watermarking for frontier AI models.",
      "Independent compute audits required for training runs exceeding 10^26 FLOPs.",
      "Enforcement begins Q3 2027 with harmonized liability rules across major markets."
    ],
    content: [
      "Delegates from 140 nations concluded two weeks of intensive negotiations in Geneva today by signing the landmark International Accord on Autonomous AI Governance, marking the first binding global standard for frontier artificial intelligence systems.",
      "Under the treaty, organizations training foundation models above strict compute thresholds must submit pre-deployment safety evaluations to an accredited international consortium and embed tamper-evident provenance metadata into synthetic outputs.",
      "Industry leaders welcomed the regulatory clarity, noting that unified cross-border compliance standards reduce fragmentation between European, North American, and Asia-Pacific technology markets."
    ]
  },
  {
    slug: "solid-state-grid-storage-breakthrough-tokyo",
    title: "Tokyo Energy Consortium Unveils Grid-Scale Solid-State Battery Facility at Half Conventional Cost",
    excerpt: "New sodium-ceramic architecture eliminates rare-earth bottlenecks while doubling discharge cycle lifespans.",
    category: "Science",
    region: "Asia-Pacific",
    author: "Kenji Takahashi",
    location: "TOKYO, JAPAN",
    publishedAt: "2026-12-12T08:15:00Z",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    takeaways: [
      "400 MWh pilot plant achieves 94% round-trip efficiency over 12,000 test cycles.",
      "Zero lithium or cobalt required, relying on abundant marine-derived sodium compounds.",
      "Commercial utility rollouts scheduled across three coastal grids in early 2027."
    ],
    content: [
      "A coalition of Japanese materials scientists and power utilities has commissioned a 400-megawatt-hour solid-state grid storage facility outside Tokyo, demonstrating a 48% reduction in levelized storage costs compared to conventional lithium-iron-phosphate installations.",
      "By replacing flammable liquid electrolytes with a proprietary sintered ceramic membrane, the cells operate safely across wide ambient temperatures without active liquid cooling systems."
    ]
  },
  {
    slug: "global-supply-chains-shift-red-sea-corridor",
    title: "Global Maritime Logistics Rebalance as Automated Rail Corridors Cut Eurasia Transit Times by 40%",
    excerpt: "Digital customs clearance and high-speed freight hubs reshape manufacturing inventory strategies across Europe and Asia.",
    category: "Business",
    region: "Middle East & Africa",
    author: "Tariq Al-Mansoor",
    location: "DUBAI, UAE",
    publishedAt: "2026-12-11T19:45:00Z",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    takeaways: [
      "Intermodal sea-to-rail corridors trim East Asia to Central Europe delivery to 16 days.",
      "Automated customs pre-clearance slashes port dwell times by 62%.",
      "Electronics and automotive suppliers adopt hybrid regional buffer warehousing."
    ],
    content: [
      "Freight operators across the Arabian Peninsula and Central Asia report record container volumes this quarter as upgraded intermodal rail links offer manufacturers a predictable middle ground between slow ocean shipping and costly air freight.",
      "Unified blockchain bills of lading allow cargo containers to clear cross-border customs inspections prior to port arrival."
    ]
  }
];