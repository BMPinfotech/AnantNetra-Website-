"use client";

import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useContactModal } from "@/app/components/ContactModal";
import { EASE_OUT_EXPO, MotionPulseDot } from "@/components/motion/MotionPrimitives";

export default function QuantiqenHero() {
  const prefersReducedMotion = useReducedMotion();
  const { openContactModal } = useContactModal();

  return (
    <section
      id="quantiqen-hero"
      className="relative flex flex-col items-center justify-center overflow-hidden px-4 pt-28 pb-8 bg-[#171426]"
    >
      {/* Unified Seamless Grid (identical to ProblemAndSDI) */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Centered Upper Glow */}
      <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[26rem] sm:w-[42rem] sm:h-[30rem] bg-[#f47b35]/[0.065] rounded-full blur-[130px] pointer-events-none" />

      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? {}
            : { scale: [1, 1.08, 1], opacity: [0.3, 0.5, 0.3] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-16 right-[10%] w-44 h-44 bg-[#9b8bbf]/[0.09] rounded-full blur-[90px] pointer-events-none"
      />

      {/* Brand Corner Brackets */}
      <div className="absolute top-10 left-6 sm:left-14 w-12 h-12 border-t border-l border-[#9b8bbf]/25 rounded-tl-xl pointer-events-none" />
      <div className="absolute top-10 right-6 sm:right-14 w-12 h-12 border-t border-r border-[#f47b35]/25 rounded-tr-xl pointer-events-none" />

      {/* Main Content */}
      <div className="brand-container relative z-10 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="inline-flex items-center gap-2.5 px-4 py-2 mb-9 rounded-full border border-white/10 bg-[#272238]/60 backdrop-blur-xl shadow-[0_0_25px_rgba(244,123,53,0.08)]"
        >
          <span className="relative flex h-2 w-2 items-center justify-center">
            <MotionPulseDot className="absolute inline-flex h-full w-full rounded-full bg-[#f47b35]" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f47b35]" />
          </span>

          <span
            className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-[#f5f3f8]/90 uppercase"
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
          className="flex justify-center mb-5 sm:mb-6"
        >
          <h1 className="mx-auto max-w-3xl lg:max-w-4xl font-heading text-[1.65rem] leading-[1.16] font-bold tracking-tight text-center text-[#f5f3f8] sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem]">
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
            </motion.span>{" "}
            Decisions Your Organization Can Act On
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="text-sm sm:text-base md:text-[17px] text-[#b7b0c5] max-w-2xl mx-auto mb-9 leading-relaxed tracking-normal font-normal"
        >
          QUANTIQEN is a Security Decision Infrastructure platform designed to
          help organizations connect security signals with business context,
          evaluate security risks, understand business impact and make more
          informed next-step decisions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: EASE_OUT_EXPO }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.div
            whileHover={prefersReducedMotion ? {} : { y: -3, scale: 1.02 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
          >
            <button
              type="button"
              onClick={() => openContactModal("sales")}
              className="group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden px-7 py-3.5 text-sm font-bold rounded-xl bg-[#f47b35] text-[#171426] hover:brightness-110 hover:shadow-[0_0_30px_-5px_rgba(244,123,53,0.55)] transition-all duration-300"
            >
              <span className="relative z-10">Request a Demo</span>
              <ArrowRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>

          <motion.div
            whileHover={prefersReducedMotion ? {} : { y: -3 }}
            whileTap={prefersReducedMotion ? {} : { scale: 0.97 }}
          >
            <a
              href="#pricing"
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold rounded-xl border border-white/10 bg-[#272238]/60 backdrop-blur-sm text-[#f5f3f8] hover:border-[#f47b35]/60 hover:text-[#f47b35] hover:bg-[#272238] transition-all duration-300"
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
        className="relative z-10 mt-8 flex flex-col items-center"
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent via-[#9b8bbf]/45 to-[#f47b35]" />
        <span className="w-2 h-2 rounded-full bg-[#f47b35] shadow-[0_0_12px_#f47b35]" />
      </div>
    </section>
  );
}