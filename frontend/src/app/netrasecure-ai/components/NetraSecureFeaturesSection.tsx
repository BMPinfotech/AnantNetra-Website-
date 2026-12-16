"use client";
import { useState } from "react";
import {
  AlertTriangle,
  BookOpenCheck,
  Bot,
  CheckCircle2,
  Info,
  Link2,
  ShieldAlert,
} from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import { StatusPill } from "@/components/brand/StatusPill";
import {
  EASE_OUT_EXPO,
  MotionReveal,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";
import { plannedFeaturesData, type PlannedFeatureItem } from "../netrasecure.data";

const featureIcons: Record<PlannedFeatureItem["id"], typeof Bot> = {
  assistant: Bot,
  "url-checking": Link2,
  awareness: BookOpenCheck,
};

const conceptIllustrations: Record<
  PlannedFeatureItem["id"],
  {
    title: string;
    subtitle: string;
    sampleInputLabel: string;
    sampleInput: string;
    sampleOutputTitle: string;
    samplePoints: string[];
  }
> = {
  assistant: {
    title: "AI Cybersecurity Assistant — Concept Illustration",
    subtitle: "Plain-language explanations for everyday security questions",
    sampleInputLabel: "Illustrative Question",
    sampleInput:
      "I received an email claiming my account password expired and asking me to sign in via a button. What should I check?",
    sampleOutputTitle: "Intended Guidance Format",
    samplePoints: [
      "Check the actual sender domain rather than the display name.",
      "Do not sign in through email buttons; visit the official website directly.",
      "Verify account notifications inside your trusted app or dashboard.",
    ],
  },
  "url-checking": {
    title: "Suspicious URL Checking — Concept Illustration",
    subtitle: "Planned pre-click review to surface potential warning signs",
    sampleInputLabel: "Illustrative Sample Link",
    sampleInput: "http://account-verify-support.example/login",
    sampleOutputTitle: "Intended Warning Sign Indicators",
    samplePoints: [
      "Connection indicator: Unencrypted HTTP scheme noted.",
      "Domain pattern: Action-urgency keywords in an unfamiliar domain.",
      "Suggested caution: Verify the official domain before entering details.",
    ],
  },
  awareness: {
    title: "Cybersecurity Awareness — Concept Illustration",
    subtitle: "Practical education designed to encourage safer digital habits",
    sampleInputLabel: "Illustrative Awareness Topic",
    sampleInput: "Recognising Common Phishing & Social Engineering Tactics",
    sampleOutputTitle: "Intended Habit Takeaways",
    samplePoints: [
      "Pause before reacting to urgent payment, KYC, or delivery prompts.",
      "Use unique passwords and app-based two-factor authentication.",
      "Independently verify sensitive requests through known official channels.",
    ],
  },
};

export function NetraSecureFeaturesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedConcept, setSelectedConcept] =
    useState<PlannedFeatureItem["id"]>("assistant");
  const activeIllustration = conceptIllustrations[selectedConcept];

  return (
    <Section id="planned-features" tone="transparent">
      <MotionReveal>
        <SectionHeader
          eyebrow={plannedFeaturesData.eyebrow}
          title={
            <>
              What We&apos;re{" "}
              <span className="brand-text-gradient">Building.</span>
            </>
          }
          description={plannedFeaturesData.description}
        />
      </MotionReveal>

      {/* Open Hairline-Divided Interactive Feature Selector (No Card Boxes) */}
      <MotionReveal delay={0.08} className="mt-8 sm:mt-10">
        <div
          role="tablist"
          aria-label="Planned NetraSecure AI features"
          className="grid grid-cols-1 divide-y divide-line-dark border-y border-line-dark md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {plannedFeaturesData.features.map((feature) => {
            const Icon = featureIcons[feature.id];
            const isSelected = selectedConcept === feature.id;

            return (
              <button
                key={feature.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedConcept(feature.id)}
                className={cn(
                  "group relative flex w-full cursor-pointer flex-col justify-between px-4 py-6 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent sm:px-6 sm:py-7",
                  isSelected ? "bg-white/[0.025]" : "hover:bg-white/[0.015]",
                )}
              >
                {isSelected ? (
                  <m.div
                    layoutId="netrasecure-feature-beam"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r from-brand-accent to-brand-lavender"
                  />
                ) : null}

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors",
                        isSelected
                          ? "border-brand-accent/60 bg-brand-accent/15 text-brand-accent"
                          : "border-line-dark bg-brand-ink text-brand-lavender group-hover:border-brand-lavender/50",
                      )}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <StatusPill status="coming-soon">{feature.status}</StatusPill>
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-bold text-brand-text sm:text-xl">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-line-dark/60 pt-3">
                  <span className="text-xs text-brand-muted">
                    {feature.conceptNote}
                  </span>
                  <span
                    className={cn(
                      "shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.14em]",
                      isSelected
                        ? "text-brand-accent"
                        : "text-brand-lavender/75 group-hover:text-brand-text",
                    )}
                  >
                    {isSelected ? "Active" : "Preview"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </MotionReveal>

      {/* Open Split-Column Concept Illustration */}
      <MotionReveal delay={0.12} className="mt-8 sm:mt-10">
        <div className="border-b border-line-dark pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusPill status="neutral">Illustrative Concept</StatusPill>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted sm:text-[11px]">
              Not a Live Product Screen
            </span>
          </div>
          <h3 className="mt-3 font-heading text-lg font-semibold text-brand-text sm:text-xl">
            {activeIllustration.title}
          </h3>
          <p className="mt-1 text-xs text-brand-muted sm:text-sm">
            {activeIllustration.subtitle}
          </p>
        </div>

        <AnimatePresence mode="wait">
          <m.div
            key={selectedConcept}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-1 divide-y divide-line-dark border-b border-line-dark lg:grid-cols-12 lg:divide-x lg:divide-y-0"
          >
            {/* Left: Sample Input */}
            <div className="py-6 sm:py-7 lg:col-span-5 lg:pr-8">
              <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-lavender">
                {selectedConcept === "url-checking" ? (
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{activeIllustration.sampleInputLabel}</span>
              </div>
              <p className="mt-3 break-words font-heading text-base font-medium leading-relaxed text-brand-text sm:text-lg">
                {activeIllustration.sampleInput}
              </p>
            </div>

            {/* Right: Intended Output */}
            <div className="py-6 sm:py-7 lg:col-span-7 lg:pl-8">
              <div className="border-l-2 border-brand-accent pl-4 sm:pl-5">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
                  {activeIllustration.sampleOutputTitle}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeIllustration.samplePoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-brand-text/90 sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </m.div>
        </AnimatePresence>

        <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-brand-muted">
          <Info
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-lavender"
            aria-hidden="true"
          />
          <p>{plannedFeaturesData.statusNote}</p>
        </div>
      </MotionReveal>
    </Section>
  );
}