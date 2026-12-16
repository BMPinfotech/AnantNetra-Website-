"use client";

import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Brain,
  Cloud,
  Code2,
  GitBranch,
  ShieldCheck,
} from "lucide-react";

import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { scrollToTarget } from "@/components/motion/SmoothScrollProvider";
import { trackCtaClick } from "@/lib/analytics";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";

const architectureNodes = [
  {
    id: "app",
    title: "Application Layer",
    detail: "Web interfaces, user workflows & product features",
    tag: "UI / Product",
    icon: Code2,
  },
  {
    id: "ai",
    title: "AI & Data Layer",
    detail: "Practical ML workflows, RAG pipelines & reporting",
    tag: "Intelligence",
    icon: Brain,
  },
  {
    id: "api",
    title: "API Connections",
    detail: "REST contracts, backend services & system integrations",
    tag: "Integration",
    icon: GitBranch,
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure",
    detail: "Scalable compute, deployment pipelines & CI/CD",
    tag: "Runtime",
    icon: Cloud,
  },
  {
    id: "security",
    title: "Security Checkpoints",
    detail: "Access boundaries, validation & posture built in early",
    tag: "Assurance",
    icon: ShieldCheck,
  },
] as const;

export function TechHeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedLayer, setSelectedLayer] = useState<string>("app");

  return (
    <section className="relative overflow-hidden border-b border-line-dark bg-brand-ink pt-24 pb-12 sm:pt-28 sm:pb-16">
      <div className="brand-grid-pattern pointer-events-none absolute inset-0 opacity-30" />

      <m.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.06, 1], opacity: [0.45, 0.7, 0.45] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 right-1/4 h-80 w-[34rem] translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(155,139,191,0.16)_0%,rgba(244,123,53,0.08)_48%,transparent_72%)]"
      />

      <div className="brand-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <m.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="brand-eyebrow inline-flex items-center gap-2 rounded-full border border-brand-lavender/35 bg-brand-lavender/10 px-3.5 py-1.5 text-brand-lavender"
            >
              TECHNOLOGY CONSULTING
            </m.span>

            <m.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="mt-4 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-brand-text sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem]"
            >
              Good Technology Decisions Start{" "}
              <span className="brand-text-gradient">
                With the Right Direction.
              </span>
            </m.h1>

            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="mt-5 space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base"
            >
              <p>
                Choosing the right technology is not always easy. The wrong
                architecture, unnecessary tools or an unclear development plan
                can cost a business time and money.
              </p>
              <p>
                AnantNetra helps organisations evaluate their technology needs,
                plan digital solutions and move from ideas to practical
                implementation with greater clarity.
              </p>
            </m.div>

            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() =>
                  navigateToServiceEnquiry(
                    "General Technology Consulting",
                    "Discuss Your Technology Needs",
                    "it-consulting",
                  )
                }
                className="group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-accent px-6 text-sm font-semibold text-brand-ink shadow-md shadow-brand-accent/20 transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <span>Discuss Your Technology Needs</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href="#tech-capabilities"
                onClick={(e) => {
                  e.preventDefault();
                  trackCtaClick(
                    "Explore Our Capabilities",
                    "it-consulting",
                    "#tech-capabilities",
                  );
                  scrollToTarget("tech-capabilities");
                }}
                className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-line-dark bg-brand-surface/75 px-6 text-sm font-medium text-brand-text transition-colors duration-200 hover:border-brand-lavender/60 hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <span>Explore Our Capabilities</span>
                <ArrowDown className="h-4 w-4 text-brand-lavender" aria-hidden="true" />
              </a>
            </m.div>

            <m.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-4 font-mono text-xs tracking-wide text-brand-muted"
            >
              From technology planning to product development, we help turn
              technical decisions into practical next steps.
            </m.p>
          </div>

          {/* Right Interactive Connected System Architecture Blueprint */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-line-dark bg-brand-surface/75 p-5 shadow-2xl shadow-black/40 sm:p-6">
              <div className="flex items-center justify-between border-b border-line-dark pb-3.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-lavender">
                  Coherent System Architecture
                </span>
                <span className="font-mono text-[11px] text-brand-accent">
                  5 Connected Layers
                </span>
              </div>

              <div className="relative mt-4 space-y-2.5">
                {/* Animated SVG Connecting Bus */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 bottom-4 left-[21px] w-px bg-line-dark"
                />
                {!prefersReducedMotion ? (
                  <m.div
                    aria-hidden="true"
                    animate={{ top: ["10%", "86%", "10%"] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute left-[19px] h-4 w-[5px] rounded-full bg-brand-lavender"
                  />
                ) : null}

                {architectureNodes.map((node, idx) => {
                  const Icon = node.icon;
                  const isActive = selectedLayer === node.id;

                  return (
                    <m.button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedLayer(node.id)}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.18 + idx * 0.06,
                        ease: EASE_OUT_EXPO,
                      }}
                      className={`relative flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 text-left transition-all ${
                        isActive
                          ? "border-brand-lavender/60 bg-brand-ink/95"
                          : "border-line-dark/80 bg-brand-ink/60 hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isActive
                              ? "border-brand-accent/60 bg-brand-accent/15 text-brand-accent"
                              : "border-line-dark bg-brand-surface/70 text-brand-lavender"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-brand-text">
                            {node.title}
                          </div>
                          <div className="truncate text-xs text-brand-muted">
                            {node.detail}
                          </div>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-md border border-line-dark bg-brand-surface/80 px-2 py-0.5 font-mono text-[10px] text-brand-muted">
                        {node.tag}
                      </span>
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
