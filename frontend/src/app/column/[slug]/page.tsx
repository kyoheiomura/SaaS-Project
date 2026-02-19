"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ColumnArticle,
  MOCK_ARTICLES,
  CATEGORIES,
  getCategoryBySlug,
  CategorySlug,
} from "../data";
import { CategoryBadge, ColumnCTA, ArticleCard } from "../components";

// ────────────────────────────────────────────
// TOC item type
// ────────────────────────────────────────────

interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

// ────────────────────────────────────────────
// Parse headings from HTML content
// ────────────────────────────────────────────

function parseHeadings(html: string): TocItem[] {
  const regex = /<(h[23])(?:\s[^>]*)?>(.*?)<\/\1>/gi;
  const items: TocItem[] = [];
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = regex.exec(html)) !== null) {
    const level = match[1].toLowerCase() === "h2" ? 2 : 3;
    const text = match[2].replace(/<[^>]*>/g, "").trim();
    const id = `heading-${index}`;
    items.push({ id, text, level });
    index++;
  }

  return items;
}

// ────────────────────────────────────────────
// Inject IDs into HTML headings for anchor links
// ────────────────────────────────────────────

function injectHeadingIds(html: string): string {
  let index = 0;
  return html.replace(/<(h[23])(\s[^>]*)?>/gi, (_, tag, attrs) => {
    const id = `heading-${index}`;
    index++;
    return `<${tag}${attrs || ""} id="${id}">`;
  });
}

// ────────────────────────────────────────────
// Format date
// ────────────────────────────────────────────

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

// ────────────────────────────────────────────
// Get next funnel phase articles
// ────────────────────────────────────────────

const FUNNEL_ORDER = [
  "awareness",
  "saas-trends",
  "seo-organic",
  "plg-strategy",
  "how-to",
  "competitive-analysis",
  "case-studies",
  "tool-promotion",
];

function getNextFunnelArticles(
  currentCategory: CategorySlug,
  currentSlug: string,
  count: number
): ColumnArticle[] {
  const currentIdx = FUNNEL_ORDER.indexOf(currentCategory);
  if (currentIdx === -1 || currentIdx >= FUNNEL_ORDER.length - 1) return [];

  const nextCategories = FUNNEL_ORDER.slice(currentIdx + 1);
  const results: ColumnArticle[] = [];

  for (const cat of nextCategories) {
    const articles = MOCK_ARTICLES.filter(
      (a) => a.category === cat && a.slug !== currentSlug
    );
    results.push(...articles);
    if (results.length >= count) break;
  }

  return results.slice(0, count);
}

// ────────────────────────────────────────────
// Prev / Next article helpers
// ────────────────────────────────────────────

function getAdjacentArticles(slug: string) {
  const idx = MOCK_ARTICLES.findIndex((a) => a.slug === slug);
  return {
    prev: idx > 0 ? MOCK_ARTICLES[idx - 1] : null,
    next: idx < MOCK_ARTICLES.length - 1 ? MOCK_ARTICLES[idx + 1] : null,
  };
}

// ────────────────────────────────────────────
// SIDEBAR TOC with IntersectionObserver
// ────────────────────────────────────────────

function SidebarToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0.1 }
    );

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [items]);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-5">
      <h3 className="text-sm font-bold text-white mb-3">目次</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleClick(item.id)}
              className={`text-left text-sm leading-relaxed transition-colors duration-200 w-full ${
                item.level === 3 ? "pl-4" : ""
              } ${
                activeId === item.id
                  ? "text-emerald-500 font-bold"
                  : "text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {item.text}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

// ────────────────────────────────────────────
// INLINE TOC (main column)
// ────────────────────────────────────────────

function InlineToc({ items }: { items: TocItem[] }) {
  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-6 mb-8">
      <h2 className="text-base font-bold text-white mb-4">目次</h2>
      <ol className="space-y-2">
        {items.map((item, i) => (
          <li key={item.id}>
            <button
              onClick={() => handleClick(item.id)}
              className={`text-left text-sm leading-relaxed text-zinc-400 hover:text-emerald-500 transition-colors duration-200 w-full ${
                item.level === 3 ? "pl-6" : ""
              }`}
            >
              {item.level === 2 && (
                <span className="text-emerald-500 mr-2 font-mono text-xs">
                  {items.filter((t, j) => t.level === 2 && j <= i).length}.
                </span>
              )}
              {item.text}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

// ────────────────────────────────────────────
// MID-ARTICLE CTA
// ────────────────────────────────────────────

function MidArticleCta() {
  return (
    <div className="my-10 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg overflow-hidden">
      <div className="h-1 bg-emerald-500" />
      <div className="p-6 md:p-8 text-center">
        <p className="text-white font-bold text-lg mb-2">
          あなたのSaaSのコンテンツ競争力を無料で診断しませんか？
        </p>
        <p className="text-zinc-500 text-sm mb-6">
          URLを入力するだけで、競合との差分を5軸で自動分析します。
        </p>
        <Link
          href="/"
          className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm px-8 py-3 rounded-lg transition-colors duration-200"
        >
          無料で診断する
        </Link>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// AUTHOR BLOCK
// ────────────────────────────────────────────

function AuthorBlock({ author }: { author: ColumnArticle["author"] }) {
  return (
    <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-6 mt-10">
      <div className="flex items-start gap-5">
        {/* Avatar */}
        {author.avatarUrl ? (
          <img
            src={author.avatarUrl}
            alt={author.name}
            className="w-20 h-20 rounded-full object-cover shrink-0"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-[#222] shrink-0 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-zinc-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="font-bold text-white">{author.name}</p>
          <p className="text-zinc-500 text-sm mt-0.5">{author.title}</p>
          <p className="text-zinc-400 text-sm mt-2 leading-relaxed">
            {author.bio}
          </p>

          {/* Social links */}
          {(author.twitter || author.linkedin) && (
            <div className="flex items-center gap-4 mt-3">
              {author.twitter && (
                <a
                  href={author.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-emerald-500 transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              )}
              {author.linkedin && (
                <a
                  href={author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-500 hover:text-emerald-500 transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ────────────────────────────────────────────
// 404 NOT FOUND
// ────────────────────────────────────────────

function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen bg-black flex items-center justify-center px-6"
    >
      <div className="text-center">
        <p className="text-6xl font-bold text-zinc-800 mb-4">404</p>
        <h1 className="text-xl font-bold text-white mb-2">
          記事が見つかりませんでした
        </h1>
        <p className="text-zinc-500 mb-8">
          お探しの記事は存在しないか、削除された可能性があります。
        </p>
        <Link
          href="/column"
          className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm px-6 py-3 rounded-lg transition-colors duration-200"
        >
          コラム一覧に戻る
        </Link>
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// ARTICLE CONTENT STYLES
// ────────────────────────────────────────────

const articleStyles = `
  .article-content h2 {
    font-size: 1.25rem;
    font-weight: 700;
    color: #ffffff;
    margin-top: 2.5rem;
    margin-bottom: 1rem;
    padding-left: 1rem;
    border-left: 4px solid #10b981;
    line-height: 1.4;
  }
  .article-content h3 {
    font-size: 1.125rem;
    font-weight: 600;
    color: #ffffff;
    margin-top: 2rem;
    margin-bottom: 0.75rem;
    line-height: 1.4;
  }
  .article-content p {
    color: #d4d4d8;
    line-height: 1.8;
    margin-bottom: 1rem;
  }
  .article-content ul,
  .article-content ol {
    color: #d4d4d8;
    padding-left: 1.5rem;
    margin-bottom: 1rem;
  }
  .article-content ul {
    list-style-type: disc;
  }
  .article-content ol {
    list-style-type: decimal;
  }
  .article-content li {
    margin-bottom: 0.5rem;
    line-height: 1.8;
  }
  .article-content ul ul,
  .article-content ol ol,
  .article-content ul ol,
  .article-content ol ul {
    margin-top: 0.5rem;
    margin-bottom: 0;
  }
  .article-content blockquote {
    border-left: 2px solid #52525b;
    background-color: #111111;
    border-radius: 0 0.5rem 0.5rem 0;
    padding: 1rem;
    margin: 1rem 0;
    color: #a1a1aa;
    font-style: italic;
  }
  .article-content blockquote p {
    margin-bottom: 0;
    color: #a1a1aa;
  }
  .article-content code {
    background-color: #111111;
    color: #10b981;
    padding: 0.125rem 0.375rem;
    border-radius: 0.25rem;
    font-size: 0.875rem;
    font-family: var(--font-ibm-mono), monospace;
  }
  .article-content pre {
    background-color: #111111;
    border-radius: 0.5rem;
    padding: 1rem;
    margin: 1rem 0;
    overflow-x: auto;
  }
  .article-content pre code {
    background: none;
    padding: 0;
    font-size: 0.875rem;
  }
  .article-content a {
    color: #10b981;
    text-decoration: underline;
    text-underline-offset: 2px;
    transition: color 0.2s;
  }
  .article-content a:hover {
    color: #34d399;
  }
  .article-content strong {
    color: #ffffff;
    font-weight: 600;
  }
  .article-content table {
    width: 100%;
    border-collapse: collapse;
    margin: 1rem 0;
  }
  .article-content th,
  .article-content td {
    border: 1px solid #27272a;
    padding: 0.5rem 0.75rem;
    text-align: left;
    color: #d4d4d8;
    font-size: 0.875rem;
  }
  .article-content th {
    background-color: #111111;
    color: #ffffff;
    font-weight: 600;
  }
  .article-content img {
    border-radius: 0.5rem;
    margin: 1rem 0;
    max-width: 100%;
    height: auto;
  }
  .article-content hr {
    border: none;
    border-top: 1px solid #27272a;
    margin: 2rem 0;
  }
`;

// ────────────────────────────────────────────
// MAIN PAGE COMPONENT
// ────────────────────────────────────────────

export default function ColumnArticlePage() {
  const params = useParams();
  const slug = params.slug as string;

  // Find article
  const article = useMemo(
    () => MOCK_ARTICLES.find((a) => a.slug === slug) || null,
    [slug]
  );

  // Parse headings and prepare content
  const tocItems = useMemo(
    () => (article ? parseHeadings(article.content) : []),
    [article]
  );

  const processedContent = useMemo(
    () => (article ? injectHeadingIds(article.content) : ""),
    [article]
  );

  // Category info
  const category = useMemo(
    () => (article ? getCategoryBySlug(article.category) : null),
    [article]
  );

  // Related articles: same category
  const sameCategoryArticles = useMemo(() => {
    if (!article) return [];
    return MOCK_ARTICLES.filter(
      (a) => a.category === article.category && a.slug !== article.slug
    ).slice(0, 3);
  }, [article]);

  // Next funnel step articles
  const nextStepArticles = useMemo(() => {
    if (!article) return [];
    return getNextFunnelArticles(article.category, article.slug, 3);
  }, [article]);

  // Prev / Next
  const { prev, next } = useMemo(
    () => getAdjacentArticles(slug),
    [slug]
  );

  // Scroll ref for sidebar
  const contentRef = useRef<HTMLDivElement>(null);

  // ── 404 ──
  if (!article || !category) {
    return <NotFound />;
  }

  // ── Split content for mid-article CTA ──
  // Insert the CTA roughly halfway through the content
  const contentParts = useMemo(() => {
    const headingMatches = [...processedContent.matchAll(/<h2[\s>]/gi)];
    if (headingMatches.length >= 3) {
      const midIndex = Math.floor(headingMatches.length / 2);
      const splitPos = headingMatches[midIndex].index!;
      return [
        processedContent.slice(0, splitPos),
        processedContent.slice(splitPos),
      ];
    }
    return [processedContent];
  }, [processedContent]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: articleStyles }} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="min-h-screen bg-black"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* ── 1. Breadcrumb ── */}
          <nav className="mb-8">
            <ol className="flex items-center flex-wrap gap-1 text-sm text-zinc-500">
              <li>
                <Link
                  href="/"
                  className="hover:text-emerald-500 transition-colors duration-200"
                >
                  トップ
                </Link>
              </li>
              <li className="mx-1">&gt;</li>
              <li>
                <Link
                  href="/column"
                  className="hover:text-emerald-500 transition-colors duration-200"
                >
                  コラム
                </Link>
              </li>
              <li className="mx-1">&gt;</li>
              <li>
                <Link
                  href={`/column?category=${article.category}`}
                  className="hover:text-emerald-500 transition-colors duration-200"
                >
                  {category.name}
                </Link>
              </li>
              <li className="mx-1">&gt;</li>
              <li className="text-zinc-400 truncate max-w-[200px] sm:max-w-xs">
                {article.title}
              </li>
            </ol>
          </nav>

          {/* ── 2. Article Header ── */}
          <motion.header
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8"
          >
            <div className="mb-4">
              <CategoryBadge category={category} />
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-6">
              {article.title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500 mb-8">
              {/* Published date */}
              <span className="flex items-center gap-1.5">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                {formatDate(article.publishedAt)}
              </span>

              {/* Updated date */}
              {article.updatedAt && article.updatedAt !== article.publishedAt && (
                <span className="flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  {formatDate(article.updatedAt)}
                </span>
              )}

              {/* Reading time */}
              <span className="flex items-center gap-1.5">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                {article.readingTime}分で読めます
              </span>
            </div>

            {/* Featured image placeholder */}
            {article.thumbnailUrl ? (
              <div className="relative aspect-video rounded-lg overflow-hidden mb-8">
                <img
                  src={article.thumbnailUrl}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
            ) : (
              <div className="relative aspect-video bg-[#111] rounded-lg mb-8 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-zinc-800 font-mono text-sm tracking-widest uppercase">
                    {category.name}
                  </div>
                </div>
              </div>
            )}
          </motion.header>

          {/* ── 3. Two-column layout ── */}
          <div className="flex gap-10" ref={contentRef}>
            {/* Main column */}
            <motion.main
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex-1 min-w-0"
            >
              {/* Inline TOC */}
              {tocItems.length > 0 && <InlineToc items={tocItems} />}

              {/* Article body */}
              <div className="article-content">
                {contentParts.length > 1 ? (
                  <>
                    <div
                      dangerouslySetInnerHTML={{ __html: contentParts[0] }}
                    />
                    <MidArticleCta />
                    <div
                      dangerouslySetInnerHTML={{ __html: contentParts[1] }}
                    />
                  </>
                ) : (
                  <>
                    <div
                      dangerouslySetInnerHTML={{ __html: contentParts[0] }}
                    />
                    <MidArticleCta />
                  </>
                )}
              </div>

              {/* Author block */}
              <AuthorBlock author={article.author} />

              {/* ── Related articles ── */}
              <section className="mt-12">
                <h2 className="text-xl font-bold text-white mb-6">関連記事</h2>

                {/* Same category */}
                {sameCategoryArticles.length > 0 && (
                  <div className="mb-8">
                    <h3 className="text-base font-semibold text-zinc-400 mb-4">
                      同じカテゴリの記事
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {sameCategoryArticles.map((a) => (
                        <ArticleCard key={a.slug} article={a} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Next funnel step */}
                {nextStepArticles.length > 0 && (
                  <div>
                    <h3 className="text-base font-semibold text-zinc-400 mb-4">
                      次のステップ
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {nextStepArticles.map((a) => (
                        <ArticleCard key={a.slug} article={a} />
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* ── Prev / Next navigation ── */}
              <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 mb-8">
                {prev ? (
                  <Link
                    href={`/column/${prev.slug}`}
                    className="group bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-4 hover:border-emerald-500 transition-colors duration-200"
                  >
                    <span className="text-xs text-zinc-500 group-hover:text-emerald-500 transition-colors duration-200">
                      &larr; 前の記事
                    </span>
                    <p className="text-sm text-white mt-1 line-clamp-2">
                      {prev.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}
                {next ? (
                  <Link
                    href={`/column/${next.slug}`}
                    className="group bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-4 text-right hover:border-emerald-500 transition-colors duration-200"
                  >
                    <span className="text-xs text-zinc-500 group-hover:text-emerald-500 transition-colors duration-200">
                      次の記事 &rarr;
                    </span>
                    <p className="text-sm text-white mt-1 line-clamp-2">
                      {next.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}
              </nav>
            </motion.main>

            {/* ── Sidebar ── */}
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hidden lg:block w-[280px] shrink-0"
            >
              <div className="sticky top-24 space-y-6">
                {/* Sidebar TOC */}
                {tocItems.length > 0 && <SidebarToc items={tocItems} />}

                {/* Sidebar CTA */}
                <ColumnCTA />
              </div>
            </motion.aside>
          </div>
        </div>
      </motion.div>
    </>
  );
}
