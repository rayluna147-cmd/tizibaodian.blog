export type VerificationStatus =
  | 'official'           // 官方资料
  | 'user_provided'      // 用户提供资料
  | 'historical'         // 历史记录
  | 'verified_current'   // 当前核实资料
  | 'independent_test'   // 本站独立测试
  | 'unverified';        // 待核实

export type BrandRecordStatus = 'published' | 'draft' | 'archived';

export interface BrandPlan {
  name: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  currency: 'CNY' | 'USD';
  trafficGB: number | null;
  trafficLabel: string;
  trafficCycle: 'monthly' | 'quarterly' | 'annual' | 'one_time' | 'unknown';
  deviceLimit: string;
  speedCap: string;
  rateMultiplier: string;
  recommended?: boolean;
  notes?: string;
}

export interface BrandSourceRecord {
  sourceType: VerificationStatus;
  label: string;
  date: string;
  note: string;
  url?: string;
}

export interface BrandHistoryEntry {
  date: string;
  change: string;
}

export interface BrandRecord {
  brandId: string;
  brandName: string;
  slug: string;
  aliases: string[];
  status: BrandRecordStatus;
  slotIndex?: number;
  promoCode: string | null;
  featuredPlanSummary: string;
  rankingReason: string;
  reviewSlug: string | null;
  description: string;
  brandPosition: string;
  commercialPriority: number | null;
  isSponsored: boolean;
  plans: BrandPlan[];
  monthlyPrice: number | null;
  annualPrice: number | null;
  traffic: string;
  trafficCycle: string;
  routes: string[];
  protocols: string[];
  nodeRegions: string[];
  platforms: string[];
  ipTypes: string[];
  streamingSupport: string[];
  aiCompatibility: string[];
  performance: {
    peakLatencyMs: number | null;
    packetLossPct: number | null;
    speedSummary: string;
    testStatus: VerificationStatus;
  };
  affiliateUrl: string | null;
  officialWebsite: string | null;
  sourceRecords: BrandSourceRecord[];
  verificationStatus: VerificationStatus;
  completenessScore: number; // 0 - 100
  lastUpdated: string;
  updateHistory: BrandHistoryEntry[];
}

export const VERIFICATION_LABELS: Record<VerificationStatus, string> = {
  official: '官方资料',
  user_provided: '用户提供资料',
  historical: '历史记录',
  verified_current: '当前核实资料',
  independent_test: '本站独立测试',
  unverified: '待核实 / 待补充',
};

export const STATUS_LABELS: Record<BrandRecordStatus, string> = {
  published: '已收录公开',
  draft: '待配置草稿',
  archived: '历史归档',
};
