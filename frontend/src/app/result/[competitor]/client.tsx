"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import type {
  ContentMetric,
  MissingTheme,
  ComparisonArticle,
  ImprovementSuggestion,
} from "../types";
import { getCompetitorReport } from "../mock-data";
import {
  ScoreGauge,
  MetricBar,
  StatusBadge,
  PriorityBadge,
  SectionHeader,
  BackToResults,
} from "../components";

// ────────────────────────────────────────────
// Animation Variants
// ────────────────────────────────────────────

const sectionVariants = {
  hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.15 * i,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.08 * i,
      duration: 0.5,
      ease: "easeOut" as const,
    },
  }),
};

// ────────────────────────────────────────────
// Inline SVG Icons
// ────────────────────────────────────────────

function ChartIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3v18h18" />
      <path d="M7 16l4-8 4 4 5-9" />
    </svg>
  );
}

function ShieldIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function LightbulbIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
    </svg>
  );
}

function CheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function ChevronDownIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

// ────────────────────────────────────────────
// Category Label Helper
// ────────────────────────────────────────────

const CATEGORY_LABELS: Record<string, string> = {
  howto: "ハウツー",
  integration: "連携ツール",
  comparison: "比較記事",
};

function getCategoryColor(category: string): string {
  switch (category) {
    case "howto":
      return "text-cyan-400 bg-cyan-500/10 border-cyan-500/20";
    case "integration":
      return "text-violet-400 bg-violet-500/10 border-violet-500/20";
    case "comparison":
      return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    default:
      return "text-zinc-400 bg-zinc-500/10 border-zinc-500/20";
  }
}

// ────────────────────────────────────────────
// Content Metric Card
// ────────────────────────────────────────────

function ContentMetricCard({
  metric,
  competitorName,
  index,
}: {
  metric: ContentMetric;
  competitorName: string;
  index: number;
}) {
  const maxCount = Math.max(metric.userCount, metric.competitorCount, 1);

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur p-6 hover-glow transition-all"
    >
      {/* Axis name + status */}
      <div className="flex items-start justify-between mb-5">
        <h3 className="text-white font-bold text-sm leading-snug max-w-[70%]">
          {metric.axis}
        </h3>
        <StatusBadge status={metric.status} />
      </div>

      {/* User bar */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-mono text-zinc-500">あなた</span>
          <span className="text-[11px] font-mono text-zinc-400 tabular-nums">
            {metric.userCount}記事
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-zinc-800/60 overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${metric.status === "ahead" ? "bg-emerald-500" : "bg-blue-500"}`}
            initial={{ width: 0 }}
            animate={{ width: `${Math.max((metric.userCount / maxCount) * 100, 2)}%` }}
            transition={{ duration: 0.8, ease: "easeOut" as const, delay: 0.2 }}
          />
        </div>
      </div>

      {/* Competitor bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] font-mono text-zinc-500">
            {competitorName}
          </span>
          <span className="text-[11px] font-mono text-zinc-400 tabular-nums">
            {metric.competitorCount}記事
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-zinc-800/60 overflow-hidden">
          <motion.div
            className={`h-full rounded-full ${metric.status === "behind" ? "bg-rose-500" : "bg-zinc-500"}`}
            initial={{ width: 0 }}
            animate={{ width: `${Math.max((metric.competitorCount / maxCount) * 100, 2)}%` }}
            transition={{ duration: 0.8, ease: "easeOut" as const, delay: 0.3 }}
          />
        </div>
      </div>

      {/* Gap indicator */}
      <div
        className={`flex items-center justify-between rounded-lg px-3 py-2 ${
          metric.status === "ahead"
            ? "bg-emerald-500/5 border border-emerald-500/10"
            : metric.status === "behind"
              ? "bg-rose-500/5 border border-rose-500/10"
              : "bg-amber-500/5 border border-amber-500/10"
        }`}
      >
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
          ギャップ
        </span>
        <span
          className={`text-xs font-mono font-bold tabular-nums ${
            metric.status === "ahead"
              ? "text-emerald-400"
              : metric.status === "behind"
                ? "text-rose-400"
                : "text-amber-400"
          }`}
        >
          {metric.gapLabel}
        </span>
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// Missing Themes Table (Desktop) / Cards (Mobile)
// ────────────────────────────────────────────

function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const styles: Record<string, string> = {
    low: "text-emerald-400 bg-emerald-500/10",
    medium: "text-amber-400 bg-amber-500/10",
    high: "text-rose-400 bg-rose-500/10",
  };
  const labels: Record<string, string> = {
    low: "低",
    medium: "中",
    high: "高",
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold ${styles[difficulty] || styles.medium}`}
    >
      {labels[difficulty] || difficulty}
    </span>
  );
}

