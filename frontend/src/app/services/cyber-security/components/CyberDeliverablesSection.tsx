"use client";

import { m } from "framer-motion";
import { ClipboardCheck } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { EASE_OUT_EXPO, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";
import { cyberDeliverables } from "../cyber-security.data";

export function CyberDeliverablesSection() {
  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="max-w-3xl">
        <span className="brand-eyebrow text-brand-accent">WHAT YOU RECEIVE</span>
        <h2 className="brand-text-gradient mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
          More Than a List of Security Findings.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
          A useful assessment should help you understand the situation and
          decide what to do next. The exact deliverables depend on the
          engagement and agreed scope.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cyberDeliverables.map((item, idx) => (
          <m.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_BIDIRECTIONAL}
            transition={{
              duration: 0.45,
              delay: idx * 0.07,
              ease: EASE_OUT_EXPO,
            }}
            whileHover={{ y: -3 }}
            className="rounded-2xl border border-line-dark bg-brand-surface/60 p-5 transition-colors hover:border-brand-lavender/45"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brand-lavender/35 bg-brand-lavender/15 text-brand-lavender">
              <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-brand-text">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              {item.description}
            </p>
          </m.div>
        ))}
      </div>
    </Section>
  );
}
