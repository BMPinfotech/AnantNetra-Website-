"use client";

import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { EASE_OUT_EXPO, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";
import { businessProblems } from "../business-consulting.data";

export function BusinessChallengeSection() {
  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <span className="brand-eyebrow text-brand-accent">
            THE BUSINESS CHALLENGE
          </span>
          <h2 className="brand-text-gradient mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            Having a Business Idea Is One Thing. Knowing What to Do Next Is
            Another.
          </h2>
        </div>

        <div className="space-y-3 text-sm leading-relaxed text-brand-muted lg:col-span-6 sm:text-base">
          <p>
            A business can have a promising product, a capable team and a clear
            ambition — yet still struggle with direction.
          </p>
          <p>
            Sometimes the market needs to be understood better. Sometimes the
            business model needs another look. Sometimes internal processes make
            growth harder than it should be.
          </p>
          <p className="font-medium text-brand-text">
            We help bring structure to these challenges so that the next steps
            become easier to evaluate.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {businessProblems.map((card, idx) => (
          <m.div
            key={card.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_BIDIRECTIONAL}
            transition={{
              duration: 0.45,
              delay: idx * 0.08,
              ease: EASE_OUT_EXPO,
            }}
            whileHover={{ y: -3 }}
            className="rounded-2xl border border-line-dark bg-brand-surface/65 p-6 transition-colors hover:border-brand-accent/40"
          >
            <div className="font-mono text-xs font-semibold text-brand-lavender">
              0{idx + 1}
            </div>
            <h3 className="mt-3 font-heading text-lg font-bold text-brand-text">
              {card.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              {card.description}
            </p>
          </m.div>
        ))}
      </div>

      <div className="mt-7">
        <button
          type="button"
          onClick={() =>
            navigateToServiceEnquiry(
              "Business Strategy & Planning",
              "Bring Structure to Your Next Steps",
              "business-consulting",
            )
          }
          className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-brand-accent transition-colors hover:text-brand-text"
        >
          <span>Discuss how to structure your priorities</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </Section>
  );
}
