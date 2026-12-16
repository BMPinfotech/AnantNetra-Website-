"use client";

import {
  BookOpen,
  CheckCircle2,
  Lightbulb,
  MessageSquare,
} from "lucide-react";
import { m, useReducedMotion } from "framer-motion";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import { StatusPill } from "@/components/brand/StatusPill";
import {
  EASE_OUT_EXPO,
  MotionReveal,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";
import { workflowData } from "../netrasecure.data";

const stepIcons = [MessageSquare, Lightbulb, BookOpen, CheckCircle2] as const;

export function NetraSecureWorkflowSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="how-it-works" tone="transparent">
      <MotionReveal>
        <div className="flex flex-col items-center gap-3 text-center">
          <StatusPill status="coming-soon">{workflowData.badge}</StatusPill>
          <SectionHeader
            eyebrow={workflowData.eyebrow}
            title={
              <>
                From Questions to{" "}
                <span className="brand-text-gradient">
                  Better-Informed Decisions.
                </span>
              </>
            }
            description={workflowData.note}
          />
        </div>
      </MotionReveal>

      {/* Four-Step Glass Architectural Flow matching EngineeringHub / CoreLayer */}
      <MotionReveal delay={0.08} className="mt-8 sm:mt-10">
        <div className="relative overflow-hidden rounded-3xl border border-line-dark bg-gradient-to-b from-brand-surface/50 via-brand-surface/20 to-brand-ink/85 p-6 backdrop-blur-md sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-lavender/55 to-transparent"
          />

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute top-7 right-10 left-10 hidden h-px bg-line-dark lg:block"
            />
            {!prefersReducedMotion ? (
              <m.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
                className="absolute top-7 right-10 left-10 hidden h-[2px] origin-left bg-gradient-to-r from-brand-lavender via-brand-accent to-brand-lavender lg:block"
              />
            ) : null}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {workflowData.steps.map((item, idx) => {
                const Icon = stepIcons[idx] ?? CheckCircle2;

                return (
                  <m.div
                    key={item.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT_BIDIRECTIONAL}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="group relative flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full border border-brand-accent/45 bg-brand-ink text-brand-accent transition-transform duration-300 group-hover:scale-105 group-hover:border-brand-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-lavender lg:hidden">
                        {item.step}
                      </span>
                    </div>

                    <div className="mt-5 lg:border-l lg:border-line-dark/70 lg:pl-4 lg:transition-colors lg:group-hover:border-brand-accent/60">
                      <span className="hidden font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-lavender lg:block">
                        {item.step}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-brand-text">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                        {item.description}
                      </p>
                    </div>
                  </m.div>
                );
              })}
            </div>
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}
