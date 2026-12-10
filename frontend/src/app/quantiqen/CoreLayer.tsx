"use client";

import { useState } from "react";
import { Radar, SearchCheck, BarChart3, Target } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const stages = [
  {
    title: "Detect",
    subtitle: "Gather all security signals",
    accent: "#9b8bbf",
    icon: Radar,
    description:
      "Pulls alerts and exposure signals from your assets, identities, cloud configs, and vendors into one stream.",
  },
  {
    title: "Understand",
    subtitle: "Add real business context",
    accent: "#9b8bbf",
    icon: SearchCheck,
    description:
      "Enriches raw alerts with live threat intel and business relevance so you know what actually matters.",
  },
  {
    title: "Score",
    subtitle: "Rank risk consistently",
    accent: "#f47b35",
    icon: BarChart3,
    description:
      "Calculates a deterministic Business Impact Score—same inputs always produce the exact same priority.",
  },
  {
    title: "Decide",
    subtitle: "Act with clear reasoning",
    accent: "#f47b35",
    icon: Target,
    description:
      "Explains why a threat ranks high in plain language so your team can take confident, defensible action.",
  },
];

const SWIPE_THRESHOLD = 50;

export default function CoreLayer() {
  const [selected, setSelected] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  const goToStage = (index: number) => {
    const next = (index + stages.length) % stages.length;
    setDirection(next > selected ? 1 : -1);
    setSelected(next);
  };

  const activeStage = stages[selected];
  const ActiveIcon = activeStage.icon;

  return (
    <section
      id="sdi-core"
      className="relative w-full pt-8 pb-20 md:pt-10 md:pb-24 overflow-hidden bg-[#171426] content-visibility-auto"
    >
      {/* Identical Unmasked Grid Matching Hero & ProblemAndSDI */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Centered Glow Behind the 4 Cards (away from section top seam) */}
      <div className="absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[20rem] bg-[#f47b35]/[0.05] rounded-full blur-[140px] pointer-events-none" />

      <div className="brand-container relative z-10">
        {/* Clean, Scannable Header */}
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
              HOW IT WORKS
            </span>
          </div>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#f5f3f8] max-w-4xl mx-auto leading-tight">
            From noisy signals to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f47b35] to-[#9b8bbf]">
              four clear stages
            </span>
          </h2>
          <p className="mt-3 text-[#b7b0c5] max-w-xl mx-auto text-base md:text-lg">
            A simple, repeatable path from raw security data to confident team action.
          </p>
        </motion.div>

        {/* MOBILE VIEW: Pill Tabs + Open Swipeable Stage (< md) */}
        <div className="md:hidden">
          <div className="flex justify-center mb-6">
            <div className="grid w-full grid-cols-4 gap-1 rounded-full border border-white/10 bg-[#272238]/40 p-1 backdrop-blur-md">
              {stages.map((stage, idx) => {
                const isCurrent = idx === selected;
                return (
                  <button
                    key={stage.title}
                    type="button"
                    onClick={() => goToStage(idx)}
                    className={`relative py-2 px-1.5 rounded-full text-center transition-colors ${
                      isCurrent ? "text-[#171426]" : "text-[#b7b0c5]"
                    }`}
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="mobile-core-tab"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full"
                        style={{ backgroundColor: stage.accent }}
                      />
                    )}
                    <span className="relative z-10 block text-xs font-bold truncate">
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Swipeable Stage (No boxed card) */}
          <div className="border-y border-white/10 py-6 touch-pan-y select-none overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeStage.title}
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
                    goToStage(selected + 1);
                  } else if (
                    info.offset.x > SWIPE_THRESHOLD ||
                    info.velocity.x > 300
                  ) {
                    goToStage(selected - 1);
                  }
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                <div className="mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center border"
                    style={{
                      backgroundColor: `${activeStage.accent}18`,
                      borderColor: `${activeStage.accent}55`,
                      color: activeStage.accent,
                    }}
                  >
                    <ActiveIcon className="w-4.5 h-4.5" />
                  </div>
                </div>

                <h3 className="font-heading text-2xl font-bold text-[#f5f3f8] mb-1">
                  {activeStage.title}
                </h3>
                <p
                  className="text-xs font-medium mb-3"
                  style={{ color: activeStage.accent }}
                >
                  {activeStage.subtitle}
                </p>
                <p className="text-sm text-[#b7b0c5] leading-relaxed">
                  {activeStage.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile Pagination Dots */}
          <div className="mt-5 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              {stages.map((stage, idx) => (
                <button
                  key={stage.title}
                  type="button"
                  onClick={() => goToStage(idx)}
                  aria-label={`Show stage ${stage.title}`}
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: idx === selected ? "28px" : "8px",
                    backgroundColor:
                      idx === selected
                        ? stage.accent
                        : "rgba(183, 176, 197, 0.3)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* DESKTOP VIEW: Open Horizontal Pipeline Bus + Hairline Strip (md+) */}
        <div className="hidden md:block relative">
          {/* Continuous Horizontal Connecting Bus Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-14 right-14 top-7 h-px bg-gradient-to-r from-[#9b8bbf]/35 via-[#f47b35]/60 to-[#f47b35]/35"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 lg:divide-x divide-white/10 border-b border-white/10">
            {stages.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = selected === idx;

              return (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.08 }}
                  transition={{ delay: idx * 0.08, duration: 0.4 }}
                  onClick={() => setSelected(idx)}
                  onMouseEnter={() => setSelected(idx)}
                  className={`group relative pb-8 pt-0 px-6 first:pl-2 last:pr-2 cursor-pointer transition-colors duration-300 flex flex-col ${
                    isActive ? "bg-white/[0.02]" : "hover:bg-white/[0.015]"
                  }`}
                >
                  {/* Circular Bus Node Sitting Directly on the Pipeline Line */}
                  <div className="relative z-10 mb-6">
                    <div
                      className="relative flex h-14 w-14 items-center justify-center rounded-full border bg-[#171426] transition-all duration-300 group-hover:scale-105"
                      style={{
                        borderColor: isActive
                          ? stage.accent
                          : "rgba(255, 255, 255, 0.14)",
                        color: stage.accent,
                        boxShadow: isActive
                          ? `0 0 26px -4px ${stage.accent}70`
                          : undefined,
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="core-stage-glow"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute -inset-1.5 rounded-full border border-dashed"
                          style={{ borderColor: `${stage.accent}70` }}
                        />
                      )}
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-[#f5f3f8] mb-1 transition-colors group-hover:text-white">
                    {stage.title}
                  </h3>
                  <p
                    className="text-xs font-medium mb-3"
                    style={{ color: stage.accent }}
                  >
                    {stage.subtitle}
                  </p>

                  <p className="text-sm text-[#b7b0c5] leading-relaxed">
                    {stage.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}