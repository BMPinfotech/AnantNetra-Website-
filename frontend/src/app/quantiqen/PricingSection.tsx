"use client";

import { useState } from "react";
import { useContactModal } from "@/app/components/ContactModal";
import {
  Check,
  ArrowRight,
  Sparkles,
  Building2,
  Zap,
  SlidersHorizontal,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const plans = [
  {
    name: "Signal",
    billingPeriod: "yearly" as const,
    price: "₹3,999/Year",
    highlighted: false,
    accent: "#f47b35",
    icon: Zap,
    // badge: "Currently available",
    includes: [
      "API key access",
      "Basic security surveillances",
      "restricted security gateway",
      "Basic protection logs",
      "Firewall style request filtering",
    ],
    cta: "Request Access",
    ctaHref: "/contact",
    note: null as string | null,
  },
  {
    name: "Context",
    billingPeriod: "yearly" as const,
    price: "₹9,999/Year",
    highlighted: false,
    accent: "#9b8bbf",
    icon: SlidersHorizontal,
    includes: [
      "Understand what matters",
      "Advanced risk scoring",
      "Security priortitization",
      "Advanced configured security rules",
      "Advanced basic protection logs",
      "Two Audit'S in 1 year",
    ],
    cta: "Request Access",
    ctaHref: "/contact",
    note: null as string | null,
  },
  {
    name: "Command",
    billingPeriod: "monthly" as const,
    price: "₹14,499/Month",
    highlighted: false,
    accent: "#9b8bbf",
    icon: Sparkles,
    includes: [
      "Priorities Security Actions",
      "Limited dashboard Access(upto 20)",
      "Limited API Request Per Month",
      "Full API Access",
      "Unique Login Credentials provided",
      "Overview & security reports",
    ],
    cta: "Request Access",
    ctaHref: "/contact",
    note: null as string | null,
  },
  {
    name: "Decision",
    billingPeriod: "monthly" as const,
    price: "₹69,499/Month",
    highlighted: false,
    accent: "#9b8bbf",
    icon: Building2,
    includes: [
      "Manage decisions across the organization",
      "Around 1 lakh API Request",
      "Advanced security dashboard with full access",
      "24/7 Priority Security Teams Support",
      "Detailed Security Report with Security Decision Recommendation",
      "Centralized asset visibility",
    ],
    cta: "Request Access",
    ctaHref: "/contact",
    note: null as string | null,
  },
];

const comparisonRows = [
  {
    feature: "Pricing",
    values: [
      "₹3,999/Yearly",
      "₹9,999/Yearly",
      "₹14,499/monthly",
      "₹69,499/monthly",
    ],
  },
  {
    feature: "Plan Overview",
    values: [
      "Receive security signals",
      "Understand what matters",
      "Priorities security actions",
      "Manage decisions across the organization",
    ],
  },
  {
    feature: "API Access",
    values: [
      "Suitable API access starting",
      "Contact us for details",
      "Contact us for details",
      "Contact us for details",
    ],
  },
];

const SWIPE_THRESHOLD = 50;

export default function PricingSection() {
  const [showComparison, setShowComparison] = useState(false);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const { openContactModal } = useContactModal();

  const goToPlan = (index: number) => {
    const next = (index + plans.length) % plans.length;
    setDirection(next > mobileIdx ? 1 : -1);
    setMobileIdx(next);
  };

  const renderPlanCard = (plan: (typeof plans)[number], idx: number) => {
    const Icon = plan.icon;

    return (
      <motion.div
        key={plan.name}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.08 }}
        transition={{ delay: idx * 0.07, duration: 0.4 }}
        whileHover={{ y: -5 }}
        className={`relative rounded-2xl border backdrop-blur-xl p-6 sm:p-7 flex flex-col overflow-hidden transition-all duration-300 ${
          plan.highlighted
            ? "bg-[#272238] border-[#f47b35]/70 shadow-[0_20px_50px_-12px_rgba(244,123,53,0.28)]"
            : "bg-[#272238]/65 border-white/10 hover:border-[#9b8bbf]/40 hover:bg-[#272238]/85"
        }`}
      >
        {/* Top Accent Strip */}
        <div
          className="absolute top-0 left-0 right-0 h-1"
          style={{
            background: plan.highlighted
              ? "linear-gradient(90deg, #f47b35, #9b8bbf, #f47b35)"
              : "rgba(155, 139, 191, 0.25)",
          }}
        />

        {/* Badge & Icon Row */}
        <div className="flex items-center justify-between gap-2 mb-5">
          <span
            className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold tracking-[0.15em] uppercase px-2.5 py-1 rounded-full border ${
              plan.highlighted
                ? "bg-[#f47b35]/15 text-[#f47b35] border-[#f47b35]/40"
                : "bg-[#171426]/70 text-[#9b8bbf] border-white/10"
            }`}
          >
            {plan.highlighted && <Sparkles className="w-3 h-3" />}
            {/* {plan.badge || "Plan"} */}
          </span>

          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center border shrink-0"
            style={{
              backgroundColor: `${plan.accent}18`,
              borderColor: `${plan.accent}45`,
              color: plan.accent,
            }}
          >
            <Icon className="w-4 h-4" />
          </div>
        </div>

        {/* Plan Name */}
        <h3 className="text-base sm:text-lg font-bold text-[#f5f3f8] tracking-wide mb-3">
          {plan.name}
        </h3>

        {/* Price Block */}
        <div className="mb-6 pb-5 border-b border-white/10">
          <div className="text-2xl sm:text-[1.7rem] font-bold text-[#f5f3f8]">
            {plan.price}
          </div>
          <div className="mt-1 text-xs text-[#b7b0c5]">
            {plan.billingPeriod === "yearly" ? "Billed yearly" : "Billed monthly"}
          </div>
        </div>

        {/* Feature Checklist */}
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

        {/* Action Button */}
        {plan.ctaHref ? (
          <button
            type="button"
            onClick={() => openContactModal("sales")}
            className={`group mt-auto inline-flex cursor-pointer justify-center items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
              plan.highlighted
                ? "bg-[#f47b35] text-[#171426] hover:brightness-110 shadow-[0_8px_24px_rgba(244,123,53,0.35)]"
                : "border border-[#9b8bbf]/35 bg-[#171426]/70 text-[#f5f3f8] hover:border-[#f47b35] hover:text-[#f47b35]"
            }`}
          >
            <span>{plan.cta}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        ) : (
          <span className="mt-auto inline-flex justify-center items-center px-4 py-3 rounded-xl text-sm font-semibold border border-white/10 bg-[#171426]/40 text-[#b7b0c5]/60 cursor-not-allowed">
            {plan.cta}
          </span>
        )}
      </motion.div>
    );
  };

  return (
    <section
      id="pricing"
      className="relative w-full pt-10 pb-20 md:pt-12 md:pb-28 overflow-hidden bg-[#171426] content-visibility-auto scroll-mt-24"
    >
      {/* Unbroken Grid Matching Files 1–4 */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Centered Brand Ambient Glow */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[24rem] bg-[#f47b35]/[0.055] rounded-full blur-[140px] pointer-events-none" />

      <div className="brand-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-10 md:mb-12"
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

          <h2 className="font-heading text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#f5f3f8] max-w-3xl mx-auto leading-tight">
            Choose how you want to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f47b35] to-[#9b8bbf]">
              get started
            </span>
          </h2>

          {/* <p className="mt-3.5 text-[#b7b0c5] max-w-2xl mx-auto text-sm leading-relaxed">
            No online payment is available yet. Access is provided via request
            or conversation with our team.
          </p> */}
        </motion.div>

        {/* MOBILE VIEW: Touch-Swipe Plan Slider (< md) */}
        <div className="md:hidden mb-10">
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
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl"
                      style={{ backgroundColor: p.accent }}
                    />
                  )}
                  <span className="relative z-10 block truncate">{p.name}</span>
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
                {renderPlanCard(plans[mobileIdx], mobileIdx)}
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

        {/* DESKTOP VIEW: All 4 cards displayed side-by-side */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mb-12">
          {plans.map((plan, idx) => renderPlanCard(plan, idx))}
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
                  Compare API access, dashboard availability, and pricing side by side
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
                          {plans.map((plan, planIndex) => {
                            const v = row.values[planIndex];
                            return (
                              <td
                                key={plan.name}
                                className={`px-5 py-3.5 ${
                                  planIndex === 0
                                    ? "text-[#f5f3f8] font-medium"
                                    : "text-[#b7b0c5]"
                                }`}
                              >
                                {v}
                              </td>
                            );
                          })}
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
  );
}