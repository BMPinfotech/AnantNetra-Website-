"use client";

import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Eye, ShieldCheck, Sparkles } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import {
  EASE_OUT_EXPO,
  MotionReveal,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

import { founderProfile } from "../founder.data";

const principleIcons = {
  transparency: Eye,
  "security-default": ShieldCheck,
  "signal-over-noise": Sparkles,
} as const;

export function FounderPrinciples() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(founderProfile.principles[0].id);

  return (
    <Section id="principles" tone="dark" className="border-y border-line-dark">
      <MotionReveal>
        <SectionHeader
          eyebrow="Operating Standards"
          title="Engineering & Leadership Principles"
          description="The standards that shape how we build products, make decisions, and lead security-focused engineering at AnantNetra."
        />
      </MotionReveal>

      <div className="mt-12 grid divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
        {founderProfile.principles.map((principle, idx) => {
          const Icon =
            principleIcons[principle.id as keyof typeof principleIcons] ?? Sparkles;
          const isActive = activeId === principle.id;
          const isLavender = idx === 1;

          return (
            <m.div
              key={principle.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_BIDIRECTIONAL}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: EASE_OUT_EXPO,
              }}
              onMouseEnter={() => setActiveId(principle.id)}
              onFocus={() => setActiveId(principle.id)}
              tabIndex={0}
              className={cn(
                "group relative overflow-hidden py-8 px-6 first:md:pl-2 last:md:pr-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent",
                isActive ? "bg-white/[0.025]" : "hover:bg-white/[0.015]",
              )}
            >
              {isActive ? (
                <m.span
                  layoutId="founder-principle-beam"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className={cn(
                    "pointer-events-none absolute top-0 left-0 right-0 h-[2px]",
                    isLavender
                      ? "bg-gradient-to-r from-brand-lavender to-brand-accent"
                      : "bg-gradient-to-r from-brand-accent to-brand-lavender",
                  )}
                />
              ) : null}

              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute -top-12 right-0 h-36 w-36 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                  isLavender
                    ? "bg-[radial-gradient(circle,rgba(155,139,191,0.16)_0%,transparent_70%)]"
                    : "bg-[radial-gradient(circle,rgba(244,123,53,0.16)_0%,transparent_70%)]",
                  isActive && "opacity-75",
                )}
              />

              <div className="relative z-10">
                <div
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-110",
                    isActive
                      ? isLavender
                        ? "border-brand-lavender/70 bg-brand-lavender/15 text-brand-lavender shadow-[0_0_22px_-4px_rgba(155,139,191,0.55)]"
                        : "border-brand-accent/70 bg-brand-accent/15 text-brand-accent shadow-[0_0_22px_-4px_rgba(244,123,53,0.55)]"
                      : "border-white/12 bg-transparent text-brand-accent group-hover:border-brand-accent/50",
                  )}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-heading text-xl font-semibold leading-snug text-brand-text transition-colors group-hover:text-white">
                  {principle.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-brand-muted md:text-base">
                  {principle.description}
                </p>
              </div>
            </m.div>
          );
        })}
      </div>
    </Section>
  );
}
