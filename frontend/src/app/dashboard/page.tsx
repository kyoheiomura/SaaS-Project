"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { AnalysisResult, GapAxisKey } from "@/types/analysis";
import { GAP_AXIS_LABELS } from "@/types/analysis";

// ────────────────────────────────────────────
// STATUS BAR — ステータスバー
// ────────────────────────────────────────────

function StatusBar({ base }: { base: number }) {
  const [current, setCurrent] = useState(0);
  const startTime = useRef(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = (Date.now() - startTime.current) / 1000;
      if (elapsed < 2) {
        setCurrent(Math.floor((elapsed / 2) * base));
      } else {
        setCurrent(Math.floor(base));
      }
    }, 50);
    return () => clearInterval(interval);
  }, [base]);

  return (
    <div className="bg-zinc-950 border-b border-zinc-800 py-3 px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            Supporting Your Growth
          </span>
        </div>
        <div className="font-mono">
          <span className="text-xs text-zinc-500 mr-3">推定月間成長余地</span>
          <span className="text-xl font-bold text-emerald-400 tabular-nums">
            ¥{current.toLocaleString()}
          </span>
        </div>
        <div className="text-[10px] font-mono text-zinc-700 tabular-nums">
          ANALYSIS COMPLETE
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// COMPETITOR CARD
// ────────────────────────────────────────────

function CompetitorCard({
  name,
  domain,
  serpPresence,
  rank,
}: {
  name: string;
  domain: string;
  serpPresence: number;
  rank: number;
}) {
  const strength =
    serpPresence > 40 ? "強い" : serpPresence > 25 ? "中程度" : "弱い";
  const strengthColor =
    serpPresence > 40
      ? "text-amber-400"
      : serpPresence > 25
        ? "text-blue-400"
        : "text-zinc-400";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: rank * 0.15 }}
      className="border border-zinc-800/60 rounded-lg bg-zinc-950/50 p-5 relative overflow-hidden"
    >
      {/* Rank badge */}
      <div className="absolute top-3 right-3 text-[10px] font-mono text-zinc-700">
        #{rank + 1}
      </div>

      <div className="text-lg font-bold text-white mb-1">{name}</div>
      <div className="text-xs font-mono text-zinc-600 mb-4">{domain}</div>

      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] text-zinc-600 uppercase tracking-wider mb-0.5">
            検索出現数
          </div>
          <div className="text-2xl font-black font-mono text-white tabular-nums">
            {serpPresence}
            <span className="text-sm text-zinc-600">回</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-zinc-600 uppercase tracking-wider mb-0.5">
            競合力
          </div>
          <div className={`text-xs font-mono font-bold ${strengthColor}`}>
            {strength}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// GAP AXIS ROW — 5軸分析の1行
// ────────────────────────────────────────────

