"use client";

import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import Link from "next/link";
import { PLANS, PLAN_FEATURES } from "./pricing-data";
import type { PlanInfo, PlanFeature } from "./pricing-data";

// ────────────────────────────────────────────
// Feature value renderer
// ────────────────────────────────────────────

function FeatureValue({
  value,
  isPremium,
  isHighlight,
}: {
  value: string | boolean;
  isPremium: boolean;
  isHighlight: boolean;
}) {
  // Boolean true -> green check
  if (value === true) {
    return (
      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15">
        <svg
          className="h-3 w-3 text-emerald-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={3}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </span>
    );
  }

  // Boolean false -> gray dash
  if (value === false) {
    return (
      <span className="text-sm font-mono text-zinc-400">&#x2500;</span>
    );
  }

  // String value
  return (
    <span
      className={`text-sm font-mono ${
        isPremium && isHighlight
          ? "font-bold text-blue-600"
          : "text-zinc-700"
      }`}
    >
      {value}
    </span>
  );
}

// ────────────────────────────────────────────
// Feature row
// ────────────────────────────────────────────

function FeatureRow({
  feature,
  planId,
  index,
}: {
  feature: PlanFeature;
  planId: "free" | "premium";
  index: number;
}) {
  const value = planId === "free" ? feature.free : feature.premium;
  const isPremium = planId === "premium";
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className={`flex items-center justify-between px-5 py-3 ${
        feature.highlight
          ? "bg-blue-50/70"
          : isEven
          ? "bg-zinc-50/50"
          : "bg-white"
      }`}
    >
      <span
        className={`text-sm ${
          feature.highlight && isPremium
            ? "font-semibold text-zinc-900"
            : "text-zinc-600"
        }`}
      >
        {feature.name}
      </span>
      <FeatureValue
        value={value}
        isPremium={isPremium}
        isHighlight={feature.highlight}
      />
    </motion.div>
  );
}

// ────────────────────────────────────────────
// Plan Card
// ────────────────────────────────────────────

function PlanCard({
  plan,
  isPremium,
  highlightPremium,
  index,
}: {
  plan: PlanInfo;
  isPremium: boolean;
  highlightPremium: boolean;
  index: number;
}) {
  const borderControls = useAnimation();

  // Pulse animation when highlightPremium becomes true
  useEffect(() => {
    if (isPremium && highlightPremium) {
      borderControls.start({
        boxShadow: [
          "0 0 0 0 rgba(37, 99, 235, 0)",
          "0 0 30px 4px rgba(37, 99, 235, 0.35)",
          "0 0 0 0 rgba(37, 99, 235, 0)",
        ],
        transition: { duration: 1.6, ease: "easeInOut" },
      });
    }
  }, [isPremium, highlightPremium, borderControls]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      animate={borderControls}
      className={`
        relative flex flex-col rounded-2xl overflow-hidden
        ${
          isPremium
            ? "border-2 border-blue-500 shadow-xl shadow-blue-500/10"
            : "border border-zinc-200 shadow-md"
        }
      `}
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* "おすすめ" badge for Premium */}
      {isPremium && plan.badge && (
        <div className="absolute top-4 right-4 z-10">
          <span className="inline-block rounded-full bg-blue-600 px-3 py-1 text-[10px] font-bold text-white tracking-wide shadow-lg shadow-blue-600/30">
            {plan.badge}
          </span>
        </div>
      )}

      {/* ── Header section ── */}
      <div
        className={`px-6 pt-7 pb-5 ${
          isPremium ? "bg-slate-900" : "bg-zinc-100"
        }`}
      >
        {/* Plan name */}
        <h3
          className={`text-2xl font-black tracking-tight ${
            isPremium ? "text-white" : "text-zinc-900"
          }`}
        >
          {plan.name}
        </h3>

        {/* Description */}
        <p
          className={`mt-2 text-sm leading-relaxed ${
            isPremium ? "text-zinc-300" : "text-zinc-500"
          }`}
        >
          {plan.description}
        </p>

        {/* Price */}
        <div className="mt-5 flex items-end gap-1">
          <span
            className={`text-4xl font-black tabular-nums ${
              isPremium ? "text-white" : "text-zinc-900"
            }`}
          >
            {plan.priceLabel}
          </span>
          {plan.pricePeriod && (
            <span
              className={`mb-1 text-sm ${
                isPremium ? "text-zinc-400" : "text-zinc-500"
              }`}
            >
              {plan.pricePeriod}
            </span>
          )}
        </div>
      </div>

      {/* ── Feature rows ── */}
      <div className="flex-1">
        {/* Column header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-2.5">
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
            機能
          </span>
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
            内容
          </span>
        </div>

        {/* Rows */}
        {PLAN_FEATURES.map((feature, i) => (
          <FeatureRow
            key={feature.name}
            feature={feature}
            planId={plan.id}
            index={i}
          />
        ))}
      </div>

      {/* ── CTA button ── */}
      <div className="p-5 pt-4">
        {isPremium ? (
          <motion.div
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <Link
              href={plan.ctaHref}
              className="block w-full rounded-lg bg-blue-600 px-6 py-3.5 text-center text-sm font-bold tracking-wide text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-[0_0_30px_rgba(37,99,235,0.4),0_0_60px_rgba(37,99,235,0.15)]"
            >
              {plan.ctaText}
            </Link>
          </motion.div>
        ) : (
          <Link
            href={plan.ctaHref}
            className="block w-full rounded-lg border border-zinc-300 px-6 py-3.5 text-center text-sm font-bold tracking-wide text-zinc-500 transition-all duration-300 hover:border-zinc-400 hover:text-zinc-700 hover:bg-zinc-50"
          >
            {plan.ctaText}
          </Link>
        )}
      </div>
    </motion.div>
  );
}

// ────────────────────────────────────────────
// Main Component
// ────────────────────────────────────────────

export function PlanComparison({
  highlightPremium,
  id,
}: {
  highlightPremium?: boolean;
  id?: string;
}) {
  // Separate plans by type for ordering
  const freePlan = PLANS.find((p) => p.id === "free")!;
  const premiumPlan = PLANS.find((p) => p.id === "premium")!;

  return (
    <section id={id ?? "pricing"} className="scroll-mt-24">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10 text-center"
      >
        <div className="flex items-center justify-center gap-3 font-mono text-xs tracking-[0.35em] uppercase text-emerald-400 font-semibold mb-4">
          <span className="h-px w-10 bg-emerald-500/50" />
          Pricing Plans
          <span className="h-px w-10 bg-emerald-500/50" />
        </div>
        <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white">
          プランを選択
        </h2>
        <p className="mt-3 text-sm font-mono text-white max-w-md mx-auto leading-relaxed">
          無料プランで体験してから、必要に応じてアップグレード
        </p>
      </motion.div>

      {/* Cards grid */}
      {/* Mobile: flex-col-reverse so Premium appears first */}
      <div className="mx-auto max-w-[900px] grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Desktop: Free first, Premium second */}
        {/* Mobile (flex-col-reverse via order): Premium first */}
        <div className="order-2 lg:order-1">
          <PlanCard
            plan={freePlan}
            isPremium={false}
            highlightPremium={false}
            index={0}
          />
        </div>
        <div className="order-1 lg:order-2">
          <PlanCard
            plan={premiumPlan}
            isPremium={true}
            highlightPremium={highlightPremium ?? false}
            index={1}
          />
        </div>
      </div>

      {/* Bottom note */}
    </section>
  );
}
