"use client";

import { useState } from "react";
import { ShieldCheck, ScanSearch, Package, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  {
    title: "Responsible Data Handling",
    tag: "Regulatory Native",
    icon: ShieldCheck,
    accent: "#f47b35",
    description:
      "Focus on appropriate data handling and security controls throughout the product's development.",
  },
  {
    title: "India-Relevant Use Cases",
    tag: "India-First Telemetry",
    icon: ScanSearch,
    accent: "#9b8bbf",
    description:
      "Consider cybersecurity challenges and operational requirements relevant to Indian businesses.",
  },
  {
    title: "Practical Adoption",
    tag: "Accessible Adoption",
    icon: Package,
    accent: "#9b8bbf",
    description:
      "Develop workflows that can be understood and adopted by growing organisations.",
  },
  {
    title: "Built for Growing Organisations",
    tag: "Data Sovereignty",
    icon: MapPin,
    accent: "#f47b35",
    description:
      "Focus on practical security decision workflows that support organisations as their needs evolve.",
  },
];

const SWIPE_THRESHOLD = 50;

export default function IndiaMoat() {
  const [selected, setSelected] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  const goToFeature = (index: number) => {
    const next = (index + features.length) % features.length;
    setDirection(next > selected ? 1 : -1);
    setSelected(next);
  };

  const activeFeature = features[selected];
  const ActiveIcon = activeFeature.icon;

  return (
    <section
      id="india-moat"
      className="relative w-full py-8 md:py-10 overflow-x-clip bg-[#171426] content-visibility-auto"
    >
      {/* Unbroken Grid Matching Rest of Page */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Centered Brand Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[38rem] h-[22rem] bg-[#f47b35]/[0.05] rounded-full blur-[140px] pointer-events-none" />

      <div className="brand-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Sticky Narrative & Moat Callout (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full border border-white/10 bg-[#272238]/60 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f47b35]" />
              <span
                className="text-[11px] font-semibold text-[#f47b35] tracking-[0.2em] uppercase"
                style={{ fontFamily: "var(--font-jetbrains-mono, monospace)" }}
              >
                BEFORE OTHERS
              </span>
            </div>

            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#f5f3f8] leading-tight">
              Designed with Indian Business and{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f47b35] to-[#9b8bbf]">
                Security Needs in Mind.
              </span>
            </h2>

            <p className="mt-4 text-base md:text-lg text-[#b7b0c5] leading-relaxed">
              QUANTIQEN is designed to address practical cybersecurity challenges faced by Indian organisations, helping businesses gain better visibility into security risks, prioritise critical issues and make informed, risk-based security decisions.
            </p>
          </motion.div>

          {/* Right Column: Mobile Slider + Desktop Open Editorial Matrix (7 cols) */}
          <div className="lg:col-span-7">
            {/* MOBILE VIEW: Pill Tabs + Open Swipeable Panel (< md) */}
            <div className="md:hidden">
              <div className="grid grid-cols-4 gap-1 rounded-full border border-white/10 bg-[#272238]/40 p-1 mb-6 backdrop-blur-md">
                {features.map((feat, idx) => {
                  const Icon = feat.icon;
                  const isCurrent = idx === selected;
                  return (
                    <button
                      key={feat.title}
                      type="button"
                      aria-label={feat.title}
                      onClick={() => goToFeature(idx)}
                      className={`relative py-2 px-1.5 rounded-full flex items-center justify-center gap-1 transition-colors ${
                        isCurrent ? "text-[#171426]" : "text-[#b7b0c5]"
                      }`}
                    >
                      {isCurrent && (
                        <motion.span
                          layoutId="mobile-moat-tab"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 28,
                          }}
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: feat.accent }}
                        />
                      )}
                      <Icon className="relative z-10 w-3.5 h-3.5 shrink-0" />
                    </button>
                  );
                })}
              </div>

              <div className="border-y border-white/10 py-6 touch-pan-y select-none overflow-hidden">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeFeature.title}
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
                        goToFeature(selected + 1);
                      } else if (
                        info.offset.x > SWIPE_THRESHOLD ||
                        info.velocity.x > 300
                      ) {
                        goToFeature(selected - 1);
                      }
                    }}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center border"
                        style={{
                          backgroundColor: `${activeFeature.accent}18`,
                          borderColor: `${activeFeature.accent}55`,
                          color: activeFeature.accent,
                        }}
                      >
                        <ActiveIcon className="w-4.5 h-4.5" />
                      </div>
                      <span
                        className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color: activeFeature.accent }}
                      >
                        {activeFeature.tag}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-bold text-[#f5f3f8] mb-2.5">
                      {activeFeature.title}
                    </h3>

                    <p className="text-sm text-[#b7b0c5] leading-relaxed">
                      {activeFeature.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-4 flex flex-col items-center gap-2">
                <div className="flex items-center gap-2">
                  {features.map((feat, idx) => (
                    <button
                      key={feat.title}
                      type="button"
                      onClick={() => goToFeature(idx)}
                      aria-label={`Show ${feat.title}`}
                      className="h-2 rounded-full transition-all duration-300"
                      style={{
                        width: idx === selected ? "28px" : "8px",
                        backgroundColor:
                          idx === selected
                            ? feat.accent
                            : "rgba(183, 176, 197, 0.3)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* DESKTOP VIEW: Open Hairline-Divided 2-Column Editorial Matrix (md+) */}
            <div className="hidden md:grid md:grid-cols-2 border-t border-white/10">
              {features.map((feature, idx) => {
                const Icon = feature.icon;
                const isActive = selected === idx;

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ delay: idx * 0.07, duration: 0.4 }}
                    onMouseEnter={() => setSelected(idx)}
                    onClick={() => setSelected(idx)}
                    className={`group relative border-b border-white/10 p-6 sm:p-7 cursor-pointer transition-colors duration-300 ${
                      idx % 2 === 0 ? "md:border-r md:border-white/10" : ""
                    } ${isActive ? "bg-white/[0.025]" : "hover:bg-white/[0.015]"}`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="india-moat-glow"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                        className="absolute left-0 top-0 bottom-0 w-[2px]"
                        style={{
                          background: `linear-gradient(180deg, ${feature.accent}, #9b8bbf)`,
                        }}
                      />
                    )}

                    <div className="mb-4 flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center border transition-transform duration-300 group-hover:scale-105"
                        style={{
                          backgroundColor: isActive
                            ? `${feature.accent}18`
                            : "transparent",
                          borderColor: isActive
                            ? `${feature.accent}65`
                            : "rgba(255, 255, 255, 0.12)",
                          color: feature.accent,
                        }}
                      >
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <span
                        className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color: feature.accent }}
                      >
                        {feature.tag}
                      </span>
                    </div>

                    <h3 className="font-heading text-lg font-bold text-[#f5f3f8] mb-2">
                      {feature.title}
                    </h3>

                    <p className="text-sm text-[#b7b0c5] leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}