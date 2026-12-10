"use client";

import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { BrainCircuit, Building2, ShieldCheck, Workflow } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import {
  EASE_OUT_EXPO,
  MotionReveal,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

import { founderProfile } from "../founder.data";

const focusIcons = {
  "ai-ml": BrainCircuit,
  "cybersecurity-sdi": ShieldCheck,
  "product-architecture": Workflow,
  "enterprise-innovation": Building2,
} as const;

export function FounderCoreFocus() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(founderProfile.focusAreas[0].id);

  return (
    <Section id="focus">
      <MotionReveal>
        <SectionHeader
          eyebrow="Domain Leadership"
          title="Core Focus & Capabilities"
          description="The strategic areas where AnantNetra builds, advises, and leads — from decision intelligence to resilient security operations."
        />
      </MotionReveal>

      <div className="mt-12 grid border-t border-white/10 md:grid-cols-2">
        {founderProfile.focusAreas.map((area, idx) => {
          const Icon = focusIcons[area.id as keyof typeof focusIcons] ?? ShieldCheck;
          const isActive = activeId === area.id;
          const isLavender = idx % 2 === 1;

          return (
            <m.div
              key={area.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_BIDIRECTIONAL}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: EASE_OUT_EXPO,
              }}
              onMouseEnter={() => setActiveId(area.id)}
              onFocus={() => setActiveId(area.id)}
              tabIndex={0}
              className={cn(
                "group relative border-b border-white/10 p-6 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent md:p-8",
                idx % 2 === 0 && "md:border-r md:border-white/10",
                isActive ? "bg-white/[0.025]" : "hover:bg-white/[0.015]",
              )}
            >
              {isActive ? (
                <m.span
                  layoutId="founder-focus-glow"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className={cn(
                    "pointer-events-none absolute left-0 top-0 bottom-0 w-[2px]",
                    isLavender
                      ? "bg-gradient-to-b from-brand-lavender to-brand-accent"
                      : "bg-gradient-to-b from-brand-accent to-brand-lavender",
                  )}
                />
              ) : null}

              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                  isLavender
                    ? "bg-[radial-gradient(circle,rgba(155,139,191,0.16)_0%,transparent_70%)]"
                    : "bg-[radial-gradient(circle,rgba(244,123,53,0.16)_0%,transparent_70%)]",
                  isActive && "opacity-75",
                )}
              />

              <div className="relative z-10">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-110",
                    isActive
                      ? isLavender
                        ? "border-brand-lavender/70 bg-brand-lavender/15 text-brand-lavender shadow-[0_0_24px_-4px_rgba(155,139,191,0.55)]"
                        : "border-brand-accent/70 bg-brand-accent/15 text-brand-accent shadow-[0_0_24px_-4px_rgba(244,123,53,0.55)]"
                      : "border-white/12 bg-transparent text-brand-accent group-hover:border-brand-accent/50",
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold leading-snug text-brand-text transition-transform duration-200 group-hover:translate-x-0.5">
                  {area.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-brand-muted md:text-base">
                  {area.description}
                </p>
              </div>
            </m.div>
          );
        })}
      </div>
    </Section>
  );
}
