"use client";

import Link from "next/link";
import {
  ArrowRight,
  CircleHelp,
  Layers,
  MessageSquareWarning,
  ShieldCheck,
} from "lucide-react";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import { MotionReveal } from "@/components/motion/MotionPrimitives";

const everydayChallenges = [
  {
    title: "Technical jargon blocks quick action",
    detail:
      "Most security tools speak in CVEs, headers, and protocol warnings—leaving everyday users unsure what a risk actually means.",
  },
  {
    title: "Scam and phishing links look convincing",
    detail:
      "Urgent delivery messages, fake KYC alerts, and lookalike URLs arrive on phones every day with little time to verify.",
  },
  {
    title: "No calm second opinion before clicking",
    detail:
      "When an unfamiliar link or prompt appears, individuals and small teams rarely have an approachable advisor to ask.",
  },
] as const;

const netraApproach = [
  {
    title: "Plain-language AI explanations",
    detail:
      "Ask a question in everyday words and get structured, practical guidance on what to check and what to avoid.",
  },
  {
    title: "Pre-click suspicious URL checks",
    detail:
      "Planned link review designed to surface risk indicators before you interact with an unfamiliar webpage.",
  },
  {
    title: "Safer everyday digital habits",
    detail:
      "Bite-sized awareness built to help people spot common social engineering tactics and strengthen account hygiene.",
  },
] as const;

export function WhyNetraSecureSection() {
  return (
    <Section id="overview" tone="transparent">
      <MotionReveal>
        <SectionHeader
          eyebrow="Why We Are Building It"
          title="Everyday digital safety shouldn’t require a security degree."
          description="NetraSecure AI is being developed to bridge the gap between complex cybersecurity concepts and the everyday moments where people need clear, practical guidance."
        />
      </MotionReveal>

      {/* Open Hairline Split Stage (No Heavy Nested Boxes) */}
      <MotionReveal delay={0.08} className="mt-10 sm:mt-12">
        <div className="grid grid-cols-1 divide-y divide-line-dark border-y border-line-dark lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {/* Left: The Everyday Gap */}
          <div className="py-7 lg:py-9 lg:pr-10">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-lavender/45 bg-brand-lavender/12 text-brand-lavender">
                <MessageSquareWarning className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <p className="brand-eyebrow text-brand-lavender">The Everyday Gap</p>
                <h3 className="font-heading text-xl font-bold text-brand-text sm:text-2xl">
                  Why people hesitate
                </h3>
              </div>
            </div>

            <ul className="mt-6 space-y-5">
              {everydayChallenges.map((item) => (
                <li key={item.title} className="flex gap-3.5">
                  <CircleHelp
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-lavender"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-heading text-sm font-semibold text-brand-text sm:text-base">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: The NetraSecure AI Approach */}
          <div className="py-7 lg:py-9 lg:pl-10">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-accent/45 bg-brand-accent/12 text-brand-accent">
                <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <p className="brand-eyebrow text-brand-accent">
                  The NetraSecure AI Approach
                </p>
                <h3 className="font-heading text-xl font-bold text-brand-text sm:text-2xl">
                  Clarity before action
                </h3>
              </div>
            </div>

            <ul className="mt-6 space-y-5">
              {netraApproach.map((item) => (
                <li key={item.title} className="flex gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-accent"
                  />
                  <div>
                    <h4 className="font-heading text-sm font-semibold text-brand-text sm:text-base">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-brand-muted">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </MotionReveal>

      {/* Complementary Callout: NetraSecure AI vs QUANTIQEN */}
      <MotionReveal delay={0.12} className="mt-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-line-dark bg-brand-surface/45 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-start gap-3 sm:items-center">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-accent/35 bg-brand-accent/10 text-brand-accent sm:mt-0">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="text-xs leading-relaxed text-brand-muted sm:text-sm">
              <strong className="font-semibold text-brand-text">
                Looking for enterprise Security Decision Infrastructure today?
              </strong>{" "}
              NetraSecure AI focuses on everyday digital safety and awareness,
              while{" "}
              <span className="font-medium text-brand-text">QUANTIQEN</span> is
              available now for organizations prioritizing infrastructure and
              business risk signals.
            </p>
          </div>
          <Link
            href="/quantiqen"
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent transition-colors hover:text-brand-text"
          >
            Explore QUANTIQEN
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </MotionReveal>
    </Section>
  );
}
