"use client";

import { ArrowRight } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";

export function BusinessFinalCtaSection() {
  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="brand-text-gradient font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
          Every Business Has Its Next Step. Let&apos;s Find Yours.
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
          Whether you are starting a new venture, exploring a market
          opportunity or improving the way your business operates, begin with a
          conversation about what you want to achieve.
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() =>
              navigateToServiceEnquiry(
                "Business Strategy & Planning",
                "Final CTA - Discuss Your Business Goals",
                "business-consulting",
              )
            }
            className="group inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-accent px-6 text-sm font-semibold text-brand-ink shadow-md shadow-brand-accent/20 transition-all hover:brightness-110 sm:w-auto"
          >
            <span>Discuss Your Business Goals</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() =>
              navigateToServiceEnquiry(
                "General Business Consultancy",
                "Final CTA - Contact AnantNetra",
                "business-consulting",
              )
            }
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-xl border border-line-dark bg-brand-surface/75 px-6 text-sm font-medium text-brand-text transition-colors hover:border-brand-lavender/60 hover:bg-brand-surface sm:w-auto"
          >
            Contact AnantNetra
          </button>
        </div>
      </div>
    </Section>
  );
}
