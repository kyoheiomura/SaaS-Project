"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { GapStatus, Priority } from "./types";

// ────────────────────────────────────────────
// 1. ScoreGauge — Circular progress ring (0-100)
// ────────────────────────────────────────────

const GAUGE_SIZES = {
  sm: { size: 64, stroke: 4, fontSize: "text-sm" },
  md: { size: 96, stroke: 5, fontSize: "text-xl" },
  lg: { size: 140, stroke: 6, fontSize: "text-3xl" },
} as const;

function getScoreColor(score: number): string {
  if (score >= 60) return "#10b981"; // emerald-500
  if (score >= 30) return "#f59e0b"; // amber-500
  return "#f43f5e"; // rose-500
}

function getScoreColorClass(score: number): string {
  if (score >= 60) return "text-emerald-400";
  if (score >= 30) return "text-amber-400";
  return "text-rose-400";
}

export function ScoreGauge({
  score,
  size = "md",
  label,
}: {
  score: number;
  size?: "sm" | "md" | "lg";
  label?: string;
}) {
  const config = GAUGE_SIZES[size];
  const radius = (config.size - config.stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(100, score));
  const offset = circumference - (progress / 100) * circumference;
  const color = getScoreColor(score);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: config.size, height: config.size }}>
        <svg
          width={config.size}
          height={config.size}
          className="-rotate-90"
        >
          {/* Background track */}
          <circle
            cx={config.size / 2}
            cy={config.size / 2}
            r={radius}
            fill="none"
            stroke="#27272a"
            strokeWidth={config.stroke}
          />
          {/* Progress arc */}
          <motion.circle
            cx={config.size / 2}
            cy={config.size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={config.stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          />
        </svg>

        {/* Center score number */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            className={`font-mono font-black tabular-nums ${config.fontSize} ${getScoreColorClass(score)}`}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            {score}
          </motion.span>
        </div>
      </div>

      {label && (
        <span className="text-[10px] font-mono text-zinc-500 tracking-wide">
          {label}
        </span>
      )}
    </div>
  );
}

// ────────────────────────────────────────────
// 2. MetricBar — Horizontal comparison bar
// ────────────────────────────────────────────

export function MetricBar({
  label,
  userCount,
  competitorCount,
  userLabel = "自社",
  competitorLabel = "競合",
  delay = 0,
}: {
  label: string;
  userCount: number;
  competitorCount: number;
  userLabel?: string;
  competitorLabel?: string;
  delay?: number;
}) {
  const maxCount = Math.max(userCount, competitorCount, 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="space-y-3"
    >
      {/* Axis label */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-white">{label}</span>
        <span className="text-[10px] font-mono text-zinc-600 tabular-nums">
          {userCount} vs {competitorCount}
        </span>
      </div>

      {/* User bar */}
      <div>
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mb-1">
          <span>{userLabel}</span>
          <span className="tabular-nums text-emerald-400">
            {userCount}記事
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-zinc-800/60 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-emerald-500"
            initial={{ width: 0 }}
            animate={{ width: `${Math.max((userCount / maxCount) * 100, 2)}%` }}
            transition={{ duration: 0.8, ease: "easeOut", delay: delay + 0.2 }}
          />
        </div>
      </div>

      {/* Competitor bar */}
      <div>
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mb-1">
          <span>{competitorLabel}</span>
          <span className="tabular-nums text-zinc-400">
            {competitorCount}記事
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-zinc-800/60 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-zinc-400"
            initial={{ width: 0 }}
            animate={{
              width: `${Math.max((competitorCount / maxCount) * 100, 2)}%`,
            }}
            transition={{ duration: 0.8, ease: "easeOut", delay: delay + 0.35 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// 3. StatusBadge — ahead / behind / even
// ────────────────────────────────────────────

const STATUS_CONFIG: Record<
  GapStatus,
  { bg: string; text: string; icon: string; label: string }
> = {
  ahead: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    icon: "\u2191", // upward arrow
    label: "リード",
  },
  behind: {
    bg: "bg-rose-500/10",
    text: "text-rose-400",
    icon: "\u2193", // downward arrow
    label: "不足",
  },
  even: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    icon: "\u2194", // left-right arrow
    label: "同等",
  },
};

export function StatusBadge({
  status,
  detail,
}: {
  status: GapStatus;
  detail?: string;
}) {
  const config = STATUS_CONFIG[status];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-mono font-semibold tracking-wide ${config.bg} ${config.text}`}
    >
      <span>{config.icon}</span>
      <span>{detail || config.label}</span>
    </span>
  );
}

// ────────────────────────────────────────────
// 4. PriorityBadge — high / medium / low
// ────────────────────────────────────────────

const PRIORITY_CONFIG: Record<
  Priority,
  { bg: string; text: string; label: string }
> = {
  high: {
    bg: "bg-rose-500/10",
    text: "text-rose-400",
    label: "High",
  },
  medium: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    label: "Medium",
  },
  low: {
    bg: "bg-zinc-500/10",
    text: "text-zinc-400",
    label: "Low",
  },
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const config = PRIORITY_CONFIG[priority];

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-mono font-semibold tracking-wide ${config.bg} ${config.text}`}
    >
      {config.label}
    </span>
  );
}

// ────────────────────────────────────────────
// 5. LockOverlay — Premium content gate
// ────────────────────────────────────────────

export function LockOverlay({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="relative">
      {/* Blurred content */}
      {children && (
        <div className="select-none pointer-events-none blur-sm opacity-40">
          {children}
        </div>
      )}

      {/* Glass overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 rounded-xl bg-zinc-950/60 backdrop-blur-md border border-zinc-800/50">
        {/* Lock icon */}
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/80">
          <svg
            className="h-6 w-6 text-zinc-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
            />
          </svg>
        </div>

        {/* CTA text */}
        <div className="text-center space-y-2 px-6">
          <p className="text-sm font-bold text-white">
            詳細レポートはプレミアムプランで確認できます
          </p>
          <p className="text-[11px] text-zinc-500 leading-relaxed">
            2社目以降の競合分析レポートはアップグレードで解放されます。
          </p>
        </div>

        {/* Upgrade button */}
        <button className="btn-slide rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-6 py-2.5 text-sm font-bold text-emerald-400 tracking-wide transition-all hover:bg-emerald-500/20 hover:border-emerald-500/50 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          アップグレードして詳細を確認
        </button>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// 6. SectionHeader — Consistent section headers
// ────────────────────────────────────────────

export function SectionHeader({
  icon,
  title,
  subtitle,
}: {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      className="flex items-start gap-3 border-l-2 border-emerald-500 pl-4 py-1"
    >
      {icon && (
        <span className="flex h-6 w-6 shrink-0 items-center justify-center text-emerald-400">
          {icon}
        </span>
      )}
      <div>
        <h2 className="text-base font-black tracking-tight text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// 7. DataDisclaimer — Accuracy warning
// ────────────────────────────────────────────

export function DataDisclaimer() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="flex items-start gap-3 rounded-lg border border-amber-500/15 bg-amber-500/5 px-4 py-3"
    >
      {/* Warning icon */}
      <svg
        className="h-4 w-4 shrink-0 text-amber-400 mt-0.5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
        />
      </svg>

      <p className="text-[11px] text-amber-200/80 leading-relaxed">
        本データはサイトマップ解析に基づく推定値です。実際の数値と異なる場合があります。
      </p>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// 8. BackToResults — Navigation back link
// ────────────────────────────────────────────

export function BackToResults() {
  return (
    <Link
      href="/result"
      className="group inline-flex items-center gap-2 text-sm font-mono text-zinc-500 hover:text-emerald-400 transition-colors"
    >
      <motion.span
        className="inline-block"
        whileHover={{ x: -3 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
          />
        </svg>
      </motion.span>
      <span className="tracking-wide">
        診断結果一覧に戻る
      </span>
    </Link>
  );
}