function GapAxisRow({
  axisKey,
  userCount,
  competitorCount,
  lostMRR,
  index,
}: {
  axisKey: GapAxisKey;
  userCount: number;
  competitorCount: number;
  lostMRR: number;
  index: number;
}) {
  const maxCount = Math.max(userCount, competitorCount, 1);
  const userPct = (userCount / maxCount) * 100;
  const compPct = (competitorCount / maxCount) * 100;
  const gap = competitorCount - userCount;
  const opportunity =
    gap > 100 ? "大きな成長余地" : gap > 30 ? "成長余地あり" : "改善可能";
  const oppColor =
    gap > 100
      ? "text-emerald-400"
      : gap > 30
        ? "text-blue-400"
        : "text-zinc-400";

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 + index * 0.1 }}
      className="border border-zinc-800/40 rounded-lg bg-zinc-950/30 p-5"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className={`text-[10px] font-mono font-bold ${oppColor} border border-current px-1.5 py-0.5 rounded`}>
            {opportunity}
          </span>
          <h3 className="font-bold text-white text-sm">
            {GAP_AXIS_LABELS[axisKey]}
          </h3>
        </div>
        <span className="text-emerald-400 font-mono text-sm font-bold tabular-nums">
          +¥{lostMRR.toLocaleString()}
          <span className="text-zinc-600 text-xs">/月の余地</span>
        </span>
      </div>

      {/* Bars */}
      <div className="space-y-2.5">
        <div>
          <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono mb-1">
            <span>自社</span>
            <span className="tabular-nums">{userCount}ページ</span>
          </div>
          <div className="h-2 rounded-full bg-zinc-900 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.max(userPct, 1)}%` }}
              transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
              className="h-full rounded-full bg-blue-500"
            />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono mb-1">
            <span>競合</span>
            <span className="tabular-nums">{competitorCount}ページ</span>
          </div>
          <div className="h-2 rounded-full bg-zinc-900 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${compPct}%` }}
              transition={{ duration: 1.2, delay: 0.5 + index * 0.1 }}
              className="h-full rounded-full bg-amber-500"
            />
          </div>
        </div>
      </div>

      {/* Gap sentence */}
      <p className="text-[11px] text-zinc-500 mt-3 font-mono">
        競合は
        <span className="text-amber-400 font-bold">{competitorCount}</span>
        ページで集客中。自社は
        <span className="text-white font-bold">{userCount}</span>
        ページ。
        {userCount === 0 && (
          <span className="text-emerald-400"> ここに成長のチャンスがあります。</span>
        )}
      </p>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// SUMMARY PANEL — 総合レポート
// ────────────────────────────────────────────

function SummaryPanel({ result }: { result: AnalysisResult }) {
  const primaryAnalysis = Object.values(result.analyses)[0];
  if (!primaryAnalysis) return null;

  const opportunityCount = (
    Object.keys(primaryAnalysis) as GapAxisKey[]
  ).filter((k) => primaryAnalysis[k].userCount === 0).length;

  const totalCompPages = (
    Object.keys(primaryAnalysis) as GapAxisKey[]
  ).reduce((sum, k) => sum + primaryAnalysis[k].competitorCount, 0);

  const totalUserPages = (
    Object.keys(primaryAnalysis) as GapAxisKey[]
  ).reduce((sum, k) => sum + primaryAnalysis[k].userCount, 0);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {[
        {
          label: "検出競合数",
          value: `${result.competitors.length}社`,
          sub: "自動特定",
          color: "text-white",
        },
        {
          label: "競合の総ページ数",
          value: totalCompPages.toLocaleString(),
          sub: "5軸合計",
          color: "text-white",
        },
        {
          label: "自社ページ数",
          value: totalUserPages.toLocaleString(),
          sub: "5軸合計",
          color: "text-blue-400",
        },
        {
          label: "成長チャンス",
          value: `${opportunityCount}/5軸`,
          sub: "未着手の領域",
          color: "text-emerald-400",
        },
      ].map((stat) => (
        <div
          key={stat.label}
          className="border border-zinc-800/40 rounded-lg bg-zinc-950/30 px-4 py-3 text-center"
        >
          <div className="text-[10px] text-zinc-600 uppercase tracking-wider font-mono mb-1">
            {stat.label}
          </div>
          <div
            className={`text-xl font-black font-mono tabular-nums ${stat.color}`}
          >
            {stat.value}
          </div>
          <div className="text-[9px] text-zinc-700 font-mono mt-0.5">
            {stat.sub}
          </div>
        </div>
      ))}
    </div>
  );
}

// ────────────────────────────────────────────
// MAIN DASHBOARD
// ────────────────────────────────────────────

function DashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const targetUrl = searchParams.get("url") || "";
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!targetUrl) return;

    const decodedUrl = decodeURIComponent(targetUrl);

    async function fetchAnalysis() {
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: decodedUrl }),
        });
        const data: AnalysisResult = await res.json();
        setResult(data);
      } catch (err) {
        console.error("API call failed:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchAnalysis();
  }, [targetUrl]);

  // ── Loading state ──
  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
        <div className="flex flex-col items-center gap-6">
          <div className="relative h-16 w-16">
            <div className="absolute inset-0 rounded-full border-2 border-zinc-800" />
            <div className="absolute inset-0 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
          </div>
          <div className="text-center">
            <p className="text-sm font-mono text-zinc-400">分析レポートを構築中</p>
            <p className="text-[10px] text-zinc-700 font-mono mt-1 tabular-nums">
              {decodeURIComponent(targetUrl)}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const primaryCompetitor = result.competitors[0];
  const analysis = result.analyses[primaryCompetitor.domain];
  const decodedUrl = decodeURIComponent(result.targetUrl);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Status Bar */}
      <StatusBar base={result.totalLostMRR} />

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-1">
              分析対象
            </div>
            <h1 className="text-xl font-bold font-mono text-white">
              {decodedUrl}
            </h1>
            <div className="text-[10px] font-mono text-zinc-700 mt-1">
              {result.analyzedAt.replace("T", " ").slice(0, 19)}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-1">
              分析結果
            </div>
            <div className="text-emerald-400 font-mono font-bold text-sm">
              成長のチャンスが見つかりました
            </div>
          </div>
        </div>

        {/* Summary stats */}
        <div className="mb-8">
          <SummaryPanel result={result} />
        </div>

        {/* Detected competitors */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-2 w-2 rounded-full bg-blue-500" />
            <h2 className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.3em]">
              検出された競合企業
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {result.competitors.map((comp, i) => (
              <CompetitorCard
                key={comp.domain}
                name={comp.name}
                domain={comp.domain}
                serpPresence={comp.serpPresence}
                rank={i}
              />
            ))}
          </div>
        </div>

        {/* 5-Axis Gap Analysis */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <h2 className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.3em]">
              5軸ギャップ分析 — vs {primaryCompetitor.name}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {analysis &&
              (Object.keys(analysis) as GapAxisKey[]).map((key, i) => (
                <GapAxisRow
                  key={key}
                  axisKey={key}
                  userCount={analysis[key].userCount}
                  competitorCount={analysis[key].competitorCount}
                  lostMRR={analysis[key].lostMRR}
                  index={i}
                />
              ))}
          </div>
        </div>

        {/* Total opportunity + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="border border-emerald-900/30 rounded-xl bg-emerald-950/10 p-8 text-center"
        >
          <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.3em] mb-2">
            推定月間成長余地
          </div>
          <div className="text-5xl font-black text-emerald-400 font-mono tabular-nums mb-2">
            +¥{result.totalLostMRR.toLocaleString()}
          </div>
          <p className="text-sm text-zinc-500 font-mono mb-6 max-w-md mx-auto">
            競合が展開し、あなたがまだ持たないページ群から推定される
            月間の成長余地です。対策コンテンツを生成して成長を加速できます。
          </p>
          <button
            onClick={() =>
              router.push(
                `/dashboard/steal-back?url=${encodeURIComponent(result.targetUrl)}`
              )
            }
            className="group relative rounded-lg bg-white px-10 py-4 font-bold text-sm tracking-wider text-black transition-all hover:bg-zinc-200 hover:shadow-[0_0_40px_rgba(255,255,255,0.1)]"
          >
            <span className="relative">対策コンテンツを生成する</span>
          </button>
          <div className="text-[9px] font-mono text-zinc-700 mt-3">
            AIがワイヤーフレーム・コピー・実装コードを自動生成します
          </div>
        </motion.div>

        {/* Footer system info */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-zinc-900 text-[9px] font-mono text-zinc-800">
          <span>Supporting Your Growth v1.0</span>
          <span>5-AXIS COMPETITIVE ANALYSIS</span>
          <span>Powered by AI</span>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-black text-white font-mono text-sm text-zinc-600">
          分析中...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
