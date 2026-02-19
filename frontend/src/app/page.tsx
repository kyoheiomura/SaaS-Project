"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { RocailleCanvas } from "@/components/RocailleCanvas";

// ────────────────────────────────────────────
// SUBTITLE
// ────────────────────────────────────────────

function Subtitle() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.8 }}
      className="font-mono text-center"
    >
      <div className="text-lg tracking-wide text-white/80">
        URLを入力するだけで、競合との差分を3軸で自動分析。
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// URL INPUT — 入力フィールド
// ────────────────────────────────────────────

function UrlInput({
  url,
  setUrl,
  onSubmit,
  isAnalyzing,
}: {
  url: string;
  setUrl: (v: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isAnalyzing: boolean;
}) {
  return (
    <motion.form
      onSubmit={onSubmit}
      className="w-full max-w-xl relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.8 }}
    >
      {/* Orbit ring decoration */}
      <div className="absolute -inset-8 pointer-events-none">
        <div className="absolute inset-0 rounded-3xl border border-emerald-500/5 orbit-ring" />
      </div>

      {/* Ambient glow */}
      <div className="absolute -inset-4 rounded-2xl bg-gradient-to-r from-emerald-500/0 via-emerald-500/5 to-blue-500/0 blur-xl" />

      {/* Input container */}
      <div className="relative rounded-xl border border-zinc-700 bg-zinc-950 glow-focus transition-all duration-300">
        {/* Scan line */}
        <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
          <div className="absolute left-0 right-0 h-px bg-emerald-500/10 animate-[scan-line_4s_linear_infinite]" />
        </div>

        <div className="relative flex items-center">
          {/* Status indicator */}
          <div className="pl-4 flex items-center gap-2">
            <div className="relative">
              <div className="h-2 w-2 rounded-full bg-emerald-500" />
              <div className="absolute inset-0 h-2 w-2 rounded-full bg-emerald-500 animate-[pulse-ring_2s_ease-out_infinite]" />
            </div>
          </div>

          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="サービスサイトのURLを入力"
            required
            disabled={isAnalyzing}
            className="flex-1 bg-transparent px-4 py-5 text-lg text-white placeholder:text-zinc-500 focus:outline-none font-mono tracking-wide disabled:opacity-50"
          />

          <button
            type="submit"
            disabled={isAnalyzing}
            className="btn-slide m-2 rounded-lg bg-white px-8 py-3.5 font-bold text-sm tracking-wider text-black disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? (
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 animate-spin rounded-full border-2 border-black border-t-transparent" />
                分析中
              </span>
            ) : (
              "競合分析を開始"
            )}
          </button>
        </div>
      </div>

      {/* Helper text */}
      <div className="flex items-center justify-between mt-3 px-1">
        <span className="text-sm font-mono text-zinc-500 tracking-wide">
          URLを入れるだけで最新の競合分析レポートを作成します。
        </span>
      </div>
    </motion.form>
  );
}

// ────────────────────────────────────────────
// TERMINAL OVERLAY — 分析プロセス表示
// ────────────────────────────────────────────

interface LogLine {
  text: string;
  type: "cmd" | "info" | "success" | "warn" | "data";
  delay: number;
}

function buildLogLines(targetUrl: string): LogLine[] {
  const domain = targetUrl.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  return [
    { text: `$ analyze --target ${domain}`, type: "cmd", delay: 0 },
    { text: `[SYS] Supporting Your Growth v1.0 — 分析エンジン起動`, type: "info", delay: 400 },
    { text: `[SCAN] 対象サイト解析中: ${domain}`, type: "info", delay: 800 },
    { text: `[SCAN] sitemap.xml ... ${Math.floor(Math.random() * 200 + 50)}ページ検出`, type: "data", delay: 1300 },
    { text: `[SCAN] キーワード抽出完了: ${Math.floor(Math.random() * 30 + 15)}件`, type: "data", delay: 1800 },
    { text: `[COMP] 競合候補を特定中...`, type: "info", delay: 2300 },
    { text: `[COMP] 競合#1 分析完了 → ${Math.floor(Math.random() * 1500 + 500)}ページ`, type: "success", delay: 3000 },
    { text: `[COMP] 競合#2 分析完了 → ${Math.floor(Math.random() * 1000 + 300)}ページ`, type: "success", delay: 3600 },
    { text: `[COMP] 競合#3 分析完了 → ${Math.floor(Math.random() * 2000 + 800)}ページ`, type: "success", delay: 4200 },
    { text: `[COMP] 競合#4 分析完了 → ${Math.floor(Math.random() * 1200 + 400)}ページ`, type: "success", delay: 4600 },
    { text: `[COMP] 競合#5 分析完了 → ${Math.floor(Math.random() * 800 + 200)}ページ`, type: "success", delay: 5000 },
    { text: `[AXIS] 5軸ギャップ分析を実行中...`, type: "info", delay: 4800 },
    { text: `[AXIS] テンプレート集客力    ... 完了`, type: "data", delay: 5200 },
    { text: `[AXIS] 連携ツール集客力      ... 完了`, type: "data", delay: 5500 },
    { text: `[AXIS] 比較・防衛力          ... 完了`, type: "data", delay: 5800 },
    { text: `[AXIS] 用途別網羅性          ... 完了`, type: "data", delay: 6100 },
    { text: `[AXIS] 代替・乗り換え需要    ... 完了`, type: "data", delay: 6400 },
    { text: `[RPT] レポート生成中...`, type: "info", delay: 6900 },
    { text: `[SYS] 分析完了 — 診断レポートを表示します`, type: "success", delay: 7400 },
  ];
}

