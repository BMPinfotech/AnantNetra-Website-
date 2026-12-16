
"use client";

import { m } from "framer-motion";

import { Section } from "@/components/brand/Section";
import {
  EASE_OUT_EXPO,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";
import { cyberAudiences } from "../cyber-security.data";

export function CyberAudienceSection() {
  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="max-w-3xl lg:max-w-5xl">
        <span className="brand-eyebrow text-brand-accent">
          WHO WE WORK WITH
        </span>

        <h2 className="brand-text-gradient mt-3 whitespace-normal font-heading text-2xl font-bold leading-tight sm:text-3xl lg:whitespace-nowrap lg:text-4xl">
          Security Support for Businesses at Different Stages.
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cyberAudiences.map((audience, idx) => (
          <m.div
            key={audience.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_BIDIRECTIONAL}
            transition={{
              duration: 0.45,
              delay: idx * 0.07,
              ease: EASE_OUT_EXPO,
            }}
            className="rounded-2xl border border-line-dark bg-brand-surface/55 p-6 transition-colors hover:border-brand-accent/40"
          >
            {/* Decorative Accent Dot */}
            <div
              aria-hidden="true"
              className="mb-3 h-2.5 w-2.5 rounded-full bg-brand-accent"
            />

            <h3 className="mt-2 font-heading text-lg font-bold text-brand-text">
              {audience.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              {audience.description}
            </p>
          </m.div>
        ))}
      </div>
    </Section>
  );
}
