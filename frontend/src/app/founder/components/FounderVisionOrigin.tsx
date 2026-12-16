"use client";

import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import {
  EASE_OUT_EXPO,
  MotionReveal,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";

import { founderProfile } from "../founder.data";

export function FounderVisionOrigin() {
  const { journey } = founderProfile;
  const prefersReducedMotion = useReducedMotion();
  const [quoteGlow, setQuoteGlow] = useState({ x: 30, y: 50, active: false });

  return (
    <Section id="journey" tone="dark" className="border-y border-line-dark">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <MotionReveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 space-y-6">
            <SectionHeader
              align="left"
              eyebrow={journey.eyebrow}
              title={journey.heading}
              description={journey.summary}
            />

            {/* Verified Timeline */}
            <div className="rounded-2xl border border-line-dark bg-brand-surface/55 p-5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
                Timeline
              </div>
              <ol className="mt-4 space-y-3.5 border-l border-line-dark pl-4">
                {journey.timeline.map((item) => (
                  <li key={item.period} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[21px] top-1.5 h-2 w-2 rounded-full bg-brand-accent"
                    />
                    <div className="font-mono text-xs font-semibold text-brand-text">
                      {item.period}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </MotionReveal>

        <div className="lg:col-span-8 lg:border-l lg:border-line-dark/70 lg:pl-10">
          <div className="space-y-4">
            {journey.paragraphs.map((paragraph, idx) => (
              <m.p
                key={paragraph}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_BIDIRECTIONAL}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: EASE_OUT_EXPO,
                }}
                className="text-sm leading-relaxed text-brand-muted sm:text-base"
              >
                {paragraph}
              </m.p>
            ))}
          </div>

          <m.blockquote
            initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_BIDIRECTIONAL}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT_EXPO }}
            whileHover={prefersReducedMotion ? undefined : { x: 4 }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setQuoteGlow({
                x: ((e.clientX - rect.left) / rect.width) * 100,
                y: ((e.clientY - rect.top) / rect.height) * 100,
                active: true,
              });
            }}
            onMouseLeave={() =>
              setQuoteGlow((prev) => ({ ...prev, active: false }))
            }
            className="group relative mt-8 overflow-hidden border-l-2 border-brand-accent bg-brand-accent/[0.04] px-6 py-5 transition-all duration-300 hover:bg-brand-accent/[0.08] hover:shadow-[0_0_32px_-12px_rgba(244,123,53,0.45)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: quoteGlow.active ? 1 : 0,
                background: `radial-gradient(280px circle at ${quoteGlow.x}% ${quoteGlow.y}%, rgba(244, 123, 53, 0.14), transparent 72%)`,
              }}
            />
            <div className="relative z-10 flex items-start gap-3.5">
              <Quote
                className="mt-1 h-4 w-4 shrink-0 text-brand-accent transition-transform duration-300 group-hover:scale-110"
                aria-hidden="true"
              />
              <p className="text-base font-medium leading-relaxed text-brand-text md:text-lg">
                “{journey.quote}”
              </p>
            </div>
          </m.blockquote>
        </div>
      </div>
    </Section>
  );
}
