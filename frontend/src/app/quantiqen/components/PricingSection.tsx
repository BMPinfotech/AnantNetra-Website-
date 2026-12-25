"use client";

import { useState } from "react";
import {
  Check,
  Calendar,
  Gift,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Building2,
  Zap,
  SlidersHorizontal,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import QuantiqenPricingAccessModal, {
  type QuantiqenPricingPlan,
} from "./QuantiqenPricingAccessModal";

const DEMO_CALENDLY_URL =
  "https://calendly.com/quantiqen_demo/quantiqen-15-minute-introduction";

interface Plan {
  name: string;
  billingPeriod: "yearly" | "monthly";
  price: string;
  newPrice: string;
  discountAmount: string;
  highlighted?: boolean;
  disabled?: boolean;
  accent: string;
  icon: typeof Zap;
  badge?: string;
  includes: string[];
  cta: string;
  demoHref?: string;
  note?: string | null;
}

const plans: Plan[] = [
  {
    name: "Signal",
    billingPeriod: "yearly",
    price: "₹3,999/Year",
    newPrice: "₹3,599.10/Year",
    discountAmount: "₹399.90",
    highlighted: false,
    accent: "#f47b35",
    icon: Zap,
    includes: [
      "API key access",
      "Basic security surveillance",
      "Restricted security gateway",
      "Basic protection logs",
      "Firewall-style request filtering",
    ],
    cta: "Discuss Access & Pricing",
  },
  {
    name: "Context",
    billingPeriod: "yearly",
    price: "₹9,999/Year",
    newPrice: "₹8,999.10/Year",
    discountAmount: "₹999.90",
    highlighted: false,
    accent: "#9b8bbf",
    icon: SlidersHorizontal,
    includes: [
      "Understand what matters",
      "Advanced risk scoring",
      "Security prioritization",
      "Advanced configured security rules",
      "Detailed protection logs",
      "Two audits per year",
    ],
    cta: "Discuss Access & Pricing",
  },
  {
    name: "Command",
    billingPeriod: "monthly",
    price: "₹14,499/Month",
    newPrice: "₹13,049/Month",
    discountAmount: "₹1,449.90",
    highlighted: false,
    accent: "#9b8bbf",
    icon: Sparkles,
    includes: [
      "Prioritize security actions",
      "Limited dashboard access (up to 20)",
      "Limited API requests per month",
      "Full API access",
      "Unique login credentials provided",
      "Overview & security reports",
    ],
    cta: "Discuss Access & Pricing",
    demoHref: DEMO_CALENDLY_URL,
  },
  {
    name: "Decision",
    billingPeriod: "monthly",
    price: "₹69,499/Month",
    newPrice: "₹62,549.10/Month",
    discountAmount: "₹6,949.90",
    highlighted: false,
    accent: "#9b8bbf",
    icon: Building2,
    includes: [
      "Manage decisions across the organization",
      "Around 1 lakh API requests",
      "Advanced security dashboard with full access",
      "24/7 priority security team support",
      "Detailed security report with recommendations",
      "Centralized asset visibility",
    ],
    cta: "Discuss Access & Pricing",
    demoHref: DEMO_CALENDLY_URL,
  },
];

const comparisonRows = [
  {
    feature: "Pricing",
    values: [
      "₹3,599.10/Year (was ₹3,999/Year)",
      "₹8,999.10/Year (was ₹9,999/Year)",
      "₹13,049/Month (was ₹14,499/Month)",
      "₹62,549.10/Month (was ₹69,499/Month)",
    ],
  },
  {
    feature: "Plan Overview",
    values: [
      "Receive security signals",
      "Understand what matters",
      "Prioritize security actions",
      "Manage decisions across the organization",
    ],
  },
  {
    feature: "API Access",
    values: [
      "Starter API key access",
      "Contact us for details",
      "Full API access (monthly limit)",
      "Around 1 lakh API requests",
    ],
  },
];

const SWIPE_THRESHOLD = 50;

export default function PricingSection() {
  const [showComparison, setShowComparison] = useState(false);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedPlan, setSelectedPlan] =
    useState<QuantiqenPricingPlan | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const goToPlan = (index: number) => {
    const next = (index + plans.length) % plans.length;
    setDirection(next > mobileIdx ? 1 : -1);
    setMobileIdx(next);
  };

  const renderPlanCard = (plan: Plan, idx: number, isCarousel = false) => {
    const Icon = plan.icon;
    const isOrange = plan.accent === "#f47b35";

    return (
      <motion.div
        initial={isCarousel ? false : { opacity: 0, y: 18 }}
        whileInView={isCarousel ? undefined : { opacity: 1, y: 0 }}
        viewport={isCarousel ? undefined : { once: true, amount: 0.12 }}
        transition={{ delay: isCarousel ? 0 : idx * 0.07, duration: 0.4 }}
        whileHover={{ y: -5 }}
        className={`group relative h-full w-full rounded-2xl border backdrop-blur-xl p-5 sm:p-6 flex flex-col overflow-hidden transition-all duration-300 ${
          plan.highlighted
            ? "bg-[#272238] border-[#f47b35]/70 shadow-[0_20px_50px_-12px_rgba(244,123,53,0.28)]"
            : "bg-[#272238]/65 border-white/10 hover:border-[#f47b35]/45 hover:bg-[#272238]/85 hover:shadow-[0_18px_44px_-16px_rgba(244,123,53,0.22)]"
        }`}
      >
        {/* Top Brand Accent Bar */}
        <div
          className="absolute top-0 left-0 right-0 h-1 transition-opacity duration-300 opacity-80 group-hover:opacity-100"
          style={{
            background: isOrange
              ? "linear-gradient(90deg, #f47b35, #9b8bbf, #f47b35)"
              : "linear-gradient(90deg, #9b8bbf, #f47b35, #9b8bbf)",
          }}
        />

        {/* Ambient Header Glow */}
        <motion.div
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.45, 0.8, 0.45], scale: [1, 1.06, 1] }
          }
          transition={{
            duration: 4.5,
            delay: idx * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -top-10 -left-10 h-36 w-52 rounded-full blur-2xl"
          style={{
            background: isOrange
              ? "radial-gradient(circle, rgba(244,123,53,0.26) 0%, rgba(155,139,191,0.12) 55%, transparent 75%)"
              : "radial-gradient(circle, rgba(155,139,191,0.26) 0%, rgba(244,123,53,0.1) 55%, transparent 75%)",
          }}
        />

        {/* Plan Name & Icon Header */}
        <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  animate={{ scale: [1, 1.9, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{
                    duration: 2.4,
                    delay: idx * 0.35,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute inline-flex h-full w-full rounded-full"
                  style={{ backgroundColor: plan.accent }}
                />
              )}
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{
                  backgroundColor: plan.accent,
                  boxShadow: `0 0 10px ${plan.accent}`,
                }}
              />
            </span>

            <motion.h3
              animate={
                prefersReducedMotion
                  ? undefined
                  : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
              }
              transition={{
                duration: 5.5,
                delay: idx * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className={`font-heading text-xl font-extrabold tracking-tight text-transparent bg-clip-text bg-[length:200%_auto] ${
                isOrange
                  ? "bg-gradient-to-r from-[#f47b35] via-[#ffb07f] to-[#9b8bbf] drop-shadow-[0_0_16px_rgba(244,123,53,0.45)]"
                  : "bg-gradient-to-r from-[#f47b35] via-[#d2c7ee] to-[#9b8bbf] drop-shadow-[0_0_16px_rgba(155,139,191,0.4)]"
              }`}
            >
              {plan.name}
            </motion.h3>
          </div>

          <motion.div
            whileHover={
              prefersReducedMotion ? undefined : { scale: 1.08, rotate: 4 }
            }
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="w-9 h-9 rounded-xl flex items-center justify-center border shrink-0 transition-shadow duration-300"
            style={{
              backgroundColor: `${plan.accent}1a`,
              borderColor: `${plan.accent}55`,
              color: plan.accent,
              boxShadow: `0 0 18px -4px ${plan.accent}55`,
            }}
          >
            <Icon className="w-4 h-4" />
          </motion.div>
        </div>

        {/* Pricing Block with Decorative Lining + Strikethrough & New Offer Pricing */}
        <div
          className="relative z-10 mb-5 rounded-xl border p-3.5 sm:p-4"
          style={{
            backgroundColor: "#161324",
            borderColor: "rgba(255, 255, 255, 0.16)",
          }}
        >
          {/* Top Accent Hairline */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-3 right-3 h-[2px] rounded-full"
            style={{
              background: isOrange
                ? "linear-gradient(90deg, transparent, #f47b35, #ffab73, transparent)"
                : "linear-gradient(90deg, transparent, #9b8bbf, #f47b35, transparent)",
            }}
          />

          <div className="flex items-center justify-between gap-2">
            <span
              className="text-sm font-semibold whitespace-nowrap"
              style={{
                color: "#c4bdd4",
                textDecorationLine: "line-through",
                textDecorationColor: "#f47b35",
                textDecorationThickness: "2px",
              }}
            >
              {plan.price}
            </span>
            <span
              className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wide whitespace-nowrap"
              style={{
                backgroundColor: "#2d1d24",
                borderColor: "rgba(244, 123, 53, 0.65)",
                color: "#ffb384",
              }}
            >
              10% OFF · -{plan.discountAmount}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="my-2.5 h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, rgba(244, 123, 53, 0.75), rgba(155, 139, 191, 0.45), transparent)",
            }}
          />

          <div className="flex flex-col">
            <span
              className="font-mono text-[10px] font-bold uppercase tracking-[0.16em]"
              style={{ color: "#ff9e64" }}
            >
              New Pricing
            </span>
            <div className="mt-0.5 text-2xl sm:text-[1.7rem] font-extrabold tracking-tight text-white whitespace-nowrap">
              {plan.newPrice}
            </div>
            <div
              className="mt-1 text-xs font-medium"
              style={{ color: "#d4cde3" }}
            >
              {plan.billingPeriod === "yearly"
                ? "Billed yearly · New Year Drop"
                : "Billed monthly · New Year Drop"}
            </div>
          </div>
        </div>

        <ul className="space-y-3 mb-6 flex-1">
          {plan.includes.map((item) => {
            const isExclusion = item.toLowerCase().startsWith("no ");
            return (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed"
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                    isExclusion
                      ? "border-white/10 bg-[#171426]/60 text-[#b7b0c5]/60"
                      : plan.highlighted
                      ? "border-[#f47b35]/40 bg-[#f47b35]/15 text-[#f47b35]"
                      : "border-[#9b8bbf]/35 bg-[#9b8bbf]/15 text-[#9b8bbf]"
                  }`}
                >
                  <Check className="w-3 h-3 stroke-[2.5]" />
                </span>
                <span
                  className={
                    isExclusion ? "text-[#b7b0c5]/70" : "text-[#f5f3f8]/90"
                  }
                >
                  {item}
                </span>
              </li>
            );
          })}
        </ul>

        {plan.note && (
          <p className="text-xs text-[#b7b0c5]/75 mb-5 leading-relaxed">
            {plan.note}
          </p>
        )}

        <div
          className="mt-auto"
          style={
            plan.demoHref
              ? {
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "8px",
                }
              : undefined
          }
        >
          {!plan.disabled ? (
            <button
              type="button"
              aria-label={plan.cta}
              onClick={() =>
                setSelectedPlan({
                  name: plan.name,
                  price: `${plan.newPrice} (QEN NEW YEAR DROP · 10% OFF)`,
                  billingPeriod: plan.billingPeriod,
                })
              }
              className={`group w-full min-h-[44px] inline-flex cursor-pointer justify-center items-center gap-1.5 rounded-xl font-bold whitespace-nowrap transition-all duration-200 ${
                plan.demoHref ? "px-2.5 py-2.5 text-xs" : "px-4 py-3 text-sm"
              } ${
                plan.highlighted
                  ? "bg-[#f47b35] text-[#171426] hover:brightness-110 shadow-[0_8px_24px_rgba(244,123,53,0.35)]"
                  : "border border-[#9b8bbf]/35 bg-[#171426]/70 text-[#f5f3f8] hover:border-[#f47b35] hover:text-[#f47b35]"
              }`}
            >
              <span>{plan.demoHref ? "Get Access" : plan.cta}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          ) : (
            <span className="w-full min-h-[44px] inline-flex justify-center items-center px-4 py-3 rounded-xl text-sm font-semibold whitespace-nowrap border border-white/10 bg-[#171426]/40 text-[#b7b0c5]/60 cursor-not-allowed">
              {plan.cta}
            </span>
          )}

          {plan.demoHref && (
            <a
              href={plan.demoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full min-h-[44px] inline-flex cursor-pointer justify-center items-center gap-1.5 px-2.5 py-2.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all duration-200 hover:brightness-110"
              style={{
                backgroundColor: "#f47b35",
                color: "#171426",
                boxShadow: "0 8px 24px rgba(244, 123, 53, 0.3)",
              }}
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Book Demo</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </motion.div>
    );
  };

  return (
    <>
      <section
        id="pricing"
        className="relative w-full py-8 md:py-10 overflow-hidden bg-[#171426] content-visibility-auto scroll-mt-24"
      >
        <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[24rem] bg-[#f47b35]/[0.055] rounded-full blur-[140px] pointer-events-none" />

        <div className="brand-container relative z-10 px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45 }}
            className="text-center mb-7 md:mb-9"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-3.5 rounded-full border border-white/10 bg-[#272238]/60 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f47b35]" />
              <span
                className="text-[11px] font-semibold text-[#f47b35] tracking-[0.2em] uppercase"
                style={{ fontFamily: "var(--font-jetbrains-mono, monospace)" }}
              >
                PRICING
              </span>
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#f5f3f8] max-w-3xl mx-auto leading-tight">
              Find the Right Starting{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f47b35] to-[#9b8bbf]">
                Point
              </span>
            </h2>
            <p className="text-base md:text-lg text-[#b7b0c5] max-w-2xl mx-auto mt-3">
              Explore QUANTIQEN&apos;s API capabilities and security decision
              workflows. Contact our team to discuss access, usage requirements
              and pilot options.
            </p>

            {/* Christmas & New Year Drop Banner */}
            <div
              className="mt-6 mx-auto max-w-2xl rounded-2xl border px-4 py-3.5 sm:px-6 backdrop-blur-xl"
              style={{
                backgroundColor: "rgba(28, 23, 46, 0.95)",
                borderColor: "rgba(244, 123, 53, 0.55)",
                boxShadow: "0 12px 36px rgba(244, 123, 53, 0.18)",
              }}
            >
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3.5">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em]"
                  style={{ backgroundColor: "#f47b35", color: "#171426" }}
                >
                  <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                  Christmas &amp; New Year Offer
                </span>
                <span className="text-xs sm:text-sm font-bold text-white">
                  <span style={{ color: "#ff9e64" }}>QEN NEW YEAR DROP</span> —
                  Flat 10% OFF Applied Automatically
                </span>
              </div>
            </div>
          </motion.div>

          {/* MOBILE VIEW (below 640px) */}
          <div className="sm:hidden mb-10">
            <div className="grid grid-cols-4 gap-1.5 mb-4">
              {plans.map((p, idx) => {
                const isCurrent = idx === mobileIdx;
                return (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => goToPlan(idx)}
                    className={`relative py-2 px-1.5 rounded-xl text-center border text-xs font-bold transition-colors ${
                      isCurrent
                        ? "border-transparent text-[#171426]"
                        : "border-white/10 bg-[#272238]/60 text-[#b7b0c5]"
                    }`}
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="mobile-pricing-tab"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 28,
                        }}
                        className="absolute inset-0 rounded-xl"
                        style={{ backgroundColor: p.accent }}
                      />
                    )}
                    <span className="relative z-10 block truncate">
                      {p.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="touch-pan-y select-none overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={plans[mobileIdx].name}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 45 : -45 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -45 : 45 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (
                      info.offset.x < -SWIPE_THRESHOLD ||
                      info.velocity.x < -300
                    ) {
                      goToPlan(mobileIdx + 1);
                    } else if (
                      info.offset.x > SWIPE_THRESHOLD ||
                      info.velocity.x > 300
                    ) {
                      goToPlan(mobileIdx - 1);
                    }
                  }}
                  className="cursor-grab active:cursor-grabbing"
                >
                  {renderPlanCard(plans[mobileIdx], mobileIdx, true)}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex flex-col items-center gap-2">
              <div className="flex items-center gap-2">
                {plans.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => goToPlan(idx)}
                    aria-label={`Show ${p.name}`}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: idx === mobileIdx ? "28px" : "8px",
                      backgroundColor:
                        idx === mobileIdx
                          ? p.accent
                          : "rgba(183, 176, 197, 0.3)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* TABLET (2x2 from 640px) & DESKTOP (4-col from 1280px) VIEW */}
          <div className="hidden sm:grid sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 items-stretch mb-12">
            {plans.map((plan, idx) => (
              <div key={plan.name} className="flex h-full min-w-0">
                {renderPlanCard(plan, idx, false)}
              </div>
            ))}
          </div>

          {/* Collapsible Plan Comparison Table */}
          <div className="rounded-2xl border border-white/10 bg-[#272238]/75 backdrop-blur-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setShowComparison((prev) => !prev)}
              aria-expanded={showComparison}
              className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/[0.03] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#f47b35]/15 border border-[#f47b35]/35 flex items-center justify-center text-[#f47b35] shrink-0">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#f5f3f8]">
                    Plan comparison
                  </h3>
                  <p className="text-xs text-[#b7b0c5]">
                    Compare API access, dashboard availability, and pricing side
                    by side
                  </p>
                </div>
              </div>

              <span className="font-mono text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/10 bg-[#171426]/70 text-[#f47b35] shrink-0">
                {showComparison ? "Hide Table" : "Compare Plans"}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {showComparison && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-white/10"
                >
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[720px] text-sm">
                      <thead>
                        <tr className="border-b border-white/10 bg-[#171426]/60">
                          <th className="text-left text-[#b7b0c5] font-mono text-xs uppercase tracking-wider px-6 py-3.5">
                            Feature
                          </th>
                          {plans.map((p) => (
                            <th
                              key={p.name}
                              className={`text-left font-bold px-5 py-3.5 text-xs tracking-wide ${
                                p.highlighted
                                  ? "text-[#f47b35]"
                                  : "text-[#f5f3f8]"
                              }`}
                            >
                              {p.name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {comparisonRows.map((row) => (
                          <tr
                            key={row.feature}
                            className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors"
                          >
                            <td className="px-6 py-3.5 text-[#b7b0c5] font-medium">
                              {row.feature}
                            </td>
                            {plans.map((plan, planIndex) => (
                              <td
                                key={plan.name}
                                className={`px-5 py-3.5 ${
                                  planIndex === 0
                                    ? "text-[#f5f3f8] font-medium"
                                    : "text-[#b7b0c5]"
                                }`}
                              >
                                {row.feature === "Pricing" ? (
                                  <div className="flex flex-col">
                                    <span
                                      className="text-xs font-medium"
                                      style={{
                                        color: "#c4bdd4",
                                        textDecorationLine: "line-through",
                                        textDecorationColor: "#f47b35",
                                        textDecorationThickness: "2px",
                                      }}
                                    >
                                      {plan.price}
                                    </span>
                                    <span className="font-extrabold text-white">
                                      {plan.newPrice}
                                    </span>
                                  </div>
                                ) : (
                                  row.values[planIndex]
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
      <QuantiqenPricingAccessModal
        key={
          selectedPlan
            ? `${selectedPlan.name}-${selectedPlan.billingPeriod}`
            : "closed"
        }
        plan={selectedPlan}
        onClose={() => setSelectedPlan(null)}
      />
    </>
  );
}