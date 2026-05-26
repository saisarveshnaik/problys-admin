import type {
  AnalysisRecord,
  FreshnessRecord,
  MarketRecord,
  MarketSourceRecord,
  NewsRecord,
  OverrideRecord,
  PaymentRecord,
  SystemEventRecord,
  SystemHealthCard,
  UserRecord,
  WaitlistRecord
} from "@/types/entities";
import type { AdminMetric } from "@/types/admin";

export const overviewMetrics: AdminMetric[] = [
  { label: "Total Users", value: "42,180", hint: "All registered accounts" },
  { label: "Verified Users", value: "28,441", hint: "KYC and verified email" },
  { label: "Active Plans", value: "11,903", hint: "Paying subscriptions" },
  { label: "Confirmed Revenue", value: "$892,430", hint: "Settled plan revenue" },
  { label: "Pending Payments", value: "182", status: "pending", hint: "Awaiting review" },
  { label: "Analysis in Queue", value: "39", status: "pending", hint: "Not yet started" },
  { label: "Failed Analysis", value: "7", status: "error", hint: "Needs retries" },
  { label: "Active Markets", value: "3,912", status: "success", hint: "Visible in app" }
];

export const attentionQueue = [
  { item: "Failed jobs", count: 7, status: "error" },
  { item: "Stale markets", count: 15, status: "warning" },
  { item: "Payment submissions needing review", count: 182, status: "pending" },
  { item: "Newly joined waitlist entries", count: 64, status: "info" }
];

export const quickActions = [
  "Sync market data",
  "Refresh dashboard metrics",
  "Open failed jobs",
  "Open pending payments"
];

export const recentActivityRows = [
  { type: "User", detail: "New signup: aria.holt@example.com", at: "2026-05-25 12:12" },
  { type: "Payment", detail: "Payment submitted: pay_10094", at: "2026-05-25 12:07" },
  { type: "Analysis", detail: "Analysis completed: an_2041", at: "2026-05-25 11:57" },
  { type: "Market Source", detail: "Kalshi source map updated", at: "2026-05-25 11:44" }
];

export const users: UserRecord[] = [
  {
    id: "usr_1001",
    name: "Aria Holt",
    email: "aria.holt@example.com",
    plan: "pro",
    verified: "verified",
    analysesCount: 124,
    paymentsCount: 10,
    createdDate: "2026-01-08",
    lastLogin: "2026-05-25"
  },
  {
    id: "usr_1002",
    name: "Noah Patel",
    email: "noah.patel@example.com",
    plan: "team",
    verified: "verified",
    analysesCount: 278,
    paymentsCount: 22,
    createdDate: "2025-11-14",
    lastLogin: "2026-05-24"
  },
  {
    id: "usr_1003",
    name: "Maya Ortiz",
    email: "maya.ortiz@example.com",
    plan: "free",
    verified: "unverified",
    analysesCount: 12,
    paymentsCount: 0,
    createdDate: "2026-05-03",
    lastLogin: "2026-05-20"
  },
  {
    id: "usr_1004",
    name: "Liam Chen",
    email: "liam.chen@example.com",
    plan: "pro",
    verified: "verified",
    analysesCount: 89,
    paymentsCount: 8,
    createdDate: "2025-10-19",
    lastLogin: "2026-05-22"
  }
];

export const payments: PaymentRecord[] = [
  {
    id: "pay_10094",
    userEmail: "aria.holt@example.com",
    plan: "Pro Annual",
    amount: "$249.00",
    token: "USDC",
    chain: "Polygon",
    wallet: "0x92D4...C0aF",
    txHash: "0x4f7aa2ecac0f9d3b1c51d0fd932f09410c9a20d68d4db198f4311f6453c0a9aa",
    status: "submitted",
    createdDate: "2026-05-25 12:06",
    method: "onchain",
    notes: "Awaiting reviewer confirmation"
  },
  {
    id: "pay_10081",
    userEmail: "noah.patel@example.com",
    plan: "Team Monthly",
    amount: "$199.00",
    token: "USDT",
    chain: "Ethereum",
    wallet: "0xaF1d...d31B",
    txHash: "0x2414b4c478adb7d6c31f21262f9826f6d71e77f7f33a7c06e87f94ac415d9a2b",
    status: "confirmed",
    createdDate: "2026-05-24 09:18",
    method: "onchain",
    notes: "Confirmed and posted"
  },
  {
    id: "pay_10073",
    userEmail: "maya.ortiz@example.com",
    plan: "Pro Monthly",
    amount: "$29.00",
    token: "USDC",
    chain: "Base",
    wallet: "0x0beC...E31f",
    txHash: "",
    status: "initiated",
    createdDate: "2026-05-23 22:11",
    method: "card",
    notes: "No hash expected for card"
  },
  {
    id: "pay_10061",
    userEmail: "liam.chen@example.com",
    plan: "Pro Monthly",
    amount: "$29.00",
    token: "USDC",
    chain: "Polygon",
    wallet: "0x8ce3...9f02",
    txHash: "0x1c3db97a0f8a8ff2c85e3fcef47d4ea0ea9d8d5714ec0b71baec6788072a6715",
    status: "failed",
    createdDate: "2026-05-23 18:40",
    method: "onchain",
    notes: "Dropped transaction"
  }
];

