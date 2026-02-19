// ────────────────────────────────────────────
// Plan feature data - array-driven so new rows can be added easily
// ────────────────────────────────────────────

export interface PlanFeature {
  name: string;           // Feature name (Japanese)
  free: string | boolean; // true = check, false/string "─" = not available, string = description
  premium: string | boolean;
  highlight: boolean;     // true = visually emphasize this row (it shows plan differences)
}

export const PLAN_FEATURES: PlanFeature[] = [
  {
    name: "競合レポート数",
    free: "1社",
    premium: "最大5社",
    highlight: true,
  },
  {
    name: "PLG 3指標の比較",
    free: true,
    premium: true,
    highlight: false,
  },
  {
    name: "足りないテーマ一覧",
    free: true,
    premium: true,
    highlight: false,
  },
  {
    name: "記事の方向性提案",
    free: true,
    premium: true,
    highlight: false,
  },
  {
    name: "構成案の深さ",
    free: "H2レベル",
    premium: "H3+ガイド文付き",
    highlight: true,
  },
  {
    name: "優先度スコア",
    free: false,
    premium: true,
    highlight: true,
  },
];

// ────────────────────────────────────────────
// Plan metadata
// ────────────────────────────────────────────

export interface PlanInfo {
  id: "free" | "premium";
  name: string;
  description: string;
  price: number | null;      // null = "お問い合わせ"
  priceLabel: string;        // e.g. "¥0", "¥9,800", "お問い合わせ"
  pricePeriod?: string;      // e.g. "/月"
  ctaText: string;
  ctaHref: string;
  isRecommended: boolean;
  badge?: string;            // e.g. "おすすめ"
}

export const PLANS: PlanInfo[] = [
  {
    id: "free",
    name: "Free",
    description: "まずは1社の競合レポートを無料で体験",
    price: 0,
    priceLabel: "¥0",
    ctaText: "無料で始める",
    ctaHref: "/",
    isRecommended: false,
  },
  {
    id: "premium",
    name: "Premium",
    description: "全競合の詳細レポート＋記事構成案で即アクション",
    price: 9800,
    priceLabel: "¥9,800",
    pricePeriod: "/月",
    ctaText: "プレミアムを始める",
    ctaHref: "/checkout", // placeholder - will be Stripe later
    isRecommended: true,
    badge: "おすすめ",
  },
];
