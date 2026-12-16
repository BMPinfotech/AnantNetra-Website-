"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { trackCtaClick } from "@/lib/analytics";

export function CyberQuantiqenSection() {
  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="relative overflow-hidden rounded-3xl border border-brand-accent/35 bg-gradient-to-br from-brand-surface/85 via-brand-surface/60 to-brand-ink p-7 sm:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="brand-eyebrow inline-flex items-center gap-2 text-brand-accent">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              MEET OUR SECURITY PRODUCT
            </span>
            <h2 className="brand-text-gradient mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl">
              Security Findings Need Better Decisions.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
              QUANTIQEN is AnantNetra&apos;s Security Decision Infrastructure
              initiative. It is being developed to transform security findings
              into prioritised risk insights and actionable recommendations.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted sm:text-base">
              Explore how a decision-focused approach can help teams understand
              what matters and what to address next.
            </p>
          </div>

          <div className="flex lg:col-span-4 lg:justify-end">
            <Link
              href="/quantiqen"
              onClick={() =>
                trackCtaClick("Explore QUANTIQEN", "cyber-security", "/quantiqen")
              }
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-brand-accent px-6 text-sm font-semibold text-brand-ink shadow-md shadow-brand-accent/20 transition-all hover:brightness-110"
            >
              <span>Explore QUANTIQEN</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
