"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PlanComparison } from "@/app/result/PlanComparison";

// ────────────────────────────────────────────
// Animation variants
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
// FAQ Data
// ────────────────────────────────────────────

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "無料プランだけでも使えますか？",
    answer:
      "はい、1社分の競合レポートは完全無料でご利用いただけます。クレジットカードの登録も不要です。",
  },
  {
    question: "プレミアムプランはいつでも解約できますか？",
    answer:
      "はい、いつでも解約可能です。解約後も当月末までご利用いただけます。",
  },
  {
    question: "分析データはどのくらい正確ですか？",
    answer:
      "サイトマップ解析に基づく推定値ですが、手動補正機能で正確な値に修正できます。",
  },
  {
    question: "請求書払いに対応していますか？",
    answer:
      "はい、年間プランをご契約の場合、請求書払いに対応しています。お問い合わせください。",
  },
];

// ────────────────────────────────────────────
// FAQ Accordion Item
// ────────────────────────────────────────────

function FaqAccordion({
  item,
  isOpen,
  onToggle,
  index,
}: {
  item: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
      className="border-b border-zinc-800 last:border-b-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group cursor-pointer"
      >
        <span className="text-sm font-bold text-white pr-4 group-hover:text-emerald-400 transition-colors">
          {item.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="shrink-0 flex items-center justify-center h-6 w-6 rounded-full border border-zinc-700 text-zinc-500 group-hover:border-emerald-500/40 group-hover:text-emerald-400 transition-colors"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <line x1="6" y1="2" x2="6" y2="10" />
            <line x1="2" y1="6" x2="10" y2="6" />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-sm text-zinc-400 leading-relaxed pb-5 pr-10">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// MAIN PAGE
// ────────────────────────────────────────────

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-emerald-500/20">
      {/* ── Background layers ── */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.015)_1px,transparent_1px)] bg-[size:48px_48px]" />
        {/* Radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,black_70%)]" />
        {/* Noise */}
        <div className="absolute inset-0 noise" />
      </div>

      {/* ── Content ── */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 py-16 space-y-20">
        {/* ────────────────────────────────────── */}
        {/* 1. HEADER                              */}
        {/* ────────────────────────────────────── */}
        <motion.section
          custom={0}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="text-center space-y-5 pt-8"
        >
          {/* System label */}
          <div className="flex items-center justify-center gap-3 font-mono text-[10px] tracking-[0.5em] uppercase text-zinc-600">
            <motion.span
              className="h-px bg-zinc-700"
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
            Supporting Your Growth
            <motion.span
              className="h-px bg-zinc-700"
              initial={{ width: 0 }}
              animate={{ width: 48 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
            料金プラン
          </h1>

          {/* Subtitle */}
          <p className="text-sm md:text-base font-mono text-zinc-400 max-w-lg mx-auto leading-relaxed">
            シンプルな料金体系で、あなたのSaaS事業の成長を支援します
          </p>
        </motion.section>

        {/* ────────────────────────────────────── */}
        {/* 2. PLAN COMPARISON                     */}
        {/* ────────────────────────────────────── */}
        <motion.section
          custom={1}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          <PlanComparison />
        </motion.section>

        {/* ────────────────────────────────────── */}
        {/* 3. FAQ SECTION                         */}
        {/* ────────────────────────────────────── */}
        <motion.section
          custom={2}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Section header */}
          <div className="text-center space-y-2">
            <h2 className="text-xl md:text-2xl font-black text-white tracking-tight">
              よくある質問
            </h2>
            <p className="text-xs font-mono text-zinc-600 uppercase tracking-widest">
              FAQ
            </p>
          </div>

          {/* Accordion list */}
          <div className="max-w-2xl mx-auto rounded-xl border border-zinc-800/60 bg-zinc-950/50 px-6">
            {FAQ_ITEMS.map((item, i) => (
              <FaqAccordion
                key={i}
                item={item}
                index={i}
                isOpen={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
        </motion.section>

        {/* ────────────────────────────────────── */}
        {/* 4. BOTTOM CTA                          */}
        {/* ────────────────────────────────────── */}
        <motion.section
          custom={3}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="relative rounded-xl border border-emerald-900/30 bg-emerald-950/10 overflow-hidden"
        >
          {/* Top accent line */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />

          {/* Ambient glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/[0.03] to-transparent pointer-events-none" />

          <div className="relative p-8 md:p-12 text-center space-y-5">
            <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.3em]">
              Get Started
            </div>

            <h2 className="text-xl md:text-2xl font-black text-white">
              まずは無料で競合分析を試してみませんか？
            </h2>

            <p className="text-sm text-zinc-400 font-mono max-w-md mx-auto leading-relaxed">
              URLを入力するだけで、競合との差分を3軸で自動分析。クレジットカード不要で今すぐ始められます。
            </p>

            <div className="pt-2">
              <Link
                href="/"
                className="btn-slide inline-block rounded-lg bg-white px-10 py-4 font-bold text-sm tracking-wider text-black"
              >
                無料で診断する
              </Link>
            </div>
          </div>
        </motion.section>

        {/* ────────────────────────────────────── */}
        {/* 5. BACK LINK                           */}
        {/* ────────────────────────────────────── */}
        <motion.div
          custom={4}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
          className="flex justify-center pb-8"
        >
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
            <span className="tracking-wide">診断結果に戻る</span>
          </Link>
        </motion.div>
      </main>
    </div>
  );
}
