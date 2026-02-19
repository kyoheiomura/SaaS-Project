/**
 * PLG Competitive Analysis - Mock Data
 * プロジェクト管理SaaS "example-saas.com" の競合分析モックデータ
 */

import type {
  AnalysisResult,
  CompetitorReport,
  ContentMetric,
  MissingTheme,
  ComparisonArticle,
  ImprovementSuggestion,
} from "./types";

// ────────────────────────────────────────────
// Top-Level Analysis Result
// ────────────────────────────────────────────

export const MOCK_ANALYSIS_RESULT: AnalysisResult = {
  userUrl: "https://example-saas.com",
  userDomain: "example-saas.com",
  analyzedAt: "2026-02-18T14:32:00+09:00",
  totalUserPages: 47,
  totalCompetitors: 5,
  competitors: [
    {
      name: "Asana",
      domain: "asana.com",
      slug: "asana",
      totalPages: 312,
      overallScore: 35,
      isUnlocked: true,
    },
    {
      name: "Monday.com",
      domain: "monday.com",
      slug: "monday",
      totalPages: 248,
      overallScore: 52,
      isUnlocked: false,
    },
    {
      name: "Notion",
      domain: "notion.so",
      slug: "notion",
      totalPages: 189,
      overallScore: 28,
      isUnlocked: false,
    },
    {
      name: "ClickUp",
      domain: "clickup.com",
      slug: "clickup",
      totalPages: 276,
      overallScore: 44,
      isUnlocked: false,
    },
    {
      name: "Wrike",
      domain: "wrike.com",
      slug: "wrike",
      totalPages: 163,
      overallScore: 61,
      isUnlocked: false,
    },
  ],
};

// ────────────────────────────────────────────
// Asana - Detailed Report
// ────────────────────────────────────────────

const asanaMetrics: ContentMetric[] = [
  {
    axis: "ハウツー系テンプレート集客力",
    axisKey: "howto",
    userCount: 8,
    competitorCount: 24,
    gap: 16,
    gapLabel: "16記事不足",
    status: "behind",
  },
  {
    axis: "連携ツール記事集客力",
    axisKey: "integration",
    userCount: 3,
    competitorCount: 15,
    gap: 12,
    gapLabel: "12記事不足",
    status: "behind",
  },
  {
    axis: "比較記事・防衛力",
    axisKey: "comparison",
    userCount: 2,
    competitorCount: 8,
    gap: 6,
    gapLabel: "6記事不足",
    status: "behind",
  },
];

const asanaMissingThemes: MissingTheme[] = [
  {
    theme: "Slackとの連携方法｜プロジェクト通知を自動化する設定手順",
    searchVolume: 2400,
    difficulty: "low",
    priority: "high",
  },
  {
    theme: "ガントチャートの作り方テンプレート｜無料ですぐ使える",
    searchVolume: 3100,
    difficulty: "medium",
    priority: "high",
  },
  {
    theme: "Google Calendarとタスク管理ツールの同期方法まとめ",
    searchVolume: 1800,
    difficulty: "low",
    priority: "high",
  },
  {
    theme: "プロジェクト管理ツール導入事例｜製造業のDX推進",
    searchVolume: 890,
    difficulty: "high",
    priority: "medium",
  },
  {
    theme: "Zapierで実現するプロジェクト管理の自動化レシピ集",
    searchVolume: 1200,
    difficulty: "medium",
    priority: "medium",
  },
  {
    theme: "スプリント計画テンプレート｜アジャイル開発チーム向け",
    searchVolume: 1500,
    difficulty: "medium",
    priority: "low",
  },
];

const asanaComparisonArticles: ComparisonArticle[] = [
  {
    keyword: "Asana vs Monday.com 比較",
    competitorHasArticle: true,
    userHasArticle: false,
    estimatedVolume: 2200,
    recommendation:
      "競合が公開済み。自社名を含む比較記事を早急に作成し、検索結果での露出を確保すべきです。",
  },
  {
    keyword: "Asana vs Notion どっちがいい",
    competitorHasArticle: true,
    userHasArticle: true,
    estimatedVolume: 1900,
    recommendation:
      "双方が公開済み。既存記事のリライトとCTA強化で差別化を図りましょう。",
  },
  {
    keyword: "プロジェクト管理ツール 比較 2026",
    competitorHasArticle: true,
    userHasArticle: false,
    estimatedVolume: 4800,
    recommendation:
      "高ボリュームの比較キーワード。競合が上位表示中のため、総合比較記事の作成を最優先で検討してください。",
  },
  {
    keyword: "Asana 代替ツール おすすめ",
    competitorHasArticle: false,
    userHasArticle: false,
    estimatedVolume: 1100,
    recommendation:
      "どちらも未作成のブルーオーシャン。先行して公開すれば上位獲得の可能性が高いです。",
  },
  {
    keyword: "タスク管理 Trello vs Asana",
    competitorHasArticle: true,
    userHasArticle: false,
    estimatedVolume: 1600,
    recommendation:
      "競合のみ公開済み。自社を比較軸に含めた三者比較記事の作成が効果的です。",
  },
  {
    keyword: "Jira vs Asana エンジニア向け",
    competitorHasArticle: true,
    userHasArticle: true,
    estimatedVolume: 1400,
    recommendation:
      "双方が公開済み。エンジニア向けの深掘りコンテンツ（API比較、CI/CD連携）で差別化しましょう。",
  },
];

