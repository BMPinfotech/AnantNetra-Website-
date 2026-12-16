"use client";

import { ArrowRight, Shield } from "lucide-react";
import { motion } from "framer-motion";
import { useContactModal } from "@/components/common/ContactModal";

export default function QuantiqenFooter() {
  const { openContactModal } = useContactModal();
  return (
    <section className="relative w-full pt-6 pb-12 md:pt-8 md:pb-16 overflow-hidden bg-[#171426] content-visibility-auto">
      {/* Unbroken Grid Matching Rest of Page */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Centered Ambient Radial Glow (Matches Home PreFooterCTA) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,123,53,0.12)_0%,rgba(155,139,191,0.06)_45%,transparent_72%)]"
      />

      <div className="brand-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl border-t border-white/10 pt-8 md:pt-10 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#f47b35]/35 bg-[#f47b35]/10 px-3.5 py-1.5 text-[#f47b35] mb-5">
            <Shield className="w-4 h-4" />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
              Start With Decision Clarity
            </span>
          </div>

          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#f5f3f8] leading-tight">
            Move from Security Findings{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f47b35] to-[#9b8bbf]">
              to Informed Decisions.
            </span>
          </h2>

          <p className="mt-4 text-base md:text-lg text-[#b7b0c5] max-w-xl mx-auto">
           Understand your security risks, prioritise what matters and make more informed decisions with QUANTIQEN.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => openContactModal("sales")}
              className="inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-3 text-sm font-bold rounded-full bg-[#f47b35] text-[#171426] hover:brightness-110 hover:shadow-[0_0_28px_-4px_rgba(244,123,53,0.6)] active:scale-95 transition-all duration-200"
            >
              <span>Request Access</span>
            </button>

            <button
              type="button"
              onClick={() => openContactModal()}
              className="group inline-flex cursor-pointer items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full border border-white/15 bg-transparent text-[#f5f3f8] hover:border-[#f47b35]/60 hover:text-[#f47b35] transition-all duration-200"
            >
              <span>Talk to the team</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}