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
  },
  {
    slug: "g20-miami-summit-2026-ai-governance-climate-breach-global-economy",
    title: "G20 Miami Summit 2026: World Leaders Confront 2°C Climate Milestone, AI Governance, and Geopolitical Fractures",
    excerpt: "Heads of state gather at Doral, Florida on December 14–15 amid diplomatic friction over the guest list, escalating Middle East security risks, and historic EU climate data showing November 2026 exceeded 2°C above preindustrial levels.",
    category: "World",
    region: "Americas",
    author: "Marcus Vance, Elena Rostova & Tariq Al-Mansoor",
    location: "MIAMI, UNITED STATES",
    publishedAt: "2026-12-12T18:00:00Z",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    takeaways: [
      "Leaders of the Group of 20 economies convene at Trump National Doral in Miami on December 14–15, 2026, with artificial intelligence, trade, and energy security dominating the official agenda.",
      "Diplomatic absences and guest-list disputes—including Russia declining an in-person visit, Saudi Arabia staying back amid regional missile threats, and European calls to include Ukraine—underscore deep multilateral strains.",
      "New European Union climate monitoring data released this week confirms November 2026 was the first month on record to surpass 2°C above preindustrial averages, intensifying pressure on G20 policymakers.",
      "Global corporations from agricultural processors to renewable power operators are already reporting balance-sheet impacts from El Niño-amplified weather extremes."
    ],
    content: [
      "World leaders, central bank governors, and senior economic policymakers are descending on Miami, Florida ahead of the December 14–15 Group of 20 (G20) Leaders' Summit, a high-stakes diplomatic gathering that will test whether the world's largest economies can forge coordinated rules on artificial intelligence, trade resilience, and energy markets despite widening geopolitical divisions.",
      "Hosted at Trump National Doral Miami, the two-day summit caps the United States' G20 presidency following a turbulent year for multilateral diplomacy. While Washington has framed the official agenda around economic growth, industrial competitiveness, and frontier artificial intelligence governance, diplomatic cables and pre-summit statements indicate that consensus on a traditional joint communique faces formidable hurdles.",
      "Guest-list controversies and notable leadership absences have already reshaped the diplomatic calculus before plenary sessions begin. Russian President Vladimir Putin declined an invitation to attend in person, opting instead to dispatch his foreign minister amid ongoing friction over the war in Ukraine. At the same time, French President Emmanuel Macron and European counterparts have pressed for Ukrainian President Volodymyr Zelenskyy to be included in discussions, even as Washington signaled the forum would remain strictly focused on macroeconomic and technological priorities rather than European security negotiations.",
      "Further complicating the summit's diplomatic geometry, Saudi Crown Prince Mohammed bin Salman is skipping the trip to Florida as regional security tensions and Houthi missile and maritime attacks escalate across the Arabian Peninsula and surrounding shipping lanes. Meanwhile, South African officials were barred from attending following last year's diplomatic rift over the Johannesburg G20 cycle, leaving noticeable gaps around the negotiating table at a moment when emerging-market debt and energy transit stability require broad representation.",
      "Behind closed doors, Sherpas from the United States, the European Union, Canada, Japan, India, Brazil, and China have spent the past week working to salvage actionable deliverables in areas where commercial self-interest overlaps. Canadian Prime Minister Mark Carney and European delegates have prioritized cross-border semiconductor supply chains, digital trade interoperability, and international cybersecurity defense frameworks, arguing that fragmented national AI regulations threaten to slow productivity gains across allied economies.",
      "Yet artificial intelligence is not the only structural shock hovering over the Miami talks. Just days before leaders arrived in South Florida, the European Union's climate monitoring agency released benchmark data confirming that November 2026 marked the first calendar month in recorded history in which average global surface temperatures exceeded 2°C above preindustrial levels.",
      "Climate scientists noted that the threshold breach was amplified by an active El Niño cycle layered atop decades of greenhouse gas accumulation. Although meteorologists expect monthly anomalies to fluctuate once El Niño conditions subside in 2027, economists and corporate risk officers warn that the November milestone offers an immediate, costly preview of operating in a permanently warmer global economy.",
      "Across international commodity and infrastructure markets, the financial consequences of extreme weather are already visible in quarterly earnings disclosures. Global food and confectionery manufacturers, including Hershey, have pointed to El Niño-driven agricultural disruptions and severe drought patterns in West Africa as primary drivers of historic cocoa price volatility and margin compression. Simultaneously, major clean-energy operators such as Brookfield Renewable Partners have reported reduced hydroelectric generation across Latin America due to prolonged dry spells in key river basins.",
      "For G20 finance ministers, these physical climate shocks are rapidly transforming from long-term environmental projections into near-term inflation and fiscal stability risks. Fresh polling data published ahead of the Miami summit by The Rockefeller Foundation and the Potential Energy Coalition across 65,000 respondents in 21 countries found that 72% of G20 citizens back immediate government action on clean energy, with 63% viewing renewable power as more affordable over time than fossil fuels—a sharp contrast to the political polarization surrounding climate targets inside several G20 capitals.",
      "Energy security itself remains a delicate balancing act for the Miami delegates. Recent maritime incidents near the Strait of Hormuz, including a projectile strike on an outbound commercial tanker reported by the United Kingdom Maritime Trade Operations (UKMTO), have reminded energy traders how quickly regional conflict can threaten vital crude and liquefied natural gas chokepoints. Strategic reserve coordination and diversified seaborne and overland freight corridors are expected to feature heavily in bilateral sidelines meetings between Asian importers and Western producers.",
      "On the sidelines of the main economic sessions, permanent members of the United Nations Security Council attending the summit are also expected to hold informal consultations to break the diplomatic deadlock over selecting the next UN Secretary-General, after eleven postponed straw polls in New York failed to produce a consensus candidate.",
      "Market strategists in New York, London, and Singapore say investors are watching Miami less for sweeping treaties and more for pragmatic signals on tariff de-escalation, AI compute export controls, and sovereign debt restructuring for lower-income nations squeezed by high borrowing costs. Even if the G20 struggles to speak with a single voice on geopolitics, agreements on cross-border payment rails, AI safety auditing, and grid modernization could still deliver tangible stability for global markets entering 2027."
    ]
  }
];