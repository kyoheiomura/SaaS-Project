"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArticleCard,
  CategoryFilter,
  ColumnCTA,
  ColumnHero,
} from "./components";
import {
  CATEGORIES,
  MOCK_ARTICLES,
  getCategoryBySlug,
} from "./data";
import type { CategorySlug } from "./data";

// ────────────────────────────────────────────
// Sidebar — Popular Articles
// ────────────────────────────────────────────

function PopularArticles() {
  const topArticles = MOCK_ARTICLES.slice(0, 5);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white overflow-hidden">
      <div className="border-b border-zinc-200 px-4 py-3">
        <h3 className="text-zinc-900 text-sm font-bold">人気の記事</h3>
      </div>
      <ul className="divide-y divide-zinc-100">
        {topArticles.map((article, index) => (
          <li key={article.slug}>
            <Link
              href={`/column/${article.slug}`}
              className="flex gap-3 px-4 py-3 group transition-colors hover:bg-zinc-50"
            >
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-[10px] font-mono text-zinc-500 group-hover:text-emerald-500 group-hover:border-emerald-500/30 transition-colors">
                {index + 1}
              </span>
              <span className="text-zinc-600 text-xs leading-relaxed line-clamp-2 group-hover:text-zinc-900 transition-colors">
                {article.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ────────────────────────────────────────────
// Sidebar — Category Navigation
// ────────────────────────────────────────────

function CategoryNavigation() {
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    MOCK_ARTICLES.forEach((article) => {
      counts[article.category] = (counts[article.category] || 0) + 1;
    });
    return counts;
  }, []);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white overflow-hidden">
      <div className="border-b border-zinc-200 px-4 py-3">
        <h3 className="text-zinc-900 text-sm font-bold">カテゴリー</h3>
      </div>
      <ul className="divide-y divide-zinc-100">
        {CATEGORIES.map((cat) => (
          <li key={cat.slug}>
            <Link
              href={`/column?category=${cat.slug}`}
              className="flex items-center gap-3 px-4 py-2.5 group transition-colors hover:bg-zinc-50"
            >
              <span
                className="flex-shrink-0 w-2 h-2 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
              <span className="flex-1 text-zinc-700 text-xs group-hover:text-zinc-900 transition-colors">
                {cat.name}
              </span>
              <span className="text-zinc-400 text-[10px] font-mono tabular-nums">
                {categoryCounts[cat.slug] || 0}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ────────────────────────────────────────────
// Main Page
// ────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
} as const;

export default function ColumnPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredArticles = useMemo(() => {
    if (!activeCategory) return MOCK_ARTICLES;
    return MOCK_ARTICLES.filter(
      (article) => article.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero */}
      <ColumnHero
        title="SaaS企業向け 事業戦略コラム"
        subtitle="PLG戦略、SEO、競合分析、コンテンツマーケティング。SaaS事業の成長に必要なナレッジを体系的に発信しています。"
      />

      {/* Main content area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-8"
        >
          <CategoryFilter
            categories={CATEGORIES}
            activeCategory={activeCategory}
            onSelect={(slug) => setActiveCategory(slug)}
          />
        </motion.div>

        {/* 2-column layout */}
        <div className="flex gap-8">
          {/* Main — article grid */}
          <div className="flex-1 min-w-0">
            {filteredArticles.length > 0 ? (
              <motion.div
                key={activeCategory ?? "all"}
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {filteredArticles.map((article) => (
                  <motion.div key={article.slug} variants={itemVariants}>
                    <ArticleCard article={article} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-24 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-[#111] border border-[#1a1a1a] flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-zinc-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m5.231 13.481L15 17.25m-4.5-15H5.625c-.621 0-1.125.504-1.125 1.125v16.5c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9zm3.75 11.625a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                    />
                  </svg>
                </div>
                <p className="text-zinc-500 text-sm">
                  記事が見つかりませんでした
                </p>
                <button
                  onClick={() => setActiveCategory(null)}
                  className="mt-3 text-emerald-500 text-xs font-mono hover:text-emerald-400 transition-colors"
                >
                  すべての記事を表示
                </button>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block w-[300px] flex-shrink-0 space-y-6">
            <div className="sticky top-8 space-y-6">
              <ColumnCTA />
              <PopularArticles />
              <CategoryNavigation />
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom CTA (mobile-visible) */}
      <div className="lg:hidden border-t border-[#1a1a1a] px-6 py-10">
        <ColumnCTA />
      </div>
    </div>
  );
}