export const analysisRecords: AnalysisRecord[] = [
  {
    id: "an_2041",
    question: "Will ETH ETF inflows exceed $1B this quarter?",
    userEmail: "noah.patel@example.com",
    platform: "Polymarket",
    category: "Crypto",
    marketProbability: "62%",
    status: "completed",
    progress: "100%",
    confidence: "High",
    createdDate: "2026-05-25 11:20",
    eta: "Done",
    currentStep: "Finalized",
    resultSummary: "Strong institutional flows and sustained basis support upside continuation.",
    factors: ["ETF flow trend", "Basis stability", "Macro risk-on regime"],
    tags: ["etf", "crypto", "quarterly"],
    sources: ["On-chain data", "Exchange volumes", "Issuer reports"],
    liquidity: "$12.2M",
    volume: "$6.8M",
    spread: "0.6%",
    orderBookPreview: "Balanced depth with tighter ask stacks",
    recentTrades: "Buy pressure in last 3h",
    priceHistory: "Uptrend over 5d",
    actualResult: "Pending",
    correctness: "Pending",
    adminNote: "Monitor for resolution once quarter closes"
  },
  {
    id: "an_2039",
    question: "Will CPI print above consensus this month?",
    userEmail: "aria.holt@example.com",
    platform: "Kalshi",
    category: "Macro",
    marketProbability: "48%",
    status: "in progress",
    progress: "64%",
    confidence: "Medium",
    createdDate: "2026-05-25 10:58",
    eta: "14m",
    currentStep: "Source synthesis",
    resultSummary: "Model still aggregating latest inflation proxy indicators.",
    factors: ["Nowcast inputs", "Commodities", "Labor market"],
    tags: ["cpi", "macro"],
    sources: ["FRED", "BLS calendar"],
    liquidity: "$3.4M",
    volume: "$1.9M",
    spread: "1.1%",
    orderBookPreview: "Thin near top of book",
    recentTrades: "Mixed sizes",
    priceHistory: "Sideways",
    actualResult: "Pending",
    correctness: "Pending",
    adminNote: "Potential delay due source timeout"
  },
  {
    id: "an_2031",
    question: "Will the Fed hold rates in July?",
    userEmail: "liam.chen@example.com",
    platform: "Kalshi",
    category: "Macro",
    marketProbability: "71%",
    status: "failed",
    progress: "35%",
    confidence: "Low",
    createdDate: "2026-05-24 21:32",
    eta: "N/A",
    currentStep: "Failed at market context enrichment",
    resultSummary: "Pipeline failed before score calibration.",
    factors: ["Missing liquidity snapshot"],
    tags: ["fomc", "rates"],
    sources: ["Service logs"],
    liquidity: "$8.7M",
    volume: "$4.2M",
    spread: "0.9%",
    orderBookPreview: "Unavailable",
    recentTrades: "Unavailable",
    priceHistory: "Unavailable",
    actualResult: "Pending",
    correctness: "Pending",
    adminNote: "Retry after cache refresh"
  },
  {
    id: "an_2002",
    question: "Will BTC hit a new monthly high by week end?",
    userEmail: "maya.ortiz@example.com",
    platform: "Polymarket",
    category: "Crypto",
    marketProbability: "55%",
    status: "resolved",
    progress: "100%",
    confidence: "High",
    createdDate: "2026-05-18 15:01",
    eta: "Done",
    currentStep: "Resolved",
    resultSummary: "Volatility expansion aligned with breakout setup and liquidity support.",
    factors: ["Momentum", "Funding trend", "Spot volume"],
    tags: ["btc", "short-term"],
    sources: ["Exchange prints", "On-chain trend"],
    liquidity: "$18.9M",
    volume: "$11.3M",
    spread: "0.4%",
    orderBookPreview: "Strong bids",
    recentTrades: "Aggressive taker buys",
    priceHistory: "Breakout confirmed",
    actualResult: "Yes",
    correctness: "Correct",
    adminNote: "No adjustment required"
  }
];