function TerminalOverlay({
  targetUrl,
  onComplete,
}: {
  targetUrl: string;
  onComplete: () => void;
}) {
  const [visibleLines, setVisibleLines] = useState(0);
  const terminalRef = useRef<HTMLDivElement>(null);
  const logLines = useRef(buildLogLines(targetUrl)).current;

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    logLines.forEach((_, i) => {
      timers.push(
        setTimeout(() => setVisibleLines(i + 1), logLines[i].delay)
      );
    });

    timers.push(
      setTimeout(onComplete, logLines[logLines.length - 1].delay + 1000)
    );

    return () => timers.forEach(clearTimeout);
  }, [logLines, onComplete]);

  useEffect(() => {
    terminalRef.current?.scrollTo(0, terminalRef.current.scrollHeight);
  }, [visibleLines]);

  const colors: Record<LogLine["type"], string> = {
    cmd: "text-emerald-400",
    info: "text-zinc-500",
    success: "text-emerald-500",
    warn: "text-yellow-500",
    data: "text-cyan-400/70",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/98 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: -10 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="w-full max-w-2xl mx-6"
      >
        {/* Title bar */}
        <div className="rounded-t-lg bg-zinc-900/80 border border-zinc-800 border-b-0 px-4 py-2.5 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)]" />
            <div className="h-3 w-3 rounded-full bg-zinc-700" />
            <div className="h-3 w-3 rounded-full bg-zinc-700" />
          </div>
          <span className="ml-3 text-[10px] text-zinc-600 font-mono uppercase tracking-widest">
            supporting your growth — analyzing
          </span>
        </div>

        {/* Body */}
        <div
          ref={terminalRef}
          className="rounded-b-lg bg-black/90 border border-zinc-800 border-t-0 p-4 h-[400px] overflow-y-auto font-mono text-xs leading-6 noise relative"
        >
          <AnimatePresence>
            {logLines.slice(0, visibleLines).map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8, filter: "blur(4px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.15 }}
                className={`${colors[line.type]} whitespace-pre`}
              >
                {line.text}
              </motion.div>
            ))}
          </AnimatePresence>
          {visibleLines < logLines.length && (
            <span className="inline-block w-1.5 h-3.5 bg-emerald-500 animate-[blink_0.6s_step-end_infinite] shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// MAIN PAGE
// ────────────────────────────────────────────

export default function Home() {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setIsAnalyzing(true);
  };

  const handleTerminalComplete = useCallback(() => {
    router.push(`/result?url=${encodeURIComponent(url.trim())}`);
  }, [router, url]);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-black text-white overflow-hidden select-none">
      {/* Terminal overlay */}
      <AnimatePresence>
        {isAnalyzing && (
          <TerminalOverlay
            targetUrl={url}
            onComplete={handleTerminalComplete}
          />
        )}
      </AnimatePresence>

      {/* Rocaille interactive decoration */}
      <RocailleCanvas />

      {/* Grid background with drift */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.015)_1px,transparent_1px)] bg-[size:48px_48px] animate-[grid-drift_60s_linear_infinite]" />

      {/* Aurora ambient glow */}
      <div className="pointer-events-none absolute inset-0 aurora-bg" />

      {/* Radial vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_70%)]" />

      {/* Noise texture */}
      <div className="pointer-events-none absolute inset-0 noise" />

      {/* Content */}
      <main className="relative z-10 flex flex-col items-center gap-10 px-6 text-center max-w-3xl pt-12">
        {/* System label */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="flex items-center gap-3 font-mono text-xs tracking-[0.35em] uppercase text-emerald-400 font-semibold"
        >
          <motion.span
            className="h-px bg-emerald-500/50"
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          Supporting Your Growth
          <motion.span
            className="h-px bg-emerald-500/50"
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
        </motion.div>

        {/* HEADLINE */}
        <motion.div
          className="space-y-5"
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-4xl font-black tracking-tight leading-[1.15] md:text-6xl lg:text-7xl">
            <span className="text-white">SaaS企業に特化した</span>
            <br />
            <span className="text-white">精密な分析で</span>
            <br />
            <span className="gradient-text">市場シェア拡大</span>
            <span className="text-white">を支援</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <Subtitle />

        {/* URL Input */}
        <UrlInput
          url={url}
          setUrl={setUrl}
          onSubmit={handleSubmit}
          isAnalyzing={isAnalyzing}
        />

        {/* Article CTA — ナーチャリング導線 */}
        <motion.a
          href="/column/"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="btn-slide w-full max-w-xl block text-center border border-zinc-800 rounded-lg px-8 py-4 text-sm font-mono text-zinc-400 tracking-wide"
        >
          SaaS企業向け　事業戦略コラムはこちら
        </motion.a>

      </main>
    </div>
  );
}
