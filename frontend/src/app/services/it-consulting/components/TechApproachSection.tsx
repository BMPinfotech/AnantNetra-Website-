
"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/brand/Section";
import {
  EASE_OUT_EXPO,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";
import { techApproachSteps } from "../it-consulting.data";

export function TechApproachSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="max-w-3xl lg:max-w-5xl">
        <span className="brand-eyebrow text-brand-lavender">
          FROM IDEA TO IMPLEMENTATION
        </span>

        <h2 className="brand-text-gradient mt-3 whitespace-normal font-heading text-2xl font-bold leading-tight sm:text-3xl lg:whitespace-nowrap lg:text-4xl">
          We Start With the Problem, Not the Technology.
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
          Every project has different requirements. We first understand what
          needs to be solved, then work through the technology decisions and
          implementation path.
        </p>
      </div>

      {/* Sequential Reveal Vertical-to-Horizontal Rail */}
      <div className="mt-8 space-y-3">
        {techApproachSteps.map((item, idx) => {
          const isCurrent = activeStep === idx;

          return (
            <m.div
              key={item.step}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_BIDIRECTIONAL}
              transition={{
                duration: 0.4,
                delay: idx * 0.08,
                ease: EASE_OUT_EXPO,
              }}
              onMouseEnter={() => setActiveStep(idx)}
              onClick={() => setActiveStep(idx)}
              className={`grid cursor-pointer grid-cols-1 gap-3 rounded-2xl border p-5 transition-colors md:grid-cols-12 md:items-center ${
                isCurrent
                  ? "border-brand-lavender/50 bg-brand-surface/80"
                  : "border-line-dark bg-brand-surface/45 hover:border-white/20"
              }`}
            >
              <div className="flex items-center gap-3 md:col-span-4">
                <div
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    isCurrent
                      ? "bg-brand-accent"
                      : "bg-brand-lavender"
                  }`}
                />

                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted">
                    {item.step}
                  </div>

                  <h3 className="font-heading text-base font-bold text-brand-text sm:text-lg">
                    {item.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-brand-muted md:col-span-8">
                {item.description}
              </p>
            </m.div>
          );
        })}
      </div>

      <div className="mt-7">
        <button
          type="button"
          onClick={() =>
            navigateToServiceEnquiry(
              "Technology Strategy & Planning",
              "Plan Your Technical Roadmap",
              "it-consulting",
            )
          }
          className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-line-dark bg-brand-surface/80 px-5 py-2.5 text-sm font-semibold text-brand-text transition-colors hover:border-brand-lavender/60 hover:text-brand-lavender"
        >
          <span>Start with your requirement</span>

          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </Section>
  );
}
