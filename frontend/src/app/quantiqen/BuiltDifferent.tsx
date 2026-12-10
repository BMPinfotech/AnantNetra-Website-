"use client";

import { useState } from "react";
import { BrainCircuit, CircleCheckBig, Gauge, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const cards = [
  {
    title: "Deterministic scoring, AI-explained",
    icon: BrainCircuit,
    accent: "#f47b35",
    description:
      "The BIS score is math, not a model output — reproducible and defensible in front of a board or a regulator. AI is bounded to explanation-only, grounded via RAG over your own findings store.",
    bottomLine: "VS. probabilistic AI risk scores that shift on re-run",
  },
  {
    title: "Business impact, not just severity",
    icon: Gauge,
    accent: "#9b8bbf",
    description:
      "A critical CVE on a dev sandbox and one on your payments gateway are not the same finding. BIS weighs asset criticality and revenue exposure into the score itself.",
    bottomLine: "VS. CVSS-only prioritization that floods every team",
  },
  {
    title: "One deployable engine, five modules",
    icon: Layers,
    accent: "#f47b35",
    description:
      "Consolidated from two services into one unit after a CTO-level architecture review — with a mandatory Findings Store as the single source of truth across every module.",
    bottomLine: "VS. sprawling microservices no small team can operate",
  },
];

const SWIPE_THRESHOLD = 50;

export default function BuiltDifferent() {
  const [selected, setSelected] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  const goToCard = (index: number) => {
    const next = (index + cards.length) % cards.length;
    setDirection(next > selected ? 1 : -1);
    setSelected(next);
  };

  const activeCard = cards[selected];
  const ActiveIcon = activeCard.icon;

  return (
    <section
      id="built-different"
      className="relative w-full pt-10 pb-20 md:pt-12 md:pb-24 overflow-hidden bg-[#171426] content-visibility-auto"
    >
      {/* Unbroken Grid Matching Rest of Page */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Centered Brand Ambient Glow */}
      <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[38rem] h-[22rem] bg-[#9b8bbf]/[0.055] rounded-full blur-[140px] pointer-events-none" />

      <div className="brand-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-10 md:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-3.5 rounded-full border border-white/10 bg-[#272238]/60 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f47b35]" />
            <span
              className="text-[11px] font-semibold text-[#f47b35] tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-jetbrains-mono, monospace)" }}
            >
              BUILT DIFFERENT
            </span>
          </div>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#f5f3f8] max-w-4xl mx-auto leading-tight">
            Three Decisions Most Platforms{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f47b35] to-[#9b8bbf]">
              Didn&apos;t Make
            </span>
          </h2>
        </motion.div>

        {/* MOBILE VIEW: Pill Tabs + Open Swipeable Editorial Panel (< md) */}
        <div className="md:hidden">
          <div className="grid grid-cols-3 gap-1 rounded-full border border-white/10 bg-[#272238]/40 p-1 mb-6 backdrop-blur-md">
            {cards.map((card, idx) => {
              const isCurrent = idx === selected;
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => goToCard(idx)}
                  className={`relative py-2 px-2 rounded-full text-center transition-colors ${
                    isCurrent ? "text-[#171426]" : "text-[#b7b0c5]"
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="mobile-built-tab"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: card.accent }}
                    />
                  )}
                  <span className="relative z-10 block text-xs font-bold truncate">
                    {card.title.split(",")[0]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border-y border-white/10 py-6 touch-pan-y select-none overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeCard.title}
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
                    goToCard(selected + 1);
                  } else if (
                    info.offset.x > SWIPE_THRESHOLD ||
                    info.velocity.x > 300
                  ) {
                    goToCard(selected - 1);
                  }
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                <div className="mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center border"
                    style={{
                      backgroundColor: `${activeCard.accent}18`,
                      borderColor: `${activeCard.accent}55`,
                      color: activeCard.accent,
                    }}
                  >
                    <ActiveIcon className="w-4.5 h-4.5" />
                  </div>
                </div>

                <h3 className="font-heading text-xl font-bold text-[#f5f3f8] mb-2.5">
                  {activeCard.title}
                </h3>
                <p className="text-sm text-[#b7b0c5] leading-relaxed mb-5">
                  {activeCard.description}
                </p>

                <div
                  className="border-l-2 pl-3.5 py-0.5"
                  style={{ borderColor: activeCard.accent }}
                >
                  <p className="flex items-start gap-2 text-xs text-[#f5f3f8]/90 leading-relaxed">
                    <CircleCheckBig
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: activeCard.accent }}
                    />
                    <span>{activeCard.bottomLine}</span>
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              {cards.map((card, idx) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => goToCard(idx)}
                  aria-label={`Show ${card.title}`}
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: idx === selected ? "28px" : "8px",
                    backgroundColor:
                      idx === selected
                        ? card.accent
                        : "rgba(183, 176, 197, 0.3)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* DESKTOP VIEW: Open 3-Column Hairline-Divided Comparison (md+) */}
        <div className="hidden md:grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 border-y border-white/10">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            const isActive = selected === idx;

            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.08 }}
                transition={{ delay: idx * 0.08, duration: 0.4 }}
                onMouseEnter={() => setSelected(idx)}
                onClick={() => setSelected(idx)}
                className={`group relative py-8 px-7 first:pl-2 last:pr-2 flex flex-col justify-between cursor-pointer transition-colors duration-300 ${
                  isActive ? "bg-white/[0.025]" : "hover:bg-white/[0.015]"
                }`}
              >
                {/* Sliding Top Hairline Glow */}
                {isActive && (
                  <motion.div
                    layoutId="built-different-glow"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{
                      background: `linear-gradient(90deg, ${card.accent}, #9b8bbf)`,
                    }}
                  />
                )}

                <div>
                  <div className="mb-6">
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center border transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: isActive
                          ? `${card.accent}18`
                          : "transparent",
                        borderColor: isActive
                          ? `${card.accent}65`
                          : "rgba(255, 255, 255, 0.12)",
                        color: card.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-heading text-lg lg:text-xl font-bold text-[#f5f3f8] mb-3">
                    {card.title}
                  </h3>

                  <p className="text-sm text-[#b7b0c5] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Open Left-Border Comparison Line */}
                <div
                  className="mt-7 border-l-2 pl-3.5 py-0.5 transition-colors"
                  style={{
                    borderColor: isActive
                      ? card.accent
                      : "rgba(255, 255, 255, 0.14)",
                  }}
                >
                  <p className="flex items-start gap-2 text-xs sm:text-sm text-[#f5f3f8]/90 leading-relaxed">
                    <CircleCheckBig
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: card.accent }}
                    />
                    <span>{card.bottomLine}</span>
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}