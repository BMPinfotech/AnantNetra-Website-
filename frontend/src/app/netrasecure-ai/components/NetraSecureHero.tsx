
"use client";

import { useState } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  Bot,
  CheckCircle2,
  Clock3,
  Link2,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/brand/ButtonLink";
import {
  EASE_OUT_EXPO,
  MotionPulseDot,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";
import { heroData } from "../netrasecure.data";

const conceptViews = [
  {
    id: "assistant",
    label: "AI Assistant",
    icon: Bot,
    badge: "Planned · Guided Explanation",
    accentClass: "text-brand-accent",
    borderAccent: "border-brand-accent",
    promptLabel: "Illustrative User Question",
    prompt: "Is an unexpected SMS asking for immediate KYC verification safe?",
    guidanceTitle: "Intended Guidance Output",
    guidance:
      "Urgency-based messages asking you to open unfamiliar links are a common warning sign. Verify directly inside your official bank app rather than using the link.",
  },
  {
    id: "url",
    label: "URL Check",
    icon: Link2,
    badge: "Planned · Link Awareness",
    accentClass: "text-brand-lavender",
    borderAccent: "border-brand-lavender",
    promptLabel: "Illustrative Link Review",
    prompt: "https://verify-account-alert.example/update",
    guidanceTitle: "Intended Indicator Summary",
    guidance:
      "Unfamiliar lookalike domain patterns should be treated cautiously. Avoid entering credentials or OTPs until the source is independently verified.",
  },
  {
    id: "awareness",
    label: "Awareness",
    icon: BookOpenCheck,
    badge: "Planned · Safety Habits",
    accentClass: "text-brand-accent",
    borderAccent: "border-brand-accent",
    promptLabel: "Illustrative Safety Practice",
    prompt: "Account & Link Verification Habits",
    guidanceTitle: "Intended Learning Focus",
    guidance:
      "Use app-based two-factor authentication on primary accounts and always check the exact domain before sharing personal or payment details.",
  },
] as const;

export function NetraSecureHero() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const current = conceptViews[activeIndex];
  const CurrentIcon = current.icon;

  return (
    <section
      id="netrasecure-hero"
      className="relative overflow-hidden bg-transparent pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pb-20"
    >
      {/* Subtle Animated Dark-Purple & Orange Background Glows */}
      <m.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.45, 0.75, 0.45] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/2 h-[22rem] w-[30rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(155,139,191,0.18)_0%,rgba(39,34,56,0.4)_45%,transparent_72%)] blur-2xl sm:h-[26rem] sm:w-[44rem]"
      />

      <m.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1.04, 0.96, 1.04], opacity: [0.3, 0.6, 0.3] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 right-[10%] h-60 w-72 rounded-full bg-[radial-gradient(circle,rgba(244,123,53,0.14)_0%,rgba(155,139,191,0.08)_50%,transparent_75%)] blur-2xl sm:h-72 sm:w-96"
      />

      {/* Brand Corner Brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-24 hidden h-12 w-12 rounded-tl-xl border-l border-t border-brand-lavender/25 sm:block lg:left-14"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-24 hidden h-12 w-12 rounded-tr-xl border-r border-t border-brand-accent/25 sm:block lg:right-14"
      />

      <div className="brand-container relative z-10 flex flex-col gap-12 sm:gap-14 lg:gap-16">

        {/* 1st Div: Hero Copy, CTAs & Status Strip */}
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">

          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            {/* Updated Status: In Development Only */}
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-lavender/30 bg-brand-lavender/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-lavender">
              <span className="relative inline-flex h-1.5 w-1.5 items-center justify-center">
                <MotionPulseDot className="absolute inline-flex h-full w-full rounded-full bg-brand-lavender" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-lavender" />
              </span>
              In Development
            </span>

            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand-muted sm:text-[11px]">
              {heroData.companyTag}
            </span>
          </m.div>

          <m.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="mt-5 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-brand-text sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem]"
          >
            {heroData.headingLead}{" "}
            <span className="brand-text-gradient inline-block pb-1">
              {heroData.headingAccent}
            </span>
          </m.h1>

          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="brand-prose mt-4 max-w-2xl text-sm sm:text-base md:text-lg"
          >
            {heroData.supportingParagraph}
          </m.p>

          {/* Primary & Secondary CTAs */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="mt-7 flex w-full flex-col justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center"
          >
            <ButtonLink
              href={heroData.primaryCta.href}
              variant="primary"
              size="lg"
              className="w-full rounded-full sm:w-auto"
            >
              {heroData.primaryCta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>

            <ButtonLink
              href={heroData.secondaryCta.href}
              variant="secondary"
              size="lg"
              className="w-full rounded-full sm:w-auto"
            >
              {heroData.secondaryCta.label}
            </ButtonLink>
          </m.div>

          {/* Transparent Status Strip */}
          <m.dl
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT_EXPO }}
            className="mt-9 grid w-full grid-cols-1 divide-y divide-line-dark border-y border-line-dark sm:mt-10 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
          >
            {heroData.facts.map((fact) => (
              <div
                key={fact.label}
                className="py-3 sm:px-5 sm:py-3.5 first:sm:pl-0 last:sm:pr-0"
              >
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-muted">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-brand-text">
                  {fact.value}
                </dd>
              </div>
            ))}
          </m.dl>
        </div>

        {/* 2nd Div: Concept Showcase */}
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.28, ease: EASE_OUT_EXPO }}
          className="w-full border-y border-line-dark"
        >
          {/* Top Bar: Identity + Underline Tabs */}
          <div className="flex flex-col justify-between gap-4 border-b border-line-dark py-4 md:flex-row md:items-center">

            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-accent/40 bg-brand-accent/10 text-brand-accent">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <p className="font-heading text-sm font-semibold text-brand-text sm:text-base">
                    NetraSecure AI
                  </p>

                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-lavender">
                    <Clock3 className="h-3 w-3" aria-hidden="true" />
                    In Development
                  </span>
                </div>

                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted">
                  Illustrative Concept Visual
                </p>
              </div>
            </div>

            {/* Underline Tab Switcher */}
            <div
              role="tablist"
              aria-label="Planned NetraSecure AI concept areas"
              className="grid w-full grid-cols-3 border-t border-line-dark pt-2 md:w-auto md:border-t-0 md:pt-0"
            >
              {conceptViews.map((view, idx) => {
                const Icon = view.icon;
                const active = idx === activeIndex;

                return (
                  <button
                    key={view.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "relative flex cursor-pointer items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent sm:px-5",
                      active
                        ? "text-brand-text"
                        : "text-brand-muted hover:text-brand-text",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-3.5 w-3.5 shrink-0",
                        active ? view.accentClass : "text-brand-muted",
                      )}
                      aria-hidden="true"
                    />

                    <span className="truncate">{view.label}</span>

                    {active ? (
                      <m.span
                        layoutId="netrasecure-concept-underline"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute right-2 bottom-0 left-2 h-[2px] bg-gradient-to-r from-brand-accent to-brand-lavender"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Split-Column Content */}
          <AnimatePresence mode="wait">
            <m.div
              key={current.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 divide-y divide-line-dark md:grid-cols-2 md:divide-x md:divide-y-0"
            >
              {/* Left: Input / Scenario */}
              <div className="py-6 sm:py-8 md:pr-8">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]",
                    current.accentClass,
                  )}
                >
                  <CurrentIcon
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  {current.badge}
                </span>

                <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted">
                  {current.promptLabel}
                </p>

                <p className="mt-2 break-words font-heading text-lg font-semibold leading-snug text-brand-text sm:text-xl">
                  {current.prompt}
                </p>
              </div>

              {/* Right: Output / Guidance */}
              <div className="py-6 sm:py-8 md:pl-8">
                <div
                  className={cn(
                    "border-l-2 pl-4 sm:pl-5",
                    current.borderAccent,
                  )}
                >
                  <div className="flex items-center gap-2">
                    {current.id === "url" ? (
                      <ShieldAlert
                        className="h-4 w-4 shrink-0 text-brand-lavender"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-brand-accent"
                        aria-hidden="true"
                      />
                    )}

                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-text">
                      {current.guidanceTitle}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted sm:text-base">
                    {current.guidance}
                  </p>
                </div>
              </div>
            </m.div>
          </AnimatePresence>

          {/* Bottom Disclaimer Strip */}
          <div className="border-t border-line-dark/70 py-3">
            <p className="font-mono text-[11px] leading-relaxed text-brand-muted">
              Concept preview only—not a live product screen. Features and
              interface may change during development.
            </p>
          </div>
        </m.div>
      </div>
    </section>
  );
}
