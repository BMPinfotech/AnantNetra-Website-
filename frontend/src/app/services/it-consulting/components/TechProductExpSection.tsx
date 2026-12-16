"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { StatusPill } from "@/components/brand/StatusPill";
import { trackCtaClick } from "@/lib/analytics";

export function TechProductExpSection() {
  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="max-w-3xl lg:max-w-5xl">
        <span className="brand-eyebrow text-brand-lavender">
          BUILT BY ANANTNETRA
        </span>
        <h2 className="brand-text-gradient mt-3 whitespace-normal font-heading text-2xl font-bold leading-tight sm:text-3xl lg:whitespace-nowrap lg:text-4xl">
          We Work on Technology, Not Just Technology Presentations.
        </h2>
        <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-brand-muted sm:text-base">
          <p>
            AnantNetra is also developing its own technology initiatives across
            AI and cybersecurity.
          </p>
          <p>
            QUANTIQEN explores Security Decision Infrastructure, while
            NetraSecure AI is being developed as an accessible cybersecurity
            product initiative. Our product work helps us stay close to the
            practical challenges of designing, developing and improving
            technology.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-brand-accent/35 bg-brand-surface/70 p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-heading text-xl font-bold text-brand-text">
                QUANTIQEN
              </h3>
              <StatusPill status="available">Available</StatusPill>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted">
              Security Decision Infrastructure designed to transform security
              findings into prioritised insights and actionable recommendations.
            </p>
          </div>

          <div className="mt-6">
            <Link
              href="/quantiqen"
              onClick={() =>
                trackCtaClick("Explore QUANTIQEN", "it-consulting", "/quantiqen")
              }
              className="group inline-flex items-center gap-2 rounded-xl bg-brand-accent px-5 py-2.5 text-xs font-semibold text-brand-ink transition-all hover:brightness-110"
            >
              <span>Explore QUANTIQEN</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-brand-lavender/35 bg-brand-surface/70 p-6 sm:p-7">
          <div>
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-heading text-xl font-bold text-brand-text">
                NetraSecure AI
              </h3>
              <StatusPill status="coming-soon">Coming Soon</StatusPill>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted">
              An AI-assisted cybersecurity initiative focused on making
              cybersecurity guidance and awareness more accessible.
            </p>
          </div>

          <div className="mt-6">
            <Link
              href="/netrasecure-ai"
              onClick={() =>
                trackCtaClick(
                  "Explore NetraSecure AI",
                  "it-consulting",
                  "/netrasecure-ai",
                )
              }
              className="group inline-flex items-center gap-2 rounded-xl border border-brand-lavender/45 bg-brand-lavender/10 px-5 py-2.5 text-xs font-semibold text-brand-text transition-colors hover:bg-brand-lavender/20"
            >
              <span>Explore NetraSecure AI</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
