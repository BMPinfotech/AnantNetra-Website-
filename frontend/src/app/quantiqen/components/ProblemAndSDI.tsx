"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: "overload",
    category: "The Problem",
    title: "Alert Overload",
    summary:
      "Security teams get thousands of alerts every day, making it hard to spot what actually matters.",
    accent: "#9b8bbf",
    icon: AlertTriangle,
    points: [
      {
        label: "Fragmented Security Findings",
        detail:
          "Security information can be spread across different assets, assessments and tools, making it difficult to understand the overall picture.",
      },
      {
        label: "Unclear Risk Priorities",
        detail:
          "Technical severity alone may not reflect the actual importance of a security finding to an organisation",
      },
      {
        label: "Uncertain Next Steps",
        detail:
          "Teams need understandable recommendations to determine which findings deserve attention first.",
      },
    ],
  },
  {
    id: "clarity",
    category: "The Solution",
    title: "Decision Clarity",
    summary:
      "QUANTIQEN connects technical alerts with real business impact so you know what to do next.",
    accent: "#f47b35",
    icon: CheckCircle2,
    points: [
      {
        label: "See what matters most",
        detail:
          "Alerts are automatically ranked by how much they affect your business.",
      },
      {
        label: "Understand the impact first",
        detail:
          "Know what is at risk before choosing how your team should respond.",
      },
      {
        label: "Clear, confident action",
        detail:
          "Every team member gets clear reasoning they can act on and explain.",
      },
    ],
  },
  {
    id: "what-is-sdi",
    category: "How It Fits",
    title: "What is QUANTIQEN?",
    summary:
      "A smart decision layer that works on top of your existing security tools.",
    accent: "#f47b35",
    icon: Layers,
    description:
      "QUANTIQEN is a Security Decision Infrastructure (SDI) platform. It brings your security signals and business context together in one place—helping your team make faster, clearer, and more confident decisions.",
    calloutTitle: "Works with your current tools—does not replace them",
    callout:
      "QUANTIQEN is NOT a replacement for your SIEM, EDR, XDR, firewall, or antivirus. It sits alongside them to help you prioritize and decide what to do next.",
  },
];

const SWIPE_THRESHOLD = 50;

export default function ProblemAndSDI() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);

  const goToSlide = (index: number) => {
    const next = (index + slides.length) % slides.length;
    setDirection(next > activeSlide ? 1 : -1);
    setActiveSlide(next);
  };

  const current = slides[activeSlide];
  const Icon = current.icon;

  return (
    <section className="relative w-full pt-2 pb-8 md:pt-3 md:pb-10 overflow-hidden bg-[#171426] content-visibility-auto">
      {/* Unbroken Grid Matching Hero & CoreLayer */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="brand-container relative z-10">
        {/* Compact Connector Stem from Hero */}
        <div aria-hidden="true" className="flex flex-col items-center mb-3">
          <div className="w-px h-4 bg-gradient-to-b from-[#f47b35] to-transparent" />
        </div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-6 md:mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-3.5 rounded-full border border-white/10 bg-[#272238]/60 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f47b35]" />
            <span
              className="text-[11px] font-semibold text-[#f47b35] tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-jetbrains-mono, monospace)" }}
            >
              WHY QUANTIQEN
            </span>
          </div>

          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#f5f3f8] max-w-5xl mx-auto leading-tight mb-2.5 xl:whitespace-nowrap">
           Finding Security Issues Is Only {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f47b35] to-[#9b8bbf]">
                the First Step
            </span>
            .
          </h2>
          <p className="text-base md:text-lg text-[#b7b0c5] max-w-xl mx-auto">
            Security findings alone do not tell an organisation what to prioritise. Teams need context, risk
assessment and clear recommendations to understand which issues matter and what action should
come next.
          </p>
        </motion.div>

        {/* Visual Journey Pill Bar (Matches Home EngineeringHub style) */}
        <div className="flex justify-center mb-6">
          <div
            role="tablist"
            aria-label="QUANTIQEN problem and solution"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/10 bg-[#272238]/40 p-1.5 backdrop-blur-md"
          >
            {slides.map((slide, idx) => {
              const isActive = idx === activeSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goToSlide(idx)}
                  onMouseEnter={() => goToSlide(idx)}
                  className={`relative px-4 py-2 sm:px-5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#171426] font-semibold"
                      : "text-[#b7b0c5] hover:text-[#f5f3f8]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sdi-step-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full shadow-[0_6px_20px_rgba(244,123,53,0.28)]"
                      style={{ backgroundColor: slide.accent }}
                    />
                  )}
                  <span className="relative z-10">{slide.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Architectural Stage (No heavy card box) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.5 }}
          className="relative w-full border-t border-white/10 pt-8 sm:pt-10 touch-pan-y select-none"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (
                  info.offset.x < -SWIPE_THRESHOLD ||
                  info.velocity.x < -300
                ) {
                  goToSlide(activeSlide + 1);
                } else if (
                  info.offset.x > SWIPE_THRESHOLD ||
                  info.velocity.x > 300
                ) {
                  goToSlide(activeSlide - 1);
                }
              }}
              className="w-full cursor-grab active:cursor-grabbing"
            >
              {/* Open Editorial Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center border shrink-0"
                    style={{
                      backgroundColor: `${current.accent}15`,
                      borderColor: `${current.accent}50`,
                      color: current.accent,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span
                      className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase block mb-0.5"
                      style={{ color: current.accent }}
                    >
                      {current.category}
                    </span>
                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#f5f3f8]">
                      {current.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm sm:text-base font-medium text-[#f5f3f8]/90 max-w-xl leading-relaxed md:text-right">
                  {current.summary}
                </p>
              </div>

              {/* Hairline-Divided Key Takeaways (No inner cards) */}
              {current.points ? (
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-y border-white/10">
                  {current.points.map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.06 + idx * 0.06 }}
                      className="py-6 md:px-7 first:md:pl-0 last:md:pr-0 transition-colors hover:bg-white/[0.015]"
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: current.accent }}
                        />
                        <h4 className="font-heading text-base sm:text-lg font-bold text-[#f5f3f8]">
                          {item.label}
                        </h4>
                      </div>
                      <p className="text-sm text-[#b7b0c5] leading-relaxed pl-4.5">
                        {item.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-y border-white/10 py-7">
                  <p className="lg:col-span-6 text-[#b7b0c5] text-sm sm:text-base leading-relaxed">
                    {current.description}
                  </p>
                  <div className="lg:col-span-6 border-l-2 border-[#f47b35] pl-5 py-1">
                    <div className="flex items-start gap-3">
                      <XCircle className="w-5 h-5 text-[#f47b35] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-heading text-base sm:text-lg font-bold text-[#f5f3f8] mb-1">
                          {current.calloutTitle}
                        </h4>
                        <p className="text-[#b7b0c5] text-sm leading-relaxed">
                          {current.callout}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Bottom Indicator Dots */}
        <div className="mt-5 flex flex-col items-center justify-center gap-1.5">
          <div className="flex items-center gap-2.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Show ${slide.title}`}
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  width: idx === activeSlide ? "36px" : "8px",
                  backgroundColor:
                    idx === activeSlide
                      ? slide.accent
                      : "rgba(183, 176, 197, 0.3)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}