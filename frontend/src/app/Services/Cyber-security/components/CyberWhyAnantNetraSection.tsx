"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { trackCtaClick } from "@/lib/analytics";
import { cyberWhyPoints } from "../cyber-security.data";

export function CyberWhyAnantNetraSection() {
  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <span className="brand-eyebrow text-brand-accent">WHY ANANTNETRA</span>
          <h2 className="brand-text-gradient mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            Security Advice Should Be Clear, Practical and Relevant.
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base">
            <p>
              We believe cybersecurity should help businesses make better
              decisions, not leave them with a document full of technical terms
              they cannot act on.
            </p>
            <p>
              Our approach focuses on understanding the environment,
              communicating findings clearly and helping organisations identify
              sensible next steps.
            </p>
          </div>

          <div className="mt-6">
            <Link
              href="/services/it-consulting"
              onClick={() =>
                trackCtaClick(
                  "Technology Consulting Link",
                  "cyber-security",
                  "/services/it-consulting",
                )
              }
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-lavender transition-colors hover:text-brand-text"
            >
              <span>Explore Technology Consulting for system architecture</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {cyberWhyPoints.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl border border-line-dark bg-brand-surface/65 p-5"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-brand-accent"
                  aria-hidden="true"
                />
                <h3 className="font-heading text-base font-bold text-brand-text">
                  {point.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
