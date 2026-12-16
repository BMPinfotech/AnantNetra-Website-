"use client";

import { m, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { EASE_OUT_EXPO, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";
import { businessApproachSteps } from "../business-consulting.data";

export function BusinessApproachSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="max-w-3xl">
        <span className="brand-eyebrow text-brand-accent">OUR APPROACH</span>
        <h2 className="brand-text-gradient mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
          From Business Questions to Practical Next Steps.
        </h2>
        <div className="mt-3 space-y-2 text-sm leading-relaxed text-brand-muted sm:text-base">
          <p>
            We do not believe every business needs the same strategy. The right
            approach depends on the organisation, its current challenges and
            what it wants to achieve.
          </p>
          <p>
            Our process starts with understanding the situation and ends with
            recommendations that can be evaluated and acted upon.
          </p>
        </div>
      </div>

      <div className="relative mt-8">
        <div
          aria-hidden="true"
          className="absolute top-7 right-6 left-6 hidden h-px bg-line-dark lg:block"
        />
        {!prefersReducedMotion ? (
          <m.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
            className="absolute top-7 right-6 left-6 hidden h-px origin-left bg-gradient-to-r from-brand-accent via-brand-lavender to-brand-accent lg:block"
          />
        ) : null}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {businessApproachSteps.map((item, idx) => (
            <m.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_BIDIRECTIONAL}
              transition={{
                duration: 0.45,
                delay: idx * 0.1,
                ease: EASE_OUT_EXPO,
              }}
              className="relative rounded-2xl border border-line-dark bg-brand-surface/65 p-5"
            >
              <div className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-lavender/45 bg-brand-ink font-mono text-xs font-bold text-brand-lavender">
                0{idx + 1}
              </div>
              <h3 className="mt-3 font-heading text-lg font-bold text-brand-text">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-brand-muted sm:text-sm">
                {item.description}
              </p>
            </m.div>
          ))}
        </div>
      </div>

      <div className="mt-7">
        <button
          type="button"
          onClick={() =>
            navigateToServiceEnquiry(
              "Business Strategy & Planning",
              "Begin With a Structured Plan",
              "business-consulting",
            )
          }
          className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line-dark bg-brand-surface/80 px-5 py-2.5 text-sm font-semibold text-brand-text transition-colors hover:border-brand-accent/60 hover:text-brand-accent"
        >
          <span>Discuss your objectives</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </Section>
  );
}