"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ColumnArticle, Category } from "./data";
import { getCategoryBySlug } from "./data";

// ────────────────────────────────────────────
// CategoryBadge
// ────────────────────────────────────────────

export function CategoryBadge({
  category,
  size = "sm",
}: {
  category: Category;
  size?: "sm" | "md";
}) {
  const sizeClasses =
    size === "sm"
      ? "px-2.5 py-0.5 text-[10px]"
      : "px-3 py-1 text-xs";

  return (
    <span
      className={`inline-block rounded-full font-mono tracking-wide ${sizeClasses}`}
      style={{
        backgroundColor: `${category.color}20`,
        color: category.color,
      }}
    >
      {category.name}
    </span>
  );
}

// ────────────────────────────────────────────
// ArticleCard
// ────────────────────────────────────────────

export function ArticleCard({ article }: { article: ColumnArticle }) {
  const category = getCategoryBySlug(article.category);

  return (
    <motion.div
      whileHover={{ scale: 1.06, y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
    >
      <Link
        href={`/column/${article.slug}`}
        className="group block overflow-hidden rounded-lg border border-zinc-200 bg-white transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5),0_0_20px_rgba(255,255,255,0.05)] hover:border-zinc-300"
      >
        {/* Thumbnail placeholder */}
        <div className="relative aspect-video bg-zinc-100 overflow-hidden">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              background: category
                ? `linear-gradient(135deg, ${category.color}40 0%, transparent 60%)`
                : undefined,
            }}
          />
          <div className="absolute bottom-3 left-3">
            {category && <CategoryBadge category={category} />}
          </div>
          {/* Decorative grid lines */}
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="h-full w-full bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:24px_24px]" />
          </div>
        </div>

        {/* Body */}
        <div className="p-4 space-y-2">
          <h3 className="text-zinc-900 font-bold text-sm leading-snug line-clamp-2 group-hover:text-zinc-700 transition-colors">
            {article.title}
          </h3>
          <p className="text-zinc-500 text-xs leading-relaxed line-clamp-2">
            {article.excerpt}
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-zinc-200 px-4 py-2.5">
          <span className="text-zinc-400 text-[11px] font-mono">
            {article.readingTime}分で読める
          </span>
          <span className="text-zinc-400 text-[11px] font-mono tabular-nums">
            {article.publishedAt}
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// CategoryFilter
// ────────────────────────────────────────────

export function CategoryFilter({
  categories,
  activeCategory,
  onSelect,
}: {
  categories: Category[];
  activeCategory: string | null;
  onSelect: (slug: string | null) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {/* "All" button */}
      <button
        onClick={() => onSelect(null)}
        className={`rounded-full px-4 py-1.5 text-xs font-mono tracking-wide transition-all duration-200 border ${
          activeCategory === null
            ? "border-emerald-500 bg-emerald-500/10 text-emerald-400"
            : "border-[#1a1a1a] bg-transparent text-zinc-500 hover:border-[#333] hover:text-zinc-300"
        }`}
      >
        すべて
      </button>

      {categories.map((cat) => {
        const isActive = activeCategory === cat.slug;
        return (
          <button
            key={cat.slug}
            onClick={() => onSelect(cat.slug)}
            className="rounded-full px-4 py-1.5 text-xs font-mono tracking-wide transition-all duration-200 border"
            style={{
              borderColor: isActive ? cat.color : "#1a1a1a",
              backgroundColor: isActive ? `${cat.color}15` : "transparent",
              color: isActive ? cat.color : "#71717a",
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.borderColor = "#333";
                (e.currentTarget as HTMLElement).style.color = "#d4d4d8";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.borderColor = "#1a1a1a";
                (e.currentTarget as HTMLElement).style.color = "#71717a";
              }
            }}
          >
            {cat.name}
          </button>
        );
      })}
    </div>
  );
}

// ────────────────────────────────────────────
// ColumnCTA
// ────────────────────────────────────────────

export function ColumnCTA() {
  return (
    <div className="relative rounded-lg border border-zinc-200 bg-white overflow-hidden">
      {/* Top accent gradient */}
      <div className="h-[2px] w-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-600" />

      <div className="p-5 space-y-4">
        <p className="text-zinc-900 text-sm font-bold leading-relaxed">
          あなたのSaaSのコンテンツ競争力を無料で診断しませんか？
        </p>
        <p className="text-zinc-500 text-xs leading-relaxed">
          URLを入力するだけで、競合との差分を5軸で自動分析。データに基づいた改善提案を即座にお届けします。
        </p>

        <Link
          href="/"
          className="group relative block w-full rounded-md bg-gradient-to-r from-emerald-600 to-emerald-500 px-4 py-2.5 text-center text-sm font-bold text-white transition-all duration-300 hover:shadow-[0_0_24px_rgba(16,185,129,0.3)]"
        >
          <span className="relative z-10">無料で診断する</span>
        </Link>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// ColumnHero
// ────────────────────────────────────────────

export function ColumnHero({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative border-b border-[#1a1a1a] bg-black overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/[0.03] via-transparent to-transparent" />

      <div className="relative max-w-5xl mx-auto px-6 py-16 md:py-24 text-center space-y-6">
        {/* System label */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 font-mono text-[10px] tracking-[0.4em] uppercase text-zinc-600"
        >
          <span className="h-px w-8 bg-zinc-700" />
          Column
          <span className="h-px w-8 bg-zinc-700" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
          className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight"
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-zinc-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Link
            href="/"
            className="btn-slide inline-block rounded-lg border border-zinc-800 px-8 py-3 text-sm font-mono text-zinc-400 tracking-wide"
          >
            無料で競合分析を始める
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
