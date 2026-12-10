"use client";

import { useState } from "react";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Clock3,
  Link2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { m, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/brand/ButtonLink";
import { StatusPill } from "@/components/brand/StatusPill";
import {
  EASE_OUT_EXPO,
  MotionPulseDot,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const heroSnapshots = [
  {
    id: "assistant",
    label: "AI Guide",
    icon: Bot,
    accent: "#f47b35",
    badge: "Plain-language help",
    prompt: "Is this urgent KYC update link safe to open?",
    response:
      "Treat unsolicited urgency links with caution. Verify directly in your bank's official app rather than tapping SMS links.",
  },
  {
    id: "scanner",
    label: "URL Check",
    icon: Link2,
    accent: "#9b8bbf",
    badge: "Pre-click review",
    prompt: "https://verify-kyc-update.example/login",
    response:
      "Lookalike pattern and unverified domain indicators detected. Do not enter credentials or OTPs.",
  },
  {
    id: "posture",
    label: "Safety Habits",
    icon: ShieldCheck,
    accent: "#f47b35",
    badge: "Awareness habits",
    prompt: "Everyday Security Checkup · 3 of 4 habits active",
    response:
      "Enable app-based 2FA on primary email and payment accounts to reduce account-takeover risk.",
  },
] as const;

const heroFacts = [
  { label: "Stage", value: "In Active Development" },
  { label: "Public Download", value: "Not Yet Available" },
  { label: "Focus", value: "Everyday Digital Safety" },
] as const;

export function NetraSecureHero() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
  });

  const current = heroSnapshots[activeSlide];
  const CurrentIcon = current.icon;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 6,
      rotateY: (px - 0.5) * 7,
      glowX: px * 100,
      glowY: py * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  return (
    <section
      id="netrasecure-hero"
      className="relative overflow-hidden border-b border-line-dark bg-brand-ink pt-28 pb-14 sm:pt-36 sm:pb-20"
    >
      {/* Subtle Ambient Glows */}
      <m.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.07, 1], opacity: [0.45, 0.75, 0.45] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-[18%] h-[26rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(155,139,191,0.18)_0%,rgba(39,34,56,0.35)_45%,transparent_72%)] blur-2xl"
      />
      <m.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1.04, 0.96, 1.04], opacity: [0.35, 0.65, 0.35] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 right-[8%] h-80 w-96 rounded-full bg-[radial-gradient(circle,rgba(244,123,53,0.16)_0%,rgba(155,139,191,0.08)_50%,transparent_75%)] blur-2xl"
      />

      {/* Decorative Corner Brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-24 hidden h-12 w-12 rounded-tl-xl border-l border-t border-brand-lavender/25 sm:block lg:left-14"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-24 hidden h-12 w-12 rounded-tr-xl border-r border-t border-brand-accent/25 sm:block lg:right-14"
      />

      <div className="brand-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative + CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-3"
            >
              <StatusPill status="coming-soon">
                <span className="relative mr-1 inline-flex h-1.5 w-1.5 items-center justify-center">
                  <MotionPulseDot className="absolute inline-flex h-full w-full rounded-full bg-brand-lavender" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-lavender" />
                </span>
                NetraSecure AI · Coming Soon
              </StatusPill>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand-muted">
                By AnantNetra Technologies
              </span>
            </m.div>

            <m.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="mt-5 font-heading text-3xl font-bold leading-[1.1] tracking-tight text-brand-text sm:text-5xl lg:text-[3.4rem]"
            >
              Making Cybersecurity{" "}
              <span className="brand-text-gradient inline-block pb-1">
                More Accessible.
              </span>
            </m.h1>

            <m.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="brand-prose mt-5 max-w-2xl text-base md:text-lg"
            >
              NetraSecure AI is an upcoming AI-powered cybersecurity assistant
              designed to help everyday users understand digital risks, review
              suspicious links, and access practical, plain-language security
              guidance—without technical jargon.
            </m.p>

            {/* Primary & Secondary CTAs */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <ButtonLink
                href="#waitlist"
                variant="primary"
                size="lg"
                className="w-full rounded-full sm:w-auto"
              >
                Join Early Access Waitlist
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                href="#interactive-preview"
                variant="secondary"
                size="lg"
                className="w-full rounded-full sm:w-auto"
              >
                Preview Planned Concept
              </ButtonLink>
            </m.div>

            {/* Hairline Status Strip */}
            <m.dl
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT_EXPO }}
              className="mt-10 grid grid-cols-1 divide-y divide-line-dark border-y border-line-dark sm:grid-cols-3 sm:divide-x sm:divide-y-0"
            >
              {heroFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="py-3.5 sm:px-5 first:sm:pl-0 last:sm:pr-0"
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

          {/* Right Column: Interactive Concept Device Stage */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            style={{ perspective: "1200px" }}
            className="min-w-0 lg:col-span-5"
          >
            <div
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                      transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }
              }
              className="relative overflow-hidden rounded-3xl border border-brand-lavender/30 bg-gradient-to-b from-brand-surface/75 via-brand-surface/40 to-brand-ink/95 p-5 shadow-[0_28px_70px_-22px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-6"
            >
              {/* Pointer Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(300px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(244, 123, 53, 0.14), rgba(155, 139, 191, 0.08) 45%, transparent 74%)`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/60 to-transparent"
              />

              {/* Top Concept Frame Chrome */}
              <div className="relative z-10 flex items-center justify-between gap-2 border-b border-line-dark/80 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-brand-accent/40 bg-brand-accent/15 text-brand-accent">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-xs font-semibold text-brand-text">
                      NetraSecure AI
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                      Concept Preview
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-lavender/35 bg-brand-lavender/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-lavender">
                  <Clock3 className="h-3 w-3" aria-hidden="true" />
                  In Development
                </span>
              </div>

              {/* Quick Interactive Switcher */}
              <div
                role="tablist"
                aria-label="NetraSecure AI concept snapshots"
                className="relative z-10 mt-4 grid grid-cols-3 gap-1.5 rounded-xl border border-line-dark bg-brand-ink/70 p-1"
              >
                {heroSnapshots.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeSlide;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveSlide(idx)}
                      className={cn(
                        "flex cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[11px] font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                        active
                          ? "bg-brand-surface text-brand-text shadow-sm"
                          : "text-brand-muted hover:text-brand-text",
                      )}
                    >
                      <Icon
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: active ? item.accent : undefined }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Snapshot Viewport */}
              <div className="relative z-10 mt-4 space-y-3 rounded-2xl border border-line-dark/80 bg-brand-ink/80 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-lavender">
                    <CurrentIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {current.badge}
                  </span>
                  <span className="font-mono text-[10px] text-brand-muted">
                    Sample UI
                  </span>
                </div>

                {/* Simulated Input / Signal Box */}
                <div className="rounded-xl border border-white/10 bg-brand-surface/55 p-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                    User Input / Check
                  </p>
                  <p className="mt-1 break-all text-xs font-medium text-brand-text sm:text-sm">
                    {current.prompt}
                  </p>
                </div>

                {/* Simulated Guidance Card */}
                <div
                  className="rounded-xl border p-3.5"
                  style={{
                    borderColor: `${current.accent}45`,
                    backgroundColor: `${current.accent}12`,
                  }}
                >
                  <div className="flex items-center gap-2">
                    {current.id === "scanner" ? (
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
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-text">
                      Planned AI Guidance
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-text/90 sm:text-[13px]">
                    {current.response}
                  </p>
                </div>

                {/* Subtle Concept Disclaimer */}
                <p className="border-t border-line-dark/70 pt-2.5 text-[11px] leading-relaxed text-brand-muted">
                  Illustrative concept preview only. NetraSecure AI is in
                  development; features may evolve prior to release.
                </p>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