const asanaSuggestions: ImprovementSuggestion[] = [
  {
    id: "sug-001",
    title: "【2026年版】プロジェクト管理ツール徹底比較｜主要8ツールの機能・料金・選び方",
    category: "comparison",
    targetKeyword: "プロジェクト管理ツール 比較",
    estimatedVolume: 4800,
    outline: [
      "プロジェクト管理ツールを選ぶ際の5つの評価基準",
      "主要8ツールの機能比較表（料金・ユーザー数・連携数）",
      "チーム規模別のおすすめツールマップ",
      "導入前に確認すべきチェックリスト",
      "まとめ：自社に最適なツールを選ぶための3ステップ",
    ],
    priority: "high",
    reason:
      "月間4,800回検索される高ボリュームキーワード。Asanaが上位表示中で、自社の比較記事が存在しないため、早期に公開することで大きな集客効果が期待できます。",
  },
  {
    id: "sug-002",
    title: "Slackとプロジェクト管理ツールを連携する完全ガイド｜通知自動化から進捗共有まで",
    category: "integration",
    targetKeyword: "Slack プロジェクト管理 連携",
    estimatedVolume: 2400,
    outline: [
      "なぜSlack連携がプロジェクト管理の効率を劇的に上げるのか",
      "連携の初期設定手順（スクリーンショット付き）",
      "おすすめの通知ルール設定パターン3選",
      "進捗レポートをSlackに自動投稿する方法",
      "トラブルシューティング：よくある連携エラーと対処法",
    ],
    priority: "high",
    reason:
      "Slack連携は導入検討者が最も求める機能の一つ。Asanaが詳細な連携記事を持つ一方、自社は未対応。PLGの自然流入を大幅に増やせるテーマです。",
  },
  {
    id: "sug-003",
    title: "ガントチャートテンプレート無料ダウンロード｜すぐに使えるExcel・ツール別の作り方",
    category: "howto",
    targetKeyword: "ガントチャート テンプレート 無料",
    estimatedVolume: 3100,
    outline: [
      "ガントチャートとは？基本構造と活用シーン",
      "無料テンプレート配布（Excel / Google Sheets / PDF）",
      "プロジェクト管理ツールでガントチャートを作成する手順",
      "見やすいガントチャートにするための5つのコツ",
    ],
    priority: "high",
    reason:
      "テンプレート配布型の記事はPLG集客の王道。月間3,100回の検索ボリュームがあり、Asanaが同様の記事で大きな流入を獲得しています。",
  },
  {
    id: "sug-004",
    title: "Zapierで実現するプロジェクト管理の自動化｜すぐ使える10のレシピ",
    category: "integration",
    targetKeyword: "Zapier プロジェクト管理 自動化",
    estimatedVolume: 1200,
    outline: [
      "Zapier連携でできること：プロジェクト管理の自動化とは",
      "すぐ使える10の自動化レシピ（タスク作成・ステータス更新・通知）",
      "ノーコードで設定するステップバイステップガイド",
      "自動化で削減できる工数のシミュレーション",
    ],
    priority: "medium",
    reason:
      "ノーコード自動化の需要が高まる中、Zapier連携記事は検討層の興味を引く効果的なテーマ。競合が既に記事を持っているため、より具体的なレシピ集で差別化可能です。",
  },
  {
    id: "sug-005",
    title: "アジャイル開発のスプリント計画テンプレート｜チームで使えるボード設定ガイド",
    category: "howto",
    targetKeyword: "スプリント計画 テンプレート",
    estimatedVolume: 1500,
    outline: [
      "スプリント計画の基本：プランニングからレトロスペクティブまで",
      "無料テンプレート：スプリントボードの設定例",
      "バックログの優先順位付けフレームワーク（MoSCoW / RICE）",
      "チーム人数別のスプリント設計パターン",
      "KPIダッシュボードの作り方",
    ],
    priority: "medium",
    reason:
      "エンジニアチーム向けの専門コンテンツ。テンプレート提供でPLG流入を獲得しつつ、自社ツールのアジャイル機能をアピールできます。",
  },
];

export const MOCK_COMPETITOR_REPORT: CompetitorReport = {
  competitorName: "Asana",
  competitorUrl: "https://asana.com",
  competitorDomain: "asana.com",
  analyzedAt: "2026-02-18T14:32:00+09:00",
  metrics: asanaMetrics,
  missingThemes: asanaMissingThemes,
  comparisonArticles: asanaComparisonArticles,
  suggestions: asanaSuggestions,
  overallScore: 35,
  overallLabel: "改善余地あり",
};

// ────────────────────────────────────────────
// Accessor
// ────────────────────────────────────────────

const reportMap: Record<string, CompetitorReport> = {
  asana: MOCK_COMPETITOR_REPORT,
};

/**
 * Returns the detailed competitor report for the given slug,
 * or null if not found / not unlocked.
 */
export function getCompetitorReport(slug: string): CompetitorReport | null {
  return reportMap[slug] ?? null;
}
