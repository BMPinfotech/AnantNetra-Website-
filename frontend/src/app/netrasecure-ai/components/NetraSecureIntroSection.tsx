"use client";

import Link from "next/link";
import { ArrowRight, Compass, Lock, MessageSquareText, Shield } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { MotionReveal } from "@/components/motion/MotionPrimitives";
import { introData } from "../netrasecure.data";

const visualPillars = [
  {
    icon: MessageSquareText,
    label: "Everyday Questions",
    detail: "Plain-language explanations instead of technical jargon",
  },
  {
    icon: Lock,
    label: "Link Awareness",
    detail: "Examine warning signs before interacting with unfamiliar URLs",
  },
  {
    icon: Compass,
    label: "Safer Digital Habits",
    detail: "Practical guidance built for day-to-day online decisions",
  },
] as const;

export function NetraSecureIntroSection() {
  return (
    <Section id="introduction" tone="transparent">
      <MotionReveal>
        <div className="relative overflow-hidden rounded-3xl border border-line-dark bg-gradient-to-br from-brand-surface/50 via-brand-surface/20 to-brand-ink/90 p-6 backdrop-blur-md sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-lavender/50 to-transparent"
          />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Narrative */}
            <div className="lg:col-span-7">
              <span className="brand-eyebrow text-brand-accent">
                {introData.eyebrow}
              </span>
              <h2 className="brand-heading mt-3 text-2xl leading-tight text-brand-text sm:text-3xl md:text-4xl">
                A Simpler Way to{" "}
                <span className="brand-text-gradient">
                  Understand Digital Safety.
                </span>
              </h2>

              <div className="brand-prose mt-5 space-y-4 text-sm sm:text-base">
                {introData.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line-dark/70 pt-5 text-xs sm:text-sm">
                <Link
                  href="/about-us"
                  className="group inline-flex items-center gap-1.5 font-semibold text-brand-lavender transition-colors hover:text-brand-text"
                >
                  <span>About AnantNetra</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/services/cyber-security"
                  className="group inline-flex items-center gap-1.5 font-semibold text-brand-accent transition-colors hover:text-brand-text"
                >
                  <span>Explore Cybersecurity Services</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right Custom Illustrative Product Concept Visual */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-line-dark bg-brand-ink/80 p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-line-dark pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-brand-lavender/35 bg-brand-lavender/12 text-brand-lavender">
                      <Shield className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-heading text-sm font-semibold text-brand-text">
                        Digital Safety Bridge
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted">
                        Product Vision Diagram
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-accent">
                    Concept
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {visualPillars.map((pillar, idx) => {
                    const Icon = pillar.icon;
                    return (
                      <div
                        key={pillar.label}
                        className="flex items-start gap-3.5 rounded-xl border border-line-dark bg-brand-surface/40 p-3.5 transition-colors hover:border-brand-lavender/40"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-accent/30 bg-brand-accent/10 text-brand-accent">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] font-semibold text-brand-lavender">
                              0{idx + 1}
                            </span>
                            <h3 className="font-heading text-sm font-semibold text-brand-text">
                              {pillar.label}
                            </h3>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-brand-muted">
                            {pillar.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}
