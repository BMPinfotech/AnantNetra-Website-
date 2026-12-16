"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { trackCtaClick } from "@/lib/analytics";
import { businessWhyPoints } from "../business-consulting.data";

export function BusinessWhyAnantNetraSection() {
  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <span className="brand-eyebrow text-brand-accent">WHY ANANTNETRA</span>
          <h2 className="brand-text-gradient mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            Business Advice Should Lead Somewhere.
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base">
            <p>
              Business consultancy should not end with complicated presentations
              or recommendations that are difficult to use.
            </p>
            <p>
              We focus on understanding the actual challenge, organising the
              relevant information and presenting practical next steps that make
              sense for the business.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href="/services/it-consulting"
              onClick={() =>
                trackCtaClick(
                  "Technology Consulting Link",
                  "business-consulting",
                  "/services/it-consulting",
                )
              }
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-lavender transition-colors hover:text-brand-text"
            >
              <span>Explore Technology Consulting &amp; AI Solutions</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/services/cyber-security"
              onClick={() =>
                trackCtaClick(
                  "Cybersecurity Services Link",
                  "business-consulting",
                  "/services/cyber-security",
                )
              }
              className="group inline-flex items-center gap-2 text-sm font-medium text-brand-muted transition-colors hover:text-brand-accent"
            >
              <span>Review digital risk with Cybersecurity Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {businessWhyPoints.map((point) => (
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
