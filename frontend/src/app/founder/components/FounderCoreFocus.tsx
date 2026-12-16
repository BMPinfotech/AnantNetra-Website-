"use client";

import { useState } from "react";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, BrainCircuit, Compass, ShieldCheck, Workflow } from "lucide-react";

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
  cybersecurity: ShieldCheck,
  "product-engineering": Workflow,
  "strategy-architecture": Compass,
} as const;

export function FounderCoreFocus() {
  const prefersReducedMotion = useReducedMotion();
  const { workFocus } = founderProfile;
  const [activeId, setActiveId] = useState<string>(workFocus.areas[0].id);

  return (
    <Section id="focus">
      <MotionReveal>
        <SectionHeader
          eyebrow={workFocus.eyebrow}
          title={workFocus.heading}
          description={workFocus.intro}
        />
      </MotionReveal>

      <div className="mt-10 grid border-t border-white/10 md:grid-cols-2">
        {workFocus.areas.map((area, idx) => {
          const Icon =
            focusIcons[area.id as keyof typeof focusIcons] ?? ShieldCheck;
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

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-105",
                      isActive
                        ? isLavender
                          ? "border-brand-lavender/70 bg-brand-lavender/15 text-brand-lavender"
                          : "border-brand-accent/70 bg-brand-accent/15 text-brand-accent"
                        : "border-white/12 bg-transparent text-brand-accent group-hover:border-brand-accent/50",
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-semibold leading-snug text-brand-text">
                    {area.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted md:text-base">
                    {area.description}
                  </p>
                </div>

                <div className="mt-4">
                  <Link
                    href={area.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent transition-colors hover:text-brand-text"
                  >
                    <span>{area.linkLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </m.div>
          );
        })}
      </div>
    </Section>
  );
}
