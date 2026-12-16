"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { trackCtaClick } from "@/lib/analytics";
import { techWhyPoints } from "../it-consulting.data";

export function TechWhyAnantNetraSection() {
  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <span className="brand-eyebrow text-brand-lavender">
            WHY ANANTNETRA
          </span>
          <h2 className="brand-text-gradient mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            Technology Advice That Connects With Real Work.
          </h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base">
            <p>
              We believe technology consulting should result in more than
              presentations and technical terminology.
            </p>
            <p>
              The objective is to help businesses understand their options, make
              informed decisions and move towards implementation with a clearer
              plan.
            </p>
          </div>

          <div className="mt-6">
            <Link
              href="/services/cyber-security"
              onClick={() =>
                trackCtaClick(
                  "Cybersecurity Services Link",
                  "it-consulting",
                  "/services/cyber-security",
                )
              }
              className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-accent transition-colors hover:text-brand-text"
            >
              <span>Explore Cybersecurity Services for security reviews</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {techWhyPoints.map((point) => (
            <div
              key={point.title}
              className="rounded-2xl border border-line-dark bg-brand-surface/65 p-5"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-brand-lavender"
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
