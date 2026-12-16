"use client";

import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/brand/ButtonLink";
import { Section } from "@/components/brand/Section";
import { MotionReveal } from "@/components/motion/MotionPrimitives";
import { finalCtaData } from "../netrasecure.data";

export function NetraSecureFinalCtaSection() {
  return (
    <Section id="contact-anantnetra" tone="dark" className="py-10 sm:py-12">
      <MotionReveal>
        <div className="relative border-y border-line-dark py-7 sm:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 h-28 w-72 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,123,53,0.12)_0%,rgba(155,139,191,0.06)_48%,transparent_72%)]"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl text-center lg:text-left">
              <span className="brand-eyebrow text-brand-lavender">
                AnantNetra Technologies
              </span>
              <h2 className="mt-2 font-heading text-xl font-bold leading-tight text-brand-text sm:text-2xl lg:text-[1.75rem]">
                {finalCtaData.heading}
              </h2>
              <p className="brand-prose mt-2 text-sm leading-relaxed">
                {finalCtaData.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-center justify-center gap-3 sm:flex-row lg:justify-end">
              <ButtonLink
                href={finalCtaData.primaryCta.href}
                variant="primary"
                size="lg"
                className="w-full rounded-full sm:w-auto"
              >
                <span>{finalCtaData.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                href={finalCtaData.secondaryCta.href}
                variant="secondary"
                size="lg"
                className="w-full rounded-full sm:w-auto"
              >
                <span>{finalCtaData.secondaryCta.label}</span>
              </ButtonLink>
            </div>
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}