function MissingThemesSection({ themes }: { themes: MissingTheme[] }) {
  if (themes.length === 0) return null;

  return (
    <motion.div
      custom={2}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="mt-8"
    >
      <div className="mb-4">
        <h3 className="text-white font-bold text-sm mb-1">
          未カバーのテーマ一覧
        </h3>
        <p className="text-zinc-500 text-xs font-mono">
          競合がカバーしているが、あなたのサイトにないテーマ
        </p>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block rounded-xl border border-zinc-800 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-zinc-900/80 border-b border-zinc-800">
              <th className="text-left px-5 py-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                テーマ
              </th>
              <th className="text-right px-5 py-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                月間検索ボリューム
              </th>
              <th className="text-center px-5 py-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                難易度
              </th>
              <th className="text-center px-5 py-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                優先度
              </th>
            </tr>
          </thead>
          <tbody>
            {themes.map((theme, i) => (
              <tr
                key={theme.theme}
                className={`border-b border-zinc-800/50 transition-colors hover:bg-zinc-800/30 ${
                  i % 2 === 0 ? "bg-zinc-900/30" : "bg-zinc-900/50"
                }`}
              >
                <td className="px-5 py-3.5 text-sm text-white">
                  {theme.theme}
                </td>
                <td className="px-5 py-3.5 text-right font-mono text-sm text-zinc-300 tabular-nums">
                  {theme.searchVolume.toLocaleString()}
                </td>
                <td className="px-5 py-3.5 text-center">
                  <DifficultyBadge difficulty={theme.difficulty} />
                </td>
                <td className="px-5 py-3.5 text-center">
                  <PriorityBadge priority={theme.priority} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {themes.map((theme, i) => (
          <motion.div
            key={theme.theme}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur p-4"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-sm text-white font-medium leading-snug flex-1 mr-3">
                {theme.theme}
              </span>
              <PriorityBadge priority={theme.priority} />
            </div>
            <div className="flex items-center gap-4">
              <div>
                <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider">
                  検索Vol
                </span>
                <div className="text-sm font-mono text-zinc-300 tabular-nums">
                  {theme.searchVolume.toLocaleString()}
                </div>
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider">
                  難易度
                </span>
                <div className="mt-0.5">
                  <DifficultyBadge difficulty={theme.difficulty} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// Comparison Article Battle
// ────────────────────────────────────────────

function ComparisonBattleSection({
  articles,
  competitorName,
}: {
  articles: ComparisonArticle[];
  competitorName: string;
}) {
  const userHasCount = articles.filter((a) => a.userHasArticle).length;
  const compHasCount = articles.filter((a) => a.competitorHasArticle).length;

  return (
    <div>
      {/* Score summary */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 text-center">
          <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1">
            あなた
          </div>
          <div className="text-2xl font-black font-mono text-emerald-400 tabular-nums">
            {userHasCount}
            <span className="text-xs text-zinc-600 font-normal ml-1">
              記事
            </span>
          </div>
        </div>
        <div className="text-zinc-600 font-black text-lg">VS</div>
        <div className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 text-center">
          <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mb-1">
            {competitorName}
          </div>
          <div className="text-2xl font-black font-mono text-rose-400 tabular-nums">
            {compHasCount}
            <span className="text-xs text-zinc-600 font-normal ml-1">
              記事
            </span>
          </div>
        </div>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block rounded-xl border border-zinc-800 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-zinc-900/80 border-b border-zinc-800">
              <th className="text-left px-5 py-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                キーワード
              </th>
              <th className="text-center px-4 py-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                あなた
              </th>
              <th className="text-center px-4 py-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                競合
              </th>
              <th className="text-right px-5 py-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                月間Vol
              </th>
              <th className="text-left px-5 py-3 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                推奨アクション
              </th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article, i) => (
              <tr
                key={article.keyword}
                className={`border-b border-zinc-800/50 transition-colors hover:bg-zinc-800/30 ${
                  i % 2 === 0 ? "bg-zinc-900/30" : "bg-zinc-900/50"
                }`}
              >
                <td className="px-5 py-3.5 text-sm text-white font-medium">
                  {article.keyword}
                </td>
                <td className="px-4 py-3.5 text-center">
                  {article.userHasArticle ? (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/10">
                      <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                    </span>
                  ) : (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose-500/10">
                      <XIcon className="w-3.5 h-3.5 text-rose-400" />
                    </span>
                  )}
                </td>
                <td className="px-4 py-3.5 text-center">
                  {article.competitorHasArticle ? (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/10">
                      <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                    </span>
                  ) : (
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-rose-500/10">
                      <XIcon className="w-3.5 h-3.5 text-rose-400" />
                    </span>
                  )}
                </td>
                <td className="px-5 py-3.5 text-right font-mono text-sm text-zinc-300 tabular-nums">
                  {article.estimatedVolume.toLocaleString()}
                </td>
                <td className="px-5 py-3.5 text-xs text-zinc-400 max-w-[200px]">
                  {article.recommendation}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {articles.map((article, i) => (
          <motion.div
            key={article.keyword}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-white font-bold flex-1 mr-2">
                {article.keyword}
              </span>
              <span className="text-xs font-mono text-zinc-500 tabular-nums">
                Vol: {article.estimatedVolume.toLocaleString()}
              </span>
            </div>

            {/* Battlefield row */}
            <div className="flex items-center gap-3 mb-3">
              <div className="flex-1 flex items-center gap-2">
                <span className="text-[10px] font-mono text-zinc-500">
                  あなた
                </span>
                {article.userHasArticle ? (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10">
                    <CheckIcon className="w-3 h-3 text-emerald-400" />
                  </span>
                ) : (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-rose-500/10">
                    <XIcon className="w-3 h-3 text-rose-400" />
                  </span>
                )}
              </div>
              <div className="text-zinc-700 text-[10px] font-bold">VS</div>
              <div className="flex-1 flex items-center justify-end gap-2">
                {article.competitorHasArticle ? (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/10">
                    <CheckIcon className="w-3 h-3 text-emerald-400" />
                  </span>
                ) : (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-rose-500/10">
                    <XIcon className="w-3 h-3 text-rose-400" />
                  </span>
                )}
                <span className="text-[10px] font-mono text-zinc-500">
                  競合
                </span>
              </div>
            </div>

            <p className="text-[11px] text-zinc-500 leading-relaxed">
              {article.recommendation}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// Improvement Suggestion Card
// ────────────────────────────────────────────

function SuggestionCard({
  suggestion,
  index,
}: {
  suggestion: ImprovementSuggestion;
  index: number;
}) {
  const [isOutlineOpen, setIsOutlineOpen] = useState(false);

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className="rounded-xl border border-zinc-800 bg-zinc-900/50 backdrop-blur overflow-hidden hover-glow transition-all"
    >
      <div className="p-6">
        {/* Top row: badges */}
        <div className="flex items-center justify-between mb-4">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-mono font-bold border ${getCategoryColor(suggestion.category)}`}
          >
            {CATEGORY_LABELS[suggestion.category] || suggestion.category}
          </span>
          <PriorityBadge priority={suggestion.priority} />
        </div>

        {/* Title */}
        <h4 className="text-white font-bold text-base leading-snug mb-3">
          {suggestion.title}
        </h4>

        {/* Keyword + Volume */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider">
              Target
            </span>
            <span className="text-xs font-mono text-cyan-400">
              {suggestion.targetKeyword}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider">
              Vol
            </span>
            <span className="text-xs font-mono text-zinc-300 tabular-nums">
              {suggestion.estimatedVolume.toLocaleString()}
              <span className="text-zinc-600">/月</span>
            </span>
          </div>
        </div>

        {/* Reason */}
        <p className="text-xs text-zinc-400 leading-relaxed mb-4 pl-3 border-l-2 border-zinc-800">
          {suggestion.reason}
        </p>

        {/* Collapsible outline */}
        <button
          onClick={() => setIsOutlineOpen(!isOutlineOpen)}
          className="flex items-center gap-2 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors group"
        >
          <span>記事構成案を見る</span>
          <motion.span
            animate={{ rotate: isOutlineOpen ? 180 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <ChevronDownIcon className="w-3.5 h-3.5" />
          </motion.span>
        </button>
      </div>

      {/* Outline section */}
      <AnimatePresence>
        {isOutlineOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-zinc-800 bg-zinc-950/50 px-6 py-5">
              <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider mb-3">
                H2 構成案
              </div>
              <ol className="space-y-2.5">
                {suggestion.outline.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-5 h-5 rounded bg-emerald-500/10 flex items-center justify-center text-[10px] font-mono font-bold text-emerald-400 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-sm text-zinc-300 leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-4 pt-3 border-t border-zinc-800/50">
                <p className="text-[10px] font-mono text-zinc-600">
                  この構成案は分析データに基づいて自動生成されています。実際の執筆時にカスタマイズしてください。
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// Not Found State
// ────────────────────────────────────────────

function NotFoundState() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md px-6"
      >
        <div className="text-6xl font-black text-zinc-800 mb-4 font-mono">
          404
        </div>
        <h1 className="text-xl font-bold text-white mb-2">
          レポートが見つかりません
        </h1>
        <p className="text-sm text-zinc-500 font-mono mb-8">
          指定された競合のレポートは存在しないか、分析がまだ完了していません。
        </p>
        <Link
          href="/result"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 px-6 py-3 text-sm font-mono text-zinc-400 hover:text-white hover:border-zinc-600 transition-all"
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          診断結果一覧に戻る
        </Link>
      </motion.div>
    </div>
  );
}

// ────────────────────────────────────────────
// MAIN CLIENT COMPONENT
// ────────────────────────────────────────────

export function CompetitorReportClient({ slug }: { slug: string }) {
  const report = getCompetitorReport(slug);

  if (!report) {
    return <NotFoundState />;
  }

  // Sort suggestions by priority
  const priorityOrder: Record<string, number> = {
    high: 0,
    medium: 1,
    low: 2,
  };
  const sortedSuggestions = [...report.suggestions].sort(
    (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
  );

  return (
    <div className="min-h-screen bg-black text-white">
      {/* ── HEADER ── */}
      <motion.header
        custom={0}
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
        className="border-b border-zinc-800/50"
      >
        {/* Top bar */}
        <div className="bg-zinc-950/80 border-b border-zinc-800/30 py-3 px-6">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <BackToResults />
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
                Competitor Report
              </span>
            </div>
          </div>
        </div>

        {/* Competitor info */}
        <div className="max-w-5xl mx-auto px-6 py-8 md:py-12">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-2">
                競合分析レポート
              </div>
              <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-2">
                {report.competitorName}
              </h1>
              <div className="flex items-center gap-3">
                <span className="text-sm font-mono text-zinc-500">
                  {report.competitorDomain}
                </span>
                <span className="text-zinc-800">|</span>
                <span className="text-[11px] font-mono text-zinc-600 tabular-nums">
                  {report.analyzedAt.replace("T", " ").slice(0, 16)}
                </span>
              </div>
              <p className="mt-4 text-sm text-zinc-400 max-w-lg leading-relaxed">
                {report.overallLabel}
              </p>
            </div>

            {/* Score gauge */}
            <div className="flex-shrink-0">
              <ScoreGauge score={report.overallScore} />
            </div>
          </div>
        </div>
      </motion.header>

      {/* ── CONTENT ── */}
      <main className="max-w-5xl mx-auto px-6 py-10 space-y-16">
        {/* ━━ BLOCK 1: Content Expansion Metrics ━━ */}
        <motion.section
          custom={1}
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <SectionHeader
            icon={<ChartIcon className="w-5 h-5 text-emerald-400" />}
            title="コンテンツ拡充の機会"
            subtitle="3つの軸で競合とのコンテンツギャップを分析"
          />

          {/* Metric cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            {report.metrics.map((metric, i) => (
              <ContentMetricCard
                key={metric.axisKey}
                metric={metric}
                competitorName={report.competitorName}
                index={i}
              />
            ))}
          </div>

          {/* Missing themes */}
          <MissingThemesSection themes={report.missingThemes} />
        </motion.section>

        {/* ━━ BLOCK 2: Comparison Article Battle ━━ */}
        <motion.section
          custom={2}
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <SectionHeader
            icon={<ShieldIcon className="w-5 h-5 text-cyan-400" />}
            title="比較記事の攻防"
            subtitle="「○○ vs △△」系キーワードでの記事有無を比較"
          />

          <div className="mt-6">
            <ComparisonBattleSection
              articles={report.comparisonArticles}
              competitorName={report.competitorName}
            />
          </div>
        </motion.section>

        {/* ━━ BLOCK 3: Improvement Suggestions ━━ */}
        <motion.section
          custom={3}
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          <SectionHeader
            icon={<LightbulbIcon className="w-5 h-5 text-amber-400" />}
            title="優先度の高い改善提案"
            subtitle="すぐに着手できる記事作成の提案"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {sortedSuggestions.map((suggestion, i) => (
              <SuggestionCard
                key={suggestion.id}
                suggestion={suggestion}
                index={i}
              />
            ))}
          </div>
        </motion.section>

        {/* ━━ FOOTER ━━ */}
        <motion.footer
          custom={4}
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="space-y-8 pb-16"
        >
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/result"
              className="btn-slide flex-1 w-full sm:w-auto text-center rounded-lg border border-zinc-800 px-8 py-4 text-sm font-mono text-zinc-400 tracking-wide"
            >
              他の競合レポートも確認する
            </Link>
            <Link
              href="/result"
              className="flex-1 w-full sm:w-auto text-center rounded-lg border border-emerald-800/30 bg-emerald-950/20 px-8 py-4 text-sm font-mono text-emerald-400 tracking-wide hover:bg-emerald-950/40 hover:border-emerald-700/40 transition-all"
            >
              プレミアムプランで全競合を解放
            </Link>
          </div>

          {/* System footer */}
          <div className="flex items-center justify-between pt-6 border-t border-zinc-900 text-[9px] font-mono text-zinc-800">
            <span>Supporting Your Growth v1.0</span>
            <span>PLG COMPETITIVE ANALYSIS</span>
            <span>Powered by AI</span>
          </div>
        </motion.footer>
      </main>

      {/* Correction Modal */}
    </div>
  );
}
