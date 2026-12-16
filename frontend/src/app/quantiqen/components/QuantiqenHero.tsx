"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useContactModal } from "@/components/common/ContactModal";
import { EASE_OUT_EXPO, MotionPulseDot } from "@/components/motion/MotionPrimitives";

export default function QuantiqenHero() {
  const prefersReducedMotion = useReducedMotion();
  const { openContactModal } = useContactModal();

  return (
    <section
      id="quantiqen-hero"
      className="relative flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 pt-20 pb-6 sm:pt-24 bg-[#171426]"
    >
      {/* Unified Seamless Grid (identical to ProblemAndSDI) */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Centered Upper Glow */}
      <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[22rem] h-[20rem] sm:w-[42rem] sm:h-[30rem] bg-[#f47b35]/[0.065] rounded-full blur-[110px] sm:blur-[130px] pointer-events-none" />

      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? {}
            : { scale: [1, 1.08, 1], opacity: [0.3, 0.5, 0.3] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-16 right-[10%] w-36 h-36 sm:w-44 sm:h-44 bg-[#9b8bbf]/[0.09] rounded-full blur-[90px] pointer-events-none"
      />

      {/* Brand Corner Brackets */}
      <div className="hidden sm:block absolute top-10 left-14 w-12 h-12 border-t border-l border-[#9b8bbf]/25 rounded-tl-xl pointer-events-none" />
      <div className="hidden sm:block absolute top-10 right-14 w-12 h-12 border-t border-r border-[#f47b35]/25 rounded-tr-xl pointer-events-none" />

      {/* Main Content */}
      <div className="brand-container relative z-10 w-full mx-auto flex flex-col items-center justify-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="inline-flex items-center justify-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 mb-5 sm:mb-6 max-w-full rounded-full border border-white/10 bg-[#272238]/60 backdrop-blur-xl shadow-[0_0_25px_rgba(244,123,53,0.08)]"
        >
          <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
            <MotionPulseDot className="absolute inline-flex h-full w-full rounded-full bg-[#f47b35]" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f47b35]" />
          </span>

          <span
            className="text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] sm:tracking-[0.18em] text-[#f5f3f8]/90 uppercase leading-tight"
            style={{ fontFamily: "var(--font-jetbrains-mono, monospace)" }}
          >
            Security Decision Infrastructure (SDI)
          </span>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="w-full flex flex-col items-center justify-center mb-5 sm:mb-6"
        >
          <h1 className="flex flex-col items-center justify-center font-heading text-3xl leading-[1.14] font-bold tracking-tight text-center text-[#f5f3f8] sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem]">
            {/* Line 1 */}
            <span className="flex flex-wrap items-center justify-center gap-x-3 text-center mb-1.5">
              <motion.span
                initial={{ backgroundPosition: "0% 50%" }}
                animate={
                  prefersReducedMotion
                    ? {}
                    : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
                }
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.02 }}
                className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#f47b35] via-[#9b8bbf] to-[#f47b35] bg-[length:200%_auto] drop-shadow-[0_0_24px_rgba(244,123,53,0.35)] cursor-default"
              >
                Security Intelligence
              </motion.span>
              <span className="inline-block">Security Decisions,</span>
            </span>

            {/* Line 2 */}
            <span className="inline-block text-center">
              Backed by Context and Intelligence.
            </span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="text-sm sm:text-base md:text-[17px] text-[#b7b0c5] max-w-2xl mx-auto mb-7 leading-relaxed tracking-normal font-normal text-center"
        >
          QUANTIQEN is a Security Decision Infrastructure (SDI) platform that transforms security
          findings into prioritised risk insights and actionable recommendations. It helps organisations
          understand what matters, why it matters and what to address next.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4"
        >
          <motion.div
            whileHover={prefersReducedMotion ? {} : { y: -3, scale: 1.02 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
            className="w-full sm:w-auto"
          >
            <button
              type="button"
              onClick={() => openContactModal("sales")}
              className="group relative w-full sm:w-auto inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden px-7 py-3.5 text-sm font-bold rounded-xl bg-[#f47b35] text-[#171426] hover:brightness-110 hover:shadow-[0_0_30px_-5px_rgba(244,123,53,0.55)] transition-all duration-300"
            >
              <span className="relative z-10">Request a Demo</span>
              <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>

          <motion.div
            whileHover={prefersReducedMotion ? {} : { y: -3 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
            className="w-full sm:w-auto"
          >
            <a
              href="#pricing"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-xl border border-white/10 bg-[#272238]/60 backdrop-blur-sm text-[#f5f3f8] hover:border-[#f47b35]/60 hover:text-[#f47b35] hover:bg-[#272238] transition-all duration-300"
            >
              Explore Pricing
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Seamless Visual Conduit Connecting Hero into ProblemAndSDI */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-6 flex flex-col items-center justify-center"
      >
        <div className="w-px h-7 bg-gradient-to-b from-transparent via-[#9b8bbf]/45 to-[#f47b35]" />
        <span className="w-2 h-2 rounded-full bg-[#f47b35] shadow-[0_0_12px_#f47b35]" />
      </div>
    </section>
  );
}