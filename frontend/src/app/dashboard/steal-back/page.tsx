"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ChevronDown,
  ChevronUp,
  Layout,
  Type,
  Code,
  Loader2,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import type {
  AnalysisResult,
  GapAxisKey,
  GapAxisScore,
  RemediationContent,
} from "@/types/analysis";
import { GAP_AXIS_LABELS } from "@/types/analysis";

// ────────────────────────────────────────────
// STATUS BAR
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
            コンテンツ生成モード
          </span>
        </div>
        <div className="font-mono">
          <span className="text-xs text-zinc-500 mr-3">推定成長余地</span>
          <span className="text-xl font-bold text-emerald-400 tabular-nums">
            +¥{current.toLocaleString()}
          </span>
        </div>
        <div className="text-[10px] font-mono text-zinc-700 tabular-nums">
          GENERATING
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// TAB TYPES
// ────────────────────────────────────────────

type TabKey = "wireframe" | "copywriting" | "code";

const TABS: { key: TabKey; label: string; icon: typeof Layout }[] = [
  { key: "wireframe", label: "ワイヤーフレーム", icon: Layout },
  { key: "copywriting", label: "コピー", icon: Type },
  { key: "code", label: "実装コード", icon: Code },
];

// ────────────────────────────────────────────
// WIREFRAME TAB CONTENT
// ────────────────────────────────────────────

