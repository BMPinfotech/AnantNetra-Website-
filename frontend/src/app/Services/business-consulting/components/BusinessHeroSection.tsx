
"use client";

import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Compass,
  GitFork,
  LineChart,
  Route,
  Workflow,
} from "lucide-react";

import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { scrollToTarget } from "@/components/motion/SmoothScrollProvider";
import { trackCtaClick } from "@/lib/analytics";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";

const strategyPathway = [
  {
    id: "insights",
    label: "Market & Customer Insights",
    detail: "Customer needs, competitor activity & market position",
    icon: LineChart,
  },
  {
    id: "planning",
    label: "Business Planning Elements",
    detail: "Goals, business model & resource priorities",
    icon: Compass,
  },
  {
    id: "workflows",
    label: "Connected Workflow Nodes",
    detail: "Operations, responsibilities & execution processes",
    icon: Workflow,
  },
  {
    id: "roadmap",
    label: "Growth Roadmap",
    detail: "Go-to-market sequence & market-entry structure",
    icon: Route,
  },
  {
    id: "decisions",
    label: "Decision Pathways",
    detail: "Evaluated options leading to measurable next steps",
    icon: GitFork,
  },
] as const;

export function BusinessHeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeNode, setActiveNode] = useState(0);

  return (
    <section className="relative overflow-hidden border-b border-line-dark bg-brand-ink pt-24 pb-14 sm:pt-28 sm:pb-20">
      <div className="brand-grid-pattern pointer-events-none absolute inset-0 opacity-25" />

      <m.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.06, 1], opacity: [0.35, 0.6, 0.35] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,123,53,0.14)_0%,rgba(155,139,191,0.09)_50%,transparent_75%)] blur-2xl"
      />

      <div className="brand-container relative z-10">
        <div className="mx-auto max-w-5xl">

          {/* Centered Hero Content */}
          <div className="mx-auto max-w-3xl text-center">
            <m.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="brand-eyebrow inline-flex items-center gap-2 rounded-full border border-brand-accent/35 bg-brand-accent/10 px-3.5 py-1.5 text-brand-accent"
            >
              BUSINESS CONSULTANCY
            </m.span>

            <m.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-brand-text sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Better Business Decisions Begin{" "}
              <span className="brand-text-gradient">With a Clearer Plan.</span>
            </m.h1>

            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="mx-auto mt-6 max-w-3xl space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base"
            >
              <p>
                Running a business means making decisions every day — about
                customers, markets, operations, growth and the next opportunity.
              </p>

              <p>
                But moving forward without a clear direction can lead to wasted
                effort and missed opportunities. AnantNetra helps businesses
                evaluate challenges, organise their thinking and develop
                practical plans that connect business goals with real action.
              </p>
            </m.div>

            {/* CTA Buttons */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"
            >
              <button
                type="button"
                onClick={() =>
                  navigateToServiceEnquiry(
                    "Business Strategy & Planning",
                    "Discuss Your Business Goals",
                    "business-consulting",
                  )
                }
                className="group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-accent px-6 text-sm font-semibold text-brand-ink shadow-md shadow-brand-accent/20 transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <span>Discuss Your Business Goals</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href="#business-services"
                onClick={(e) => {
                  e.preventDefault();
                  trackCtaClick(
                    "Explore Our Services",
                    "business-consulting",
                    "#business-services",
                  );
                  scrollToTarget("business-services");
                }}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-line-dark bg-brand-surface/75 px-6 text-sm font-medium text-brand-text transition-colors duration-200 hover:border-brand-lavender/60 hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <span>Explore Our Services</span>
                <ArrowDown
                  className="h-4 w-4 text-brand-accent"
                  aria-hidden="true"
                />
              </a>
            </m.div>

            <m.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-5 font-mono text-xs tracking-wide text-brand-muted"
            >
              Clear thinking. Practical strategy. A more structured way forward.
            </m.p>
          </div>

          {/* Full Width Strategy Pathway */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT_EXPO }}
            className="mt-14 sm:mt-16"
          >
            <div className="flex flex-col items-center justify-between gap-2 border-b border-line-dark pb-4 sm:flex-row">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-accent">
                Strategy &amp; Decision Pathway
              </span>

              <span className="font-mono text-[10px] uppercase tracking-wider text-brand-muted">
                From insight to execution
              </span>
            </div>

            <div className="relative mt-7">
              {/* Horizontal Connecting Line */}
              <div
                aria-hidden="true"
                className="absolute left-[10%] right-[10%] top-5 hidden h-px bg-line-dark lg:block"
              />

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
                {strategyPathway.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = activeNode === idx;

                  return (
                    <m.button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveNode(idx)}
                      onMouseEnter={() => setActiveNode(idx)}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.4,
                        delay: idx * 0.07,
                        ease: EASE_OUT_EXPO,
                      }}
                      className="group relative flex cursor-pointer flex-col items-center rounded-2xl border border-line-dark/70 bg-brand-surface/35 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-lavender/50 hover:bg-brand-surface/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent lg:border-transparent lg:bg-transparent lg:p-3 lg:hover:border-line-dark lg:hover:bg-brand-surface/35"
                    >
                      {/* Icon Node */}
                      <span
                        className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? "scale-110 border-brand-accent bg-brand-accent/15 text-brand-accent shadow-lg shadow-brand-accent/10"
                            : "border-line-dark bg-brand-ink text-brand-lavender group-hover:border-brand-lavender/60"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      {/* Active Accent Dot */}
                      <span
                        aria-hidden="true"
                        className={`mt-3 h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? "scale-125 bg-brand-accent"
                            : "bg-line-dark group-hover:bg-brand-lavender"
                        }`}
                      />

                      <h2
                        className={`mt-3 font-heading text-sm font-bold leading-snug transition-colors sm:text-base ${
                          isActive
                            ? "text-brand-text"
                            : "text-brand-text/75 group-hover:text-brand-text"
                        }`}
                      >
                        {item.label}
                      </h2>

                      <p
                        className={`mt-2 text-xs leading-relaxed transition-colors ${
                          isActive
                            ? "text-brand-muted"
                            : "text-brand-muted/70"
                        }`}
                      >
                        {item.detail}
                      </p>
                    </m.button>
                  );
                })}
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
