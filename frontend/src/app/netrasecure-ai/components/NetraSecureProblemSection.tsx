"use client";

import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { CircleHelp, Link2, ShieldAlert } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import {
  EASE_OUT_EXPO,
  MotionReveal,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";
import { problemData } from "../netrasecure.data";

const cardIcons = [Link2, ShieldAlert, CircleHelp] as const;

export function NetraSecureProblemSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selected, setSelected] = useState(0);

  return (
    <Section id="problem" tone="transparent">
      <MotionReveal>
        <SectionHeader
          eyebrow={problemData.eyebrow}
          title={
            <>
              Cybersecurity Shouldn&apos;t Be{" "}
              <span className="brand-text-gradient">
                Difficult to Understand.
              </span>
            </>
          }
        />
      </MotionReveal>

      {/* Open Hairline-Divided Matrix matching FounderPrinciples / BuiltDifferent */}
      <MotionReveal delay={0.08} className="mt-8 sm:mt-10">
        <div className="grid grid-cols-1 divide-y divide-line-dark border-y border-line-dark md:grid-cols-3 md:divide-x md:divide-y-0">
          {problemData.cards.map((card, index) => {
            const Icon = cardIcons[index] ?? ShieldAlert;
            const isActive = selected === index;
            const isLavender = index === 1;

            return (
              <m.div
                key={card.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_BIDIRECTIONAL}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: EASE_OUT_EXPO,
                }}
                onMouseEnter={() => setSelected(index)}
                onClick={() => setSelected(index)}
                className={cn(
                  "group relative flex cursor-pointer flex-col justify-between px-6 py-8 transition-colors duration-300 md:first:pl-2 md:last:pr-2",
                  isActive ? "bg-white/[0.025]" : "hover:bg-white/[0.015]",
                )}
              >
                {isActive ? (
                  <m.div
                    layoutId="netrasecure-problem-beam"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className={cn(
                      "pointer-events-none absolute top-0 left-0 right-0 h-[2px]",
                      isLavender
                        ? "bg-gradient-to-r from-brand-lavender to-brand-accent"
                        : "bg-gradient-to-r from-brand-accent to-brand-lavender",
                    )}
                  />
                ) : null}

                <div>
                  <span
                    className={cn(
                      "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-105",
                      isLavender
                        ? "border-brand-lavender/45 bg-brand-lavender/12 text-brand-lavender"
                        : "border-brand-accent/45 bg-brand-accent/12 text-brand-accent",
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <h3 className="mt-5 font-heading text-lg font-bold text-brand-text sm:text-xl">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-line-dark/70 pt-3.5">
                  <span
                    className={cn(
                      "font-mono text-[10px] font-semibold uppercase tracking-[0.14em]",
                      isLavender ? "text-brand-lavender" : "text-brand-accent",
                    )}
                  >
                    {card.signalLabel}
                  </span>
                </div>
              </m.div>
            );
          })}
        </div>
      </MotionReveal>
    </Section>
  );
}