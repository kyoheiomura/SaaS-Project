"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import type { AnalysisResult, CompetitorSummary } from "./types";
import { MOCK_ANALYSIS_RESULT } from "./mock-data";
import {
  ScoreGauge,
  LockOverlay,
  SectionHeader,
} from "./components";
import { PlanComparison } from "./PlanComparison";

// ────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  }
}

function scoreLabel(score: number): { text: string; color: string } {
  if (score >= 70) return { text: "改善余地・大", color: "text-red-400" };
  if (score >= 40) return { text: "改善余地・中", color: "text-amber-400" };
  return { text: "優位性あり", color: "text-emerald-400" };
}

// ────────────────────────────────────────────
// Stagger animation variants
// ────────────────────────────────────────────

const sectionVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { delay: i * 0.15, duration: 0.7, ease: "easeOut" as const },
  }),
};

// ────────────────────────────────────────────
// Inline SVG Icons
// ────────────────────────────────────────────

function DocumentIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-emerald-400"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-cyan-400"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-violet-400"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}


// ────────────────────────────────────────────
// 1. HEADER SECTION
// ────────────────────────────────────────────

function HeaderSection({ result }: { result: AnalysisResult }) {
  return (
    <motion.section
      custom={0}
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
      className="text-center space-y-5"
    >
      {/* System label */}
      <div className="flex items-center justify-center gap-3 font-mono text-xs tracking-[0.35em] uppercase text-emerald-400 font-semibold">
        <span className="h-px w-10 bg-emerald-500/50" />
        Supporting Your Growth
        <span className="h-px w-10 bg-emerald-500/50" />
      </div>

      {/* Page title */}
      <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
        <span className="gradient-text">
          競合分析レポート
        </span>
      </h1>

      {/* Analyzed URL display */}
      <div className="flex items-center justify-center gap-2.5">
        <div className="relative">
          <div className="h-2 w-2 rounded-full bg-emerald-500" />
          <div className="absolute inset-0 h-2 w-2 rounded-full bg-emerald-500 animate-[pulse-ring_2s_ease-out_infinite]" />
        </div>
        <span className="font-mono text-sm text-white tracking-wide">
          {result.userDomain}
        </span>
      </div>

      {/* Summary stats bar */}
      <div className="flex items-center justify-center gap-4 text-xs font-mono text-white">
        <span>
          分析対象:{" "}
          <span className="font-bold tabular-nums">
            {result.totalUserPages}
          </span>
          ページ
        </span>
        <span className="text-zinc-700">|</span>
        <span>
          競合:{" "}
          <span className="text-emerald-400 font-bold tabular-nums">
            {result.totalCompetitors}
          </span>
          社検出
        </span>
      </div>
    </motion.section>
  );
}

// ────────────────────────────────────────────
// 2. PLG CONCEPT EXPLANATION
// ────────────────────────────────────────────

const PLG_AXES = [
  {
    title: "ハウツー系テンプレート集客力",
    description: "使い方ガイドやテンプレートで見込み客を集める力",
    Icon: DocumentIcon,
    borderColor: "border-emerald-500/20",
    bgColor: "bg-emerald-500/5",
  },
  {
    title: "連携ツール記事集客力",
    description: "ツール連携記事でエコシステムからの流入を獲得する力",
    Icon: LinkIcon,
    borderColor: "border-cyan-500/20",
    bgColor: "bg-cyan-500/5",
  },
  {
    title: "比較記事・防衛力",
    description: "比較検討フェーズで自社を選んでもらう力",
    Icon: ShieldIcon,
    borderColor: "border-violet-500/20",
    bgColor: "bg-violet-500/5",
  },
] as const;

