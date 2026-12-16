"use client";

import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Compass, Layers, RefreshCw, ShieldCheck } from "lucide-react";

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
  "start-with-problem": Compass,
  "keep-learning": RefreshCw,
  "security-part-of-process": ShieldCheck,
  "focus-on-what-matters": Layers,
} as const;

export function FounderPrinciples() {
  const prefersReducedMotion = useReducedMotion();
  const { principlesSection } = founderProfile;
  const [activeId, setActiveId] = useState<string>(
    principlesSection.items[0].id,
  );

  return (
    <Section id="principles" tone="dark" className="border-y border-line-dark">
      <MotionReveal>
        <SectionHeader
          eyebrow={principlesSection.eyebrow}
          title={principlesSection.heading}
        />
      </MotionReveal>

      <div className="mt-10 grid divide-y divide-white/10 border-y border-white/10 md:grid-cols-2 md:divide-x md:divide-y-0">
        {principlesSection.items.map((principle, idx) => {
          const Icon =
            principleIcons[principle.id as keyof typeof principleIcons] ??
            Compass;
          const isActive = activeId === principle.id;
          const isLavender = idx % 2 === 1;

          return (
            <m.div
              key={principle.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_BIDIRECTIONAL}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: EASE_OUT_EXPO,
              }}
              onMouseEnter={() => setActiveId(principle.id)}
              onFocus={() => setActiveId(principle.id)}
              tabIndex={0}
              className={cn(
                "group relative overflow-hidden border-b border-white/10 p-6 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent md:p-7",
                idx >= 2 && "md:border-b-0",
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

              <div className="relative z-10">
                <div
                  className={cn(
                    "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-105",
                    isActive
                      ? isLavender
                        ? "border-brand-lavender/70 bg-brand-lavender/15 text-brand-lavender"
                        : "border-brand-accent/70 bg-brand-accent/15 text-brand-accent"
                      : "border-white/12 bg-transparent text-brand-accent group-hover:border-brand-accent/50",
                  )}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </div>

                <h3 className="mt-4 font-heading text-xl font-semibold leading-snug text-brand-text">
                  {principle.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-brand-muted md:text-base">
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
