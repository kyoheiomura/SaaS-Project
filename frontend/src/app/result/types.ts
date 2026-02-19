/**
 * PLG Competitive Analysis Result Types
 * PLGコンテンツ競合分析 - 3軸ギャップ分析の型定義
 *
 * 3 axes:
 *   1. ハウツー系テンプレート集客力 (How-to / template attraction)
 *   2. 連携ツール記事集客力 (Integration / tool article attraction)
 *   3. 比較記事・防衛力 (Comparison / vs article defense)
 */

// ────────────────────────────────────────────
// Content Metric (per-axis gap analysis)
// ────────────────────────────────────────────

export type AxisKey = "howto" | "integration" | "comparison";

export type GapStatus = "ahead" | "behind" | "even";

export interface ContentMetric {
  /** Display label — e.g. "ハウツー系テンプレート集客力" */
  axis: string;
  /** Machine key for routing / logic */
  axisKey: AxisKey;
  /** Number of articles the user has */
  userCount: number;
  /** Number of articles the competitor has */
  competitorCount: number;
  /** competitorCount - userCount (positive = user is behind) */
  gap: number;
  /** Human-readable gap — e.g. "12記事不足", "5記事リード" */
  gapLabel: string;
  /** Semantic status */
  status: GapStatus;
}

// ────────────────────────────────────────────
// Missing Themes
// ────────────────────────────────────────────

export type Difficulty = "low" | "medium" | "high";
export type Priority = "high" | "medium" | "low";

export interface MissingTheme {
  /** Topic the user hasn't covered — e.g. "Slackとの連携方法" */
  theme: string;
  /** Estimated monthly search volume */
  searchVolume: number;
  /** Keyword difficulty */
  difficulty: Difficulty;
  /** Recommended priority */
  priority: Priority;
}

// ────────────────────────────────────────────
// Comparison / Vs Articles
// ────────────────────────────────────────────

export interface ComparisonArticle {
  /** Target keyword — e.g. "Asana vs Monday" */
  keyword: string;
  /** Whether the competitor has published this article */
  competitorHasArticle: boolean;
  /** Whether the user has published this article */
  userHasArticle: boolean;
  /** Estimated monthly search volume */
  estimatedVolume: number;
  /** Actionable recommendation */
  recommendation: string;
}

// ────────────────────────────────────────────
// Improvement Suggestions
// ────────────────────────────────────────────

export interface ImprovementSuggestion {
  id: string;
  /** Suggested article title */
  title: string;
  /** Which axis this targets */
  category: AxisKey;
  /** Primary keyword to target */
  targetKeyword: string;
  /** Estimated monthly search volume */
  estimatedVolume: number;
  /** H2-level outline (3-5 items) */
  outline: string[];
  /** Recommended priority */
  priority: Priority;
  /** Why this article should be written */
  reason: string;
}

// ────────────────────────────────────────────
// Per-Competitor Detailed Report
// ────────────────────────────────────────────

export interface CompetitorReport {
  competitorName: string;
  competitorUrl: string;
  competitorDomain: string;
  analyzedAt: string;
  metrics: ContentMetric[];
  missingThemes: MissingTheme[];
  comparisonArticles: ComparisonArticle[];
  suggestions: ImprovementSuggestion[];
  /** 0-100 overall health score (higher = user is healthier vs this competitor) */
  overallScore: number;
  /** Human-readable label — e.g. "改善余地あり" */
  overallLabel: string;
}

// ────────────────────────────────────────────
// Top-Level Analysis Result
// ────────────────────────────────────────────

export interface CompetitorSummary {
  name: string;
  domain: string;
  /** URL-safe slug for routing */
  slug: string;
  totalPages: number;
  /** 0-100 overall health score */
  overallScore: number;
  /** true for 1st competitor (free tier), false for 2nd/3rd (premium) */
  isUnlocked: boolean;
}

export interface AnalysisResult {
  userUrl: string;
  userDomain: string;
  analyzedAt: string;
  totalUserPages: number;
  totalCompetitors: number;
  competitors: CompetitorSummary[];
}
