"use client";

import { ArrowUpRight } from "lucide-react";
import { m } from "framer-motion";

import { useContactModal } from "@/components/common/ContactModal";
import { MotionPulseDot, MotionReveal } from "@/components/motion/MotionPrimitives";

export default function PreFooterCTA() {
  const { openContactModal } = useContactModal();

  return (
    <section className="relative w-full overflow-hidden py-8 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,123,53,0.1)_0%,rgba(155,139,191,0.06)_45%,transparent_72%)]"
      />

      <div className="brand-container relative z-10">
        <MotionReveal y={12} className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2">
            <MotionPulseDot className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            <span className="brand-eyebrow text-brand-accent">
              Let&apos;s Talk About Your Next Project
            </span>
          </div>

          <h2 className="brand-heading mt-4 text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] leading-tight text-brand-text">
            Have a problem worth solving? Let&apos;s work on it.
          </h2>

          <p className="brand-prose mx-auto mt-4 max-w-xl text-sm sm:text-base md:text-lg">
            Whether you have a product idea, a cybersecurity concern or an
            existing system that needs improvement, tell us what you are working
            on.
          </p>

          <m.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="mt-8 flex justify-center"
          >
            <button
              type="button"
              onClick={() => openContactModal()}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-brand-accent/60 bg-brand-accent px-7 py-3.5 text-sm font-semibold text-brand-ink shadow-lg shadow-brand-accent/20 transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_28px_-4px_rgba(244,123,53,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
            >
              <span>Talk to AnantNetra</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </m.div>

          <p className="mt-4 text-xs text-brand-muted">
            No complicated sales process. Just a conversation about your
            requirements.
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
