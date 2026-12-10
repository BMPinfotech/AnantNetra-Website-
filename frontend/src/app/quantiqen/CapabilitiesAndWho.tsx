"use client";

import { useState } from "react";
import {
  Shield,
  Plug,
  Gauge,
  FileText,
  Lock,
  Briefcase,
  Scale,
  Network,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const capabilities = [
  {
    icon: Plug,
    title: "Security API access & integration",
    desc: "Designed to support API-first integration into your workflows (where available).",
    accent: "#9b8bbf",
  },
  {
    icon: Gauge,
    title: "Risk scoring",
    desc: "Helps translate signals into risk-oriented views to support prioritization.",
    accent: "#f47b35",
  },
  {
    icon: Shield,
    title: "Decision support",
    desc: "Structured guidance to help teams choose clearer next steps.",
    accent: "#f47b35",
  },
  {
    icon: FileText,
    title: "Structured reporting & recommendations",
    desc: "Outputs designed to be shareable with technical and business stakeholders.",
    accent: "#9b8bbf",
  },
  {
    icon: Lock,
    title: "Access controls",
    desc: "Designed with access control considerations for team-based use.",
    accent: "#f47b35",
  },
];

const audiences = [
  {
    icon: Shield,
    label: "Security teams",
    role: "Prioritize threats faster with business context",
    accent: "#f47b35",
  },
  {
    icon: Briefcase,
    label: "IT leaders",
    role: "Align security response with operational impact",
    accent: "#9b8bbf",
  },
  {
    icon: Scale,
    label: "Risk and compliance stakeholders",
    role: "Audit-ready, defensible decision reasoning",
    accent: "#9b8bbf",
  },
  {
    icon: Network,
    label: "Organizations managing multiple security systems",
    role: "Unify signals across fragmented tools",
    accent: "#f47b35",
  },
];

const SWIPE_THRESHOLD = 50;

export default function CapabilitiesAndWho() {
  const [activeCap, setActiveCap] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [selectedAudience, setSelectedAudience] = useState<number>(0);

  const goToCap = (index: number) => {
    const next = (index + capabilities.length) % capabilities.length;
    setDirection(next > activeCap ? 1 : -1);
    setActiveCap(next);
  };

  const currentCap = capabilities[activeCap];
  const CurrentCapIcon = currentCap.icon;

  return (
    <section className="relative w-full pt-10 pb-20 md:pt-12 md:pb-24 overflow-hidden bg-[#171426] content-visibility-auto">
      {/* Unbroken Grid Matching Files 1, 2, and 3 */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Centered Subtle Ambient Glow */}
      <div className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[38rem] h-[24rem] bg-[#9b8bbf]/[0.055] rounded-full blur-[140px] pointer-events-none" />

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
              CAPABILITIES
            </span>
          </div>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#f5f3f8] max-w-4xl mx-auto leading-tight">
            Built to support{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f47b35] to-[#9b8bbf]">
              better security decisions
            </span>
          </h2>
          <p className="mt-3.5 text-[#b7b0c5] max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            The items below describe what QUANTIQEN is designed to support today
            or in supported offerings. Details may vary by plan; we do not
            publish proprietary scoring logic or internal thresholds.
          </p>
        </motion.div>

        {/* MOBILE VIEW: Touch-Swipe Capabilities Slider (< md) */}
        <div className="md:hidden mb-14">
          <div className="relative rounded-2xl border border-white/10 bg-[#272238]/85 backdrop-blur-xl overflow-hidden shadow-xl">
            <div
              className="h-1 w-full"
              style={{
                background: `linear-gradient(90deg, ${currentCap.accent}, #9b8bbf)`,
              }}
            />

            <div className="p-6 touch-pan-y select-none overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentCap.title}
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
                      goToCap(activeCap + 1);
                    } else if (
                      info.offset.x > SWIPE_THRESHOLD ||
                      info.velocity.x > 300
                    ) {
                      goToCap(activeCap - 1);
                    }
                  }}
                  className="cursor-grab active:cursor-grabbing"
                >
                  <div className="mb-5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center border"
                      style={{
                        backgroundColor: `${currentCap.accent}20`,
                        borderColor: `${currentCap.accent}55`,
                        color: currentCap.accent,
                      }}
                    >
                      <CurrentCapIcon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#f5f3f8] mb-2">
                    {currentCap.title}
                  </h3>
                  <p className="text-sm text-[#b7b0c5] leading-relaxed">
                    {currentCap.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-4 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              {capabilities.map((cap, idx) => (
                <button
                  key={cap.title}
                  type="button"
                  onClick={() => goToCap(idx)}
                  aria-label={`Show ${cap.title}`}
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: idx === activeCap ? "28px" : "8px",
                    backgroundColor:
                      idx === activeCap
                        ? cap.accent
                        : "rgba(183, 176, 197, 0.3)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* DESKTOP VIEW: 6-Slot Balanced Grid (md+) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-6 gap-5 mb-16">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            // Top 3 cards span 2 cols each; bottom 2 cards span 3 cols each for a clean symmetric layout
            const colSpan = idx < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.08 }}
                transition={{ delay: idx * 0.06, duration: 0.4 }}
                whileHover={{ y: -4 }}
                className={`${colSpan} group relative rounded-2xl border border-white/10 bg-[#272238]/65 hover:bg-[#272238] backdrop-blur-xl p-6 sm:p-7 transition-all duration-300 overflow-hidden`}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, ${cap.accent}, #9b8bbf)`,
                  }}
                />

                <div className="mb-5">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105"
                    style={{
                      backgroundColor: `${cap.accent}18`,
                      borderColor: `${cap.accent}45`,
                      color: cap.accent,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-[#f5f3f8] mb-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-[#b7b0c5] leading-relaxed">
                  {cap.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* WHO IT IS FOR — Integrated Bottom Band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-white/10 bg-[#272238]/75 backdrop-blur-xl p-6 sm:p-9 lg:p-11 relative overflow-hidden"
        >
          <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#9b8bbf] via-[#f47b35] to-[#9b8bbf]" />

          <div className="text-center max-w-2xl mx-auto mb-8">
            <span
              className="text-[11px] font-semibold text-[#9b8bbf] tracking-[0.2em] uppercase mb-2.5 block"
              style={{ fontFamily: "var(--font-jetbrains-mono, monospace)" }}
            >
              WHO IT IS FOR
            </span>
            <h3 className="text-2xl md:text-3xl font-bold text-[#f5f3f8]">
              Teams that need clearer security decisions
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {audiences.map((aud, idx) => {
              const Icon = aud.icon;
              const isSelected = selectedAudience === idx;

              return (
                <motion.button
                  key={aud.label}
                  type="button"
                  onClick={() => setSelectedAudience(idx)}
                  onMouseEnter={() => setSelectedAudience(idx)}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className={`text-left flex items-start justify-between gap-4 rounded-xl border p-4 sm:p-5 transition-all duration-200 ${
                    isSelected
                      ? "border-[#f47b35]/55 bg-[#171426]/85 shadow-[0_10px_28px_rgba(244,123,53,0.14)]"
                      : "border-white/10 bg-[#171426]/55 hover:border-white/20"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 mt-0.5"
                      style={{
                        backgroundColor: `${aud.accent}18`,
                        borderColor: `${aud.accent}45`,
                        color: aud.accent,
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-sm sm:text-base font-bold text-[#f5f3f8] mb-0.5">
                        {aud.label}
                      </span>
                      <span className="block text-xs sm:text-sm text-[#b7b0c5]">
                        {aud.role}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center border shrink-0 mt-1 transition-colors ${
                      isSelected
                        ? "border-[#f47b35] bg-[#f47b35] text-[#171426]"
                        : "border-white/10 text-transparent"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}