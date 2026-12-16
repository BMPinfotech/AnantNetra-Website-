"use client";

import { m, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Linkedin } from "lucide-react";

import { ButtonLink } from "@/components/brand/ButtonLink";
import { Section } from "@/components/brand/Section";
import { MotionPulseDot, MotionReveal } from "@/components/motion/MotionPrimitives";

import { founderProfile } from "../founder.data";

export function FounderCtaBanner() {
  const { bottom, linkedin } = founderProfile.ctas;
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section className="relative overflow-hidden py-8 md:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-72 w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,123,53,0.12)_0%,rgba(155,139,191,0.06)_45%,transparent_72%)]"
      />

      <MotionReveal className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-accent/35 bg-brand-accent/10 px-3.5 py-1.5 text-brand-accent">
          <MotionPulseDot className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]">
            Connect
          </span>
        </div>

        <h2 className="mt-5 font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-brand-text md:text-4xl lg:text-[2.75rem]">
          {bottom.heading}
        </h2>

        <p className="mx-auto mt-4 max-w-prose text-base leading-relaxed text-brand-muted md:text-lg">
          {bottom.description}
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row sm:flex-wrap">
          <m.div
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          >
            <ButtonLink
              href={linkedin.href}
              external
              className="w-full rounded-full sm:w-auto"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              {linkedin.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </ButtonLink>
          </m.div>

          <m.div
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          >
            <ButtonLink
              href={bottom.contactHref}
              variant="secondary"
              className="w-full rounded-full sm:w-auto"
            >
              {bottom.contactLabel}
            </ButtonLink>
          </m.div>

          <m.div
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          >
            <ButtonLink
              href={bottom.productsHref}
              variant="secondary"
              className="w-full rounded-full sm:w-auto"
            >
              {bottom.productsLabel}
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </m.div>
        </div>
      </MotionReveal>
    </Section>
  );
}