function WireframeTab({ content }: { content: RemediationContent }) {
  return (
    <div className="space-y-3">
      {content.wireframe.map((section) => (
        <div
          key={section.order}
          className="flex items-start gap-3 p-3 border border-zinc-800/40 rounded-lg bg-zinc-950/30"
        >
          <div className="flex-shrink-0 h-6 w-6 rounded bg-zinc-800 flex items-center justify-center text-[10px] font-mono text-zinc-400">
            {section.order}
          </div>
          <div>
            <div className="text-sm font-bold text-white">{section.name}</div>
            <div className="text-xs text-zinc-500 mt-0.5">
              {section.description}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ────────────────────────────────────────────
// COPYWRITING TAB CONTENT
// ────────────────────────────────────────────

function CopywritingTab({ content }: { content: RemediationContent }) {
  return (
    <div className="space-y-4">
      <div className="p-4 border border-zinc-800/40 rounded-lg bg-zinc-950/30">
        <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider mb-1">
          HEADLINE
        </div>
        <div className="text-lg font-bold text-white">
          {content.copywriting.headline}
        </div>
      </div>
      <div className="p-4 border border-zinc-800/40 rounded-lg bg-zinc-950/30">
        <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider mb-1">
          BODY
        </div>
        <div className="text-sm text-zinc-300 leading-relaxed">
          {content.copywriting.body}
        </div>
      </div>
      <div className="p-4 border border-emerald-900/30 rounded-lg bg-emerald-950/10">
        <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider mb-1">
          CTA
        </div>
        <div className="text-sm font-bold text-emerald-400">
          {content.copywriting.cta}
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// CODE TAB CONTENT
// ────────────────────────────────────────────

function CodeTab({ content }: { content: RemediationContent }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(content.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [content.code]);

  return (
    <div className="relative">
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 text-[10px] font-mono text-zinc-500 hover:text-white border border-zinc-800 rounded px-2 py-1 transition-colors"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
      <pre className="p-4 border border-zinc-800/40 rounded-lg bg-zinc-950/50 overflow-x-auto text-xs text-zinc-300 font-mono leading-relaxed max-h-96 overflow-y-auto">
        <code>{content.code}</code>
      </pre>
    </div>
  );
}

// ────────────────────────────────────────────
// GAP AXIS CARD — expandable with tabs
// ────────────────────────────────────────────

function GapAxisCard({
  axisKey,
  score,
  url,
  index,
  onGenerated,
}: {
  axisKey: GapAxisKey;
  score: GapAxisScore;
  url: string;
  index: number;
  onGenerated: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("wireframe");
  const [content, setContent] = useState<RemediationContent | null>(null);
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const gap = score.competitorCount - score.userCount;
  const opportunity =
    gap > 100 ? "大きな成長余地" : gap > 30 ? "成長余地あり" : "改善可能";
  const oppColor =
    gap > 100
      ? "text-emerald-400"
      : gap > 30
        ? "text-blue-400"
        : "text-zinc-400";

  const handleExpand = async () => {
    const nowExpanded = !expanded;
    setExpanded(nowExpanded);

    if (nowExpanded && !content && !loading) {
      setLoading(true);
      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            url,
            axisKey,
            competitorCount: score.competitorCount,
            userCount: score.userCount,
          }),
        });
        const data: RemediationContent = await res.json();
        setContent(data);
        setGenerated(true);
        onGenerated();
      } catch (err) {
        console.error("Generation failed:", err);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1 }}
      className="border border-zinc-800/60 rounded-xl bg-zinc-950/40 overflow-hidden"
    >
      {/* Card Header */}
      <button
        onClick={handleExpand}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-zinc-900/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          {generated ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          ) : (
            <TrendingUp className={`h-4 w-4 ${oppColor}`} />
          )}
          <span
            className={`text-[10px] font-mono font-bold ${oppColor} border border-current px-1.5 py-0.5 rounded`}
          >
            {opportunity}
          </span>
          <h3 className="font-bold text-white text-sm">
            {GAP_AXIS_LABELS[axisKey]}
          </h3>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-emerald-400 font-mono text-sm font-bold tabular-nums">
            +¥{score.lostMRR.toLocaleString()}
            <span className="text-zinc-600 text-xs">/月の余地</span>
          </span>
          <div className="text-[10px] font-mono text-zinc-600">
            自社 {score.userCount} vs 競合 {score.competitorCount}
          </div>
          {expanded ? (
            <ChevronUp className="h-4 w-4 text-zinc-600" />
          ) : (
            <ChevronDown className="h-4 w-4 text-zinc-600" />
          )}
        </div>
      </button>

      {/* Expanded Content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="border-t border-zinc-800/40 p-5">
              {loading ? (
                <div className="flex items-center justify-center gap-3 py-12">
                  <Loader2 className="h-5 w-5 text-emerald-500 animate-spin" />
                  <span className="text-sm font-mono text-zinc-500">
                    コンテンツを生成中...
                  </span>
                </div>
              ) : content ? (
                <div>
                  {/* Tabs */}
                  <div className="flex gap-1 mb-4 border-b border-zinc-800/40 pb-3">
                    {TABS.map((tab) => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.key;
                      return (
                        <button
                          key={tab.key}
                          onClick={() => setActiveTab(tab.key)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                            isActive
                              ? "bg-zinc-800 text-white"
                              : "text-zinc-600 hover:text-zinc-400"
                          }`}
                        >
                          <Icon className="h-3 w-3" />
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Tab Content */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      {activeTab === "wireframe" && (
                        <WireframeTab content={content} />
                      )}
                      {activeTab === "copywriting" && (
                        <CopywritingTab content={content} />
                      )}
                      {activeTab === "code" && <CodeTab content={content} />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// GENERATION PROGRESS
// ────────────────────────────────────────────

function GenerationProgress({
  addressed,
  total,
}: {
  addressed: number;
  total: number;
}) {
  const pct = total > 0 ? (addressed / total) * 100 : 0;

  return (
    <div className="border border-zinc-800/40 rounded-lg bg-zinc-950/30 p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-wider">
          生成進捗
        </div>
        <div className="font-mono text-sm">
          <span className="text-white font-bold">{addressed}</span>
          <span className="text-zinc-600">/{total} 軸</span>
        </div>
      </div>
      <div className="h-2 rounded-full bg-zinc-900 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500"
        />
      </div>
      <div className="text-[10px] font-mono text-zinc-700 mt-1.5">
        {addressed === total
          ? "全軸の対策コンテンツ生成完了"
          : `残り${total - addressed}軸 — カードをクリックしてコンテンツを生成`}
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// MAIN CONTENT
// ────────────────────────────────────────────

function StealBackContent() {
  const searchParams = useSearchParams();
  const targetUrl = searchParams.get("url") || "";
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [addressedCount, setAddressedCount] = useState(0);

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

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
        <div className="flex flex-col items-center gap-6">
          <div className="relative h-16 w-16">
            <div className="absolute inset-0 rounded-full border-2 border-zinc-800" />
            <div className="absolute inset-0 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
          </div>
          <div className="text-center">
            <p className="text-sm font-mono text-zinc-400">
              コンテンツ生成エンジンを準備中
            </p>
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
  if (!analysis) return null;

  const axisKeys = Object.keys(analysis) as GapAxisKey[];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Status Bar */}
      <StatusBar base={result.totalLostMRR} />

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-[0.3em] font-bold">
                コンテンツ生成
              </span>
            </div>
            <h1 className="text-2xl font-bold font-mono text-white">
              対策コンテンツの生成
            </h1>
            <div className="text-[10px] font-mono text-zinc-700 mt-1">
              {decodeURIComponent(result.targetUrl)} vs{" "}
              {primaryCompetitor.name}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest mb-1">
              推定成長余地
            </div>
            <div className="text-2xl font-black text-emerald-400 font-mono tabular-nums">
              +¥{result.totalLostMRR.toLocaleString()}
              <span className="text-zinc-600 text-sm">/月</span>
            </div>
          </div>
        </motion.div>

        {/* Generation Progress */}
        <div className="mb-6">
          <GenerationProgress
            addressed={addressedCount}
            total={axisKeys.length}
          />
        </div>

        {/* Axis Cards */}
        <div className="space-y-3 mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <h2 className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.3em]">
              対策コンテンツ生成 — 各軸をクリックして展開
            </h2>
          </div>
          {axisKeys.map((key, i) => (
            <GapAxisCard
              key={key}
              axisKey={key}
              score={analysis[key]}
              url={result.targetUrl}
              index={i}
              onGenerated={() =>
                setAddressedCount((prev) => prev + 1)
              }
            />
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-900 text-[9px] font-mono text-zinc-800">
          <span>Supporting Your Growth v1.0</span>
          <span>AI CONTENT GENERATION ENGINE</span>
          <span>Powered by AI</span>
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// PAGE EXPORT
// ────────────────────────────────────────────

export default function StealBackPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-black text-white font-mono text-sm text-zinc-600">
          準備中...
        </div>
      }
    >
      <StealBackContent />
    </Suspense>
  );
}