export const markets: MarketRecord[] = [
  {
    slug: "eth-etf-inflows-q2-2026",
    question: "Will ETH ETF inflows exceed $1B this quarter?",
    eventTitle: "ETH ETF Flows Q2",
    sourceId: "poly_7721",
    platform: "Polymarket",
    category: "Crypto",
    probability: "62%",
    liquidity: "$12.2M",
    volume: "$6.8M",
    closeDate: "2026-06-30",
    activeStatus: "active",
    description: "Quarter-end threshold market tracking aggregate ETF net inflows.",
    resolutionCriteria: "Resolves Yes if cumulative inflows exceed $1,000,000,000 by quarter close.",
    venue: "Polymarket",
    status: "open",
    metadata: {
      sourceKey: "pm_crypto_etf",
      platform: "Polymarket",
      eventId: "ev_343",
      marketId: "mkt_8812",
      conditionId: "cond_723",
      ticker: "ETHETFQ2",
      sourceMarketId: "poly_7721"
    }
  },
  {
    slug: "fed-hold-july-2026",
    question: "Will the Fed hold rates in July?",
    eventTitle: "FOMC July Decision",
    sourceId: "kal_5591",
    platform: "Kalshi",
    category: "Macro",
    probability: "71%",
    liquidity: "$8.7M",
    volume: "$4.2M",
    closeDate: "2026-07-30",
    activeStatus: "active",
    description: "Policy rate target hold outcome for July FOMC meeting.",
    resolutionCriteria: "Resolves Yes if target range unchanged after official announcement.",
    venue: "Kalshi",
    status: "open",
    metadata: {
      sourceKey: "kal_macro_rates",
      platform: "Kalshi",
      eventId: "ev_120",
      marketId: "mkt_1209",
      conditionId: "cond_312",
      ticker: "FEDHOLDJUL",
      sourceMarketId: "kal_5591"
    }
  },
  {
    slug: "cpi-above-consensus-may-2026",
    question: "Will CPI print above consensus this month?",
    eventTitle: "US CPI Release",
    sourceId: "kal_5520",
    platform: "Kalshi",
    category: "Macro",
    probability: "48%",
    liquidity: "$3.4M",
    volume: "$1.9M",
    closeDate: "2026-05-31",
    activeStatus: "active",
    description: "Tracks whether monthly CPI headline surpasses analyst consensus.",
    resolutionCriteria: "Resolves Yes when released CPI value is above benchmark consensus.",
    venue: "Kalshi",
    status: "open",
    metadata: {
      sourceKey: "kal_macro_cpi",
      platform: "Kalshi",
      eventId: "ev_190",
      marketId: "mkt_1172",
      conditionId: "cond_291",
      ticker: "CPIABOVE",
      sourceMarketId: "kal_5520"
    }
  }
];

export const marketSources: MarketSourceRecord[] = [
  {
    id: "src_1",
    platform: "Polymarket",
    sourceKey: "pm_crypto_etf",
    label: "Crypto ETF Flows",
    mappedCategory: "Crypto",
    active: true,
    marketCount: 42,
    lastSeen: "2026-05-25 12:04"
  },
  {
    id: "src_2",
    platform: "Kalshi",
    sourceKey: "kal_macro_rates",
    label: "US Rates",
    mappedCategory: "Macro",
    active: true,
    marketCount: 28,
    lastSeen: "2026-05-25 11:58"
  },
  {
    id: "src_3",
    platform: "Kalshi",
    sourceKey: "kal_sports_nba",
    label: "NBA Series Odds",
    mappedCategory: "Sports",
    active: false,
    marketCount: 13,
    lastSeen: "2026-05-24 21:10"
  }
];

export const overrides: OverrideRecord[] = [
  {
    id: "ovr_1",
    type: "slug",
    value: "fed-hold-july-2026",
    category: "Macro",
    tags: ["rates", "fomc"],
    note: "Force under Macro policy bucket",
    active: true,
    updatedDate: "2026-05-24"
  },
  {
    id: "ovr_2",
    type: "keyword",
    value: "ETF inflows",
    category: "Crypto",
    tags: ["etf", "flows"],
    note: "Route all ETF flow topics",
    active: true,
    updatedDate: "2026-05-22"
  },
  {
    id: "ovr_3",
    type: "keyword",
    value: "invalid tag test",
    category: "",
    tags: ["bad tag!"],
    note: "Example validation issue",
    active: false,
    updatedDate: "2026-05-20"
  }
];

export const waitlistMetrics: AdminMetric[] = [
  { label: "Total Waitlist Entries", value: "3,904" },
  { label: "New This Week", value: "64", status: "pending" },
  { label: "Most Common Interest", value: "Crypto" },
  { label: "Most Common Platform", value: "Polymarket" }
];

export const waitlistRows: WaitlistRecord[] = [
  {
    id: "wait_1",
    position: 101,
    name: "Jules Bennett",
    email: "jules.bennett@example.com",
    platform: "Polymarket",
    interest: "Crypto",
    twitter: "@julesbets",
    agreement: "Yes",
    contactStatus: "new",
    createdDate: "2026-05-25",
    interestText: "Interested in structured analysis for crypto event markets.",
    notes: "Warm lead",
    contactHistory: ["Signed up", "No outreach yet"]
  },
  {
    id: "wait_2",
    position: 102,
    name: "Rina Shah",
    email: "rina.shah@example.com",
    platform: "Kalshi",
    interest: "Macro",
    twitter: "@rinamacro",
    agreement: "Yes",
    contactStatus: "contacted",
    createdDate: "2026-05-24",
    interestText: "Macro and rates-focused market coverage.",
    notes: "Requested demo",
    contactHistory: ["Signed up", "Contacted via email"]
  }
];

export const newsRows: NewsRecord[] = [
  {
    id: "news_1",
    question: "Will ETH ETF inflows exceed $1B this quarter?",
    platform: "Polymarket",
    category: "Crypto",
    articleCount: 6,
    sentimentScore: "0.62",
    sentimentLabel: "positive",
    fetchedTime: "2026-05-25 12:05",
    articles: [
      {
        title: "ETF Flows Accelerate for ETH Products",
        source: "Market Wire",
        description: "Institutional desk data points to higher sustained demand.",
        publishedDate: "2026-05-25",
        url: "https://example.com/article/eth-flows"
      }
    ]
  },
  {
    id: "news_2",
    question: "Will CPI print above consensus this month?",
    platform: "Kalshi",
    category: "Macro",
    articleCount: 4,
    sentimentScore: "-0.08",
    sentimentLabel: "neutral",
    fetchedTime: "2026-05-25 11:32",
    articles: [
      {
        title: "Economists Split on CPI Direction",
        source: "Policy Journal",
        description: "Survey dispersion increases ahead of monthly release.",
        publishedDate: "2026-05-24",
        url: "https://example.com/article/cpi-direction"
      }
    ]
  }
];

export const systemHealthCards: SystemHealthCard[] = [
  { label: "App Status", value: "Operational", status: "healthy", hint: "No incident in last 24h" },
  { label: "Database Status", value: "Operational", status: "healthy", hint: "Latency within target" },
  { label: "Market Data Freshness", value: "Lagging", status: "degraded", hint: "Polymarket lag 7m" },
  { label: "Websocket Status", value: "Connected", status: "healthy", hint: "Stable connections" },
  { label: "External Services", value: "Partial", status: "stale", hint: "News fetch retries active" }
];

export const freshnessRows: FreshnessRecord[] = [
  { service: "Polymarket", lastUpdated: "2026-05-25 11:59", freshness: "7m", status: "degraded" },
  { service: "Kalshi", lastUpdated: "2026-05-25 12:04", freshness: "2m", status: "healthy" },
  { service: "News", lastUpdated: "2026-05-25 11:37", freshness: "29m", status: "stale" },
  { service: "Sentiment", lastUpdated: "2026-05-25 11:41", freshness: "25m", status: "degraded" },
  { service: "Analysis", lastUpdated: "2026-05-25 12:05", freshness: "1m", status: "healthy" }
];

export const systemEvents: SystemEventRecord[] = [
  {
    id: "evt_1",
    timestamp: "2026-05-25 12:01",
    severity: "warning",
    service: "Polymarket Sync",
    message: "Incremental sync exceeded normal latency threshold"
  },
  {
    id: "evt_2",
    timestamp: "2026-05-25 11:49",
    severity: "error",
    service: "Sentiment Pipeline",
    message: "Article enrichment job failed for 2 items"
  },
  {
    id: "evt_3",
    timestamp: "2026-05-25 11:22",
    severity: "info",
    service: "Payments",
    message: "Review queue refreshed successfully"
  }
];

export const settingsTabs = ["Profile", "Panel Preferences", "Display Config", "Feature Flags"];
