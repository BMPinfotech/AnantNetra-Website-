"use client";

import { ArrowRight } from "lucide-react";
import { m } from "framer-motion";

import { ButtonLink } from "@/components/brand/ButtonLink";
import { EASE_OUT_EXPO, MotionReveal } from "@/components/motion/MotionPrimitives";

export function AboutClosingCtaSection() {
  return (
    <section className="py-8 sm:py-10">
      <div className="brand-container">
        <MotionReveal>
          <div className="relative overflow-hidden rounded-3xl border border-line-dark bg-gradient-to-br from-brand-surface/50 via-brand-surface/20 to-brand-ink p-8 text-center sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 h-44 w-96 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,123,53,0.14)_0%,rgba(155,139,191,0.08)_45%,transparent_72%)]"
            />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="brand-heading text-2xl sm:text-3xl leading-tight text-brand-text md:text-4xl lg:text-[2.75rem]">
                Have an idea? Let&apos;s build something useful.
              </h2>
              <p className="brand-prose mt-4 text-sm leading-relaxed sm:text-base md:text-[17px]">
                Whether you are exploring a technology project, need
                cybersecurity support or want to know more about our products,
                let&apos;s start with a conversation.
              </p>

              <m.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="mt-7 flex justify-center"
              >
                <ButtonLink href="/contact" className="rounded-full">
                  Contact AnantNetra
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </m.div>

              
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
