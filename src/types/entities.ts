export type UserRecord = {
  id: string;
  name: string;
  email: string;
  plan: "free" | "pro" | "team";
  verified: "verified" | "unverified";
  analysesCount: number;
  paymentsCount: number;
  createdDate: string;
  lastLogin: string;
};

export type PaymentRecord = {
  id: string;
  userEmail: string;
  plan: string;
  amount: string;
  token: string;
  chain: string;
  wallet: string;
  txHash: string;
  status: "initiated" | "submitted" | "confirmed" | "failed";
  createdDate: string;
  method: string;
  notes: string;
};

export type AnalysisRecord = {
  id: string;
  question: string;
  userEmail: string;
  platform: string;
  category: string;
  marketProbability: string;
  status: "queue" | "in progress" | "failed" | "completed" | "resolved";
  progress: string;
  confidence: string;
  createdDate: string;
  eta: string;
  currentStep: string;
  resultSummary: string;
  factors: string[];
  tags: string[];
  sources: string[];
  liquidity: string;
  volume: string;
  spread: string;
  orderBookPreview: string;
  recentTrades: string;
  priceHistory: string;
  actualResult: string;
  correctness: string;
  adminNote: string;
};

export type MarketRecord = {
  slug: string;
  question: string;
  eventTitle: string;
  sourceId: string;
  platform: string;
  category: string;
  probability: string;
  liquidity: string;
  volume: string;
  closeDate: string;
  activeStatus: "active" | "inactive";
  description: string;
  resolutionCriteria: string;
  venue: string;
  status: string;
  metadata: {
    sourceKey: string;
    platform: string;
    eventId: string;
    marketId: string;
    conditionId: string;
    ticker: string;
    sourceMarketId: string;
  };
};

export type MarketSourceRecord = {
  id: string;
  platform: "Polymarket" | "Kalshi";
  sourceKey: string;
  label: string;
  mappedCategory: string;
  active: boolean;
  marketCount: number;
  lastSeen: string;
};

export type OverrideRecord = {
  id: string;
  type: "slug" | "keyword";
  value: string;
  category: string;
  tags: string[];
  note: string;
  active: boolean;
  updatedDate: string;
};

export type WaitlistRecord = {
  id: string;
  position: number;
  name: string;
  email: string;
  platform: string;
  interest: string;
  twitter: string;
  agreement: string;
  contactStatus: "new" | "contacted";
  createdDate: string;
  interestText: string;
  notes: string;
  contactHistory: string[];
};

export type NewsRecord = {
  id: string;
  question: string;
  platform: string;
  category: string;
  articleCount: number;
  sentimentScore: string;
  sentimentLabel: "positive" | "neutral" | "negative";
  fetchedTime: string;
  articles: {
    title: string;
    source: string;
    description: string;
    publishedDate: string;
    url: string;
  }[];
};

export type SystemHealthCard = {
  label: string;
  value: string;
  status: "healthy" | "degraded" | "stale";
  hint: string;
};

export type FreshnessRecord = {
  service: string;
  lastUpdated: string;
  freshness: string;
  status: "healthy" | "degraded" | "stale";
};

export type SystemEventRecord = {
  id: string;
  timestamp: string;
  severity: "info" | "warning" | "error";
  service: string;
  message: string;
};
