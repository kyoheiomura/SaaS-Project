/**
 * Steal Their Growth - Core Type Definitions
 * 5軸ギャップ分析 (The 5-Axis Diagnostics) の型定義
 */

export interface Competitor {
  domain: string;
  name: string;
  /** 検索上位での出現回数 */
  serpPresence: number;
}

export interface GapAxisScore {
  /** 自社のページ数 */
  userCount: number;
  /** 競合のページ数 */
  competitorCount: number;
  /** 推定機会損失額 (円) */
  lostMRR: number;
  /** 検出されたURL一覧 */
  detectedUrls: string[];
}

/** 5軸ギャップ分析結果 */
export interface FiveAxisAnalysis {
  templateGap: GapAxisScore;
  integrationGap: GapAxisScore;
  comparisonGap: GapAxisScore;
  useCaseGap: GapAxisScore;
  alternativeGap: GapAxisScore;
}

export interface AnalysisResult {
  /** 解析対象の自社URL */
  targetUrl: string;
  /** 自動特定された競合 */
  competitors: Competitor[];
  /** 各競合ごとの5軸分析 */
  analyses: Record<string, FiveAxisAnalysis>;
  /** 合計推定機会損失額 (円/月) */
  totalLostMRR: number;
  /** 分析実行日時 */
  analyzedAt: string;
}

export type GapAxisKey = keyof FiveAxisAnalysis;

export const GAP_AXIS_LABELS: Record<GapAxisKey, string> = {
  templateGap: "テンプレート集客力",
  integrationGap: "連携ツール集客力",
  comparisonGap: "比較・防衛力",
  useCaseGap: "用途別網羅性",
  alternativeGap: "代替・乗り換え需要",
};

// ────────────────────────────────────────────
// Phase 2: Remediation Content Types
// ────────────────────────────────────────────

export interface WireframeSection {
  /** セクション名 */
  name: string;
  /** セクション説明 */
  description: string;
  /** セクション順序 */
  order: number;
}

export interface Copywriting {
  /** ページタイトル / ヘッドライン */
  headline: string;
  /** 本文 */
  body: string;
  /** CTA文言 */
  cta: string;
}

export interface RemediationContent {
  /** ワイヤーフレーム: ページ構成 */
  wireframe: WireframeSection[];
  /** コピーライティング */
  copywriting: Copywriting;
  /** React実装コード (文字列) */
  code: string;
}

export interface GenerateRequest {
  url: string;
  axisKey: GapAxisKey;
  competitorCount: number;
  userCount: number;
}