function PlgExplanation() {
  return (
    <motion.section
      custom={1}
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="rounded-xl border border-zinc-800/60 bg-zinc-950/50 overflow-hidden">
        {/* Header */}
        <div className="px-6 pt-6 pb-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-2 w-2 rounded-full bg-cyan-500" />
            <h2 className="text-sm font-bold text-white">
              SaaSプロダクトの効果的な事業戦略について
            </h2>
          </div>

          {/* Description - scroll-triggered animation */}
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: "easeOut" as const }}
            className="text-sm text-white leading-[1.9] max-w-3xl"
          >
            優れたSaaSプロダクトは、広告だけでなく「使い方ガイド」「連携事例」「比較記事」といったコンテンツそのものがユーザー獲得のエンジンになります。これはProduct-Led Growth（PLG）と呼ばれる成長戦略の考え方に基づいています。
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" as const }}
            className="text-sm text-white leading-[1.9] max-w-3xl mt-3"
          >
            本ツールでは、PLGの観点から重要な<span className="text-emerald-400 font-semibold">3つのコンテンツ指標——使い方テンプレート記事数、連携ツール紹介記事数、自社訴求の比較記事数——</span>を競合と比較し、あなたのプロダクトに<span className="text-cyan-400 font-semibold">「足りないコンテンツ」</span>と<span className="text-cyan-400 font-semibold">「次に作るべき記事」</span>を具体的に抽出しました。
          </motion.p>
        </div>

        {/* 3 Axis cards - scroll-triggered */}
        <div className="px-6 pb-6 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PLG_AXES.map((axis, i) => (
              <motion.div
                key={axis.title}
                initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: "easeOut" as const }}
                className={`rounded-lg border ${axis.borderColor} ${axis.bgColor} p-4 space-y-3`}
              >
                <axis.Icon />
                <div>
                  <h3 className="text-xs font-bold text-white mb-1">
                    {axis.title}
                  </h3>
                  <p className="text-[11px] text-white leading-relaxed">
                    {axis.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

// ────────────────────────────────────────────
// 3. COMPETITOR CARD
// ────────────────────────────────────────────

function CompetitorCard({
  competitor,
  index,
  isFree,
  onLockedClick,
}: {
  competitor: CompetitorSummary;
  index: number;
  isFree: boolean;
  onLockedClick?: () => void;
}) {
  const { text: label, color: labelColor } = scoreLabel(
    competitor.overallScore
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 + index * 0.12, duration: 0.5 }}
      className={`
        relative rounded-xl border bg-zinc-950/50 overflow-hidden
        transition-all duration-300 group
        ${
          isFree
            ? "border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.06)]"
            : "border-zinc-800/60"
        }
        hover:border-emerald-500/20
        hover:shadow-[0_0_30px_rgba(16,185,129,0.06)]
        hover:-translate-y-0.5
      `}
    >
      {/* Free badge */}
      {isFree && (
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent" />
      )}

      <div className={`p-6 ${!competitor.isUnlocked ? "relative" : ""}`}>
        {/* Name & domain */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-lg font-bold text-white">
              {competitor.name}
            </h3>
            {isFree && (
              <span className="text-[9px] font-mono text-emerald-500 border border-emerald-500/30 rounded-full px-2 py-0.5 uppercase tracking-wider">
                Free
              </span>
            )}
          </div>
          <p className="text-xs font-mono text-zinc-600">{competitor.domain}</p>
        </div>

        {/* Score gauge */}
        <div className="flex items-center justify-between mb-5">
          <ScoreGauge score={competitor.overallScore} />
          <div className="text-right space-y-1">
            <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider">
              総合スコア
            </div>
            <div className="text-2xl font-black font-mono text-white tabular-nums">
              {competitor.overallScore}
              <span className="text-sm text-zinc-600">/100</span>
            </div>
            <div className={`text-[10px] font-mono font-bold ${labelColor}`}>
              {label}
            </div>
          </div>
        </div>

        {/* Total pages */}
        <div className="flex items-center justify-between py-3 border-t border-zinc-800/40">
          <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider">
            検出ページ数
          </span>
          <span className="text-sm font-mono font-bold text-white tabular-nums">
            {competitor.totalPages.toLocaleString()}
            <span className="text-zinc-600 text-xs ml-0.5">ページ</span>
          </span>
        </div>

        {/* CTA */}
        {competitor.isUnlocked ? (
          <Link
            href={`/result/${competitor.slug}`}
            className="mt-4 block w-full text-center rounded-lg border border-emerald-500/30 bg-emerald-500/5 px-4 py-3 text-sm font-mono font-bold text-emerald-400 transition-all duration-300 hover:bg-emerald-500/10 hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]"
          >
            詳細レポートを見る
            <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        ) : (
          <button
            onClick={onLockedClick}
            className="mt-4 block w-full text-center rounded-lg border border-zinc-700 bg-zinc-800/50 px-4 py-3 text-sm font-mono font-bold text-zinc-400 transition-all duration-300 hover:bg-zinc-700/50 hover:border-zinc-600 hover:text-white cursor-pointer"
          >
            <span className="mr-2">🔒</span>
            アップグレードして確認
          </button>
        )}
      </div>

      {/* Lock blur overlay for locked cards */}
      {!competitor.isUnlocked && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>
      )}
    </motion.div>
  );
}

function CompetitorList({ result, onLockedClick }: { result: AnalysisResult; onLockedClick?: () => void }) {
  return (
    <motion.section
      custom={2}
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <SectionHeader
        title={`検出された競合（${result.totalCompetitors}社）`}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {result.competitors.map((comp, i) => (
          <CompetitorCard
            key={comp.domain}
            competitor={comp}
            index={i}
            isFree={i === 0}
            onLockedClick={onLockedClick}
          />
        ))}
      </div>
    </motion.section>
  );
}

// ────────────────────────────────────────────
// MAIN CONTENT (inside Suspense)
// ────────────────────────────────────────────

function ResultContent() {
  const searchParams = useSearchParams();
  const urlParam = searchParams.get("url") || "";
  const [highlightPremium, setHighlightPremium] = useState(false);

  // Use mock data for now; later, fetch from API based on urlParam
  const result: AnalysisResult = {
    ...MOCK_ANALYSIS_RESULT,
    userUrl: urlParam || MOCK_ANALYSIS_RESULT.userUrl,
    userDomain: urlParam
      ? extractDomain(decodeURIComponent(urlParam))
      : MOCK_ANALYSIS_RESULT.userDomain,
  };

  const handleLockedClick = () => {
    // Smooth scroll to pricing section
    const pricingEl = document.getElementById("pricing");
    if (pricingEl) {
      pricingEl.scrollIntoView({ behavior: "smooth", block: "start" });
      // Trigger highlight animation after scroll completes
      setTimeout(() => {
        setHighlightPremium(true);
        setTimeout(() => setHighlightPremium(false), 2000);
      }, 600);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-emerald-500/20">
      {/* Background layers */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.012)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.012)_1px,transparent_1px)] bg-[size:48px_48px]" />
        {/* Radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_70%)]" />
        {/* Noise */}
        <div className="absolute inset-0 noise" />
      </div>

      {/* Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-16 space-y-16">
        <HeaderSection result={result} />
        <PlgExplanation />
        <CompetitorList result={result} onLockedClick={handleLockedClick} />
        <PlanComparison highlightPremium={highlightPremium} id="pricing" />
      </main>
    </div>
  );
}

// ────────────────────────────────────────────
// PAGE EXPORT (with Suspense boundary)
// ────────────────────────────────────────────

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-black">
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-12 w-12">
              <div className="absolute inset-0 rounded-full border-2 border-zinc-800" />
              <div className="absolute inset-0 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
            </div>
            <span className="text-sm font-mono text-zinc-600">
              レポートを読み込み中...
            </span>
          </div>
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
