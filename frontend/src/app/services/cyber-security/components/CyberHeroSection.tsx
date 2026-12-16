
"use client";

import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Globe,
  Layers,
  Network,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";

const inspectionLayers = [
  {
    id: "web",
    label: "Website & Application Layers",
    detail: "Security headers, TLS configuration & public endpoints",
    riskBefore: "Exposed headers & weak TLS",
    statusAfter: "Verified posture & clear findings",
    icon: Globe,
  },
  {
    id: "network",
    label: "Network Nodes",
    detail: "Ports, cloud exposure & access boundaries",
    riskBefore: "Unreviewed public services",
    statusAfter: "Scoped exposure visibility",
    icon: Network,
  },
  {
    id: "controls",
    label: "Security Checkpoints & Controls",
    detail: "Authentication, access control & policy alignment",
    riskBefore: "Unclear access boundaries",
    statusAfter: "Actionable remediation roadmap",
    icon: ShieldCheck,
  },
] as const;

export function CyberHeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [postureMode, setPostureMode] = useState<"assess" | "visible">("visible");

  return (
    <section className="relative overflow-hidden border-b border-line-dark bg-brand-ink pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pb-20">
      <div className="brand-grid-pattern pointer-events-none absolute inset-0 opacity-30" />

      <m.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.05, 1], opacity: [0.4, 0.65, 0.4] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[34rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,123,53,0.14)_0%,rgba(155,139,191,0.08)_48%,transparent_72%)] sm:w-[44rem]"
      />

      <div className="brand-container relative z-10 flex flex-col gap-12 sm:gap-14 lg:gap-16">

        {/* Hero Content */}
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
          <m.span
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="brand-eyebrow inline-flex items-center gap-2 rounded-full border border-brand-accent/35 bg-brand-accent/10 px-3.5 py-1.5 text-brand-accent"
          >
            CYBERSECURITY SERVICES
          </m.span>

          <m.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="mt-4 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-brand-text sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem]"
          >
            Security Starts With Knowing{" "}
            <span className="brand-text-gradient">Where You Stand.</span>
          </m.h1>

          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base"
          >
            <p>
              Your business depends on websites, applications, systems and
              digital information every day. But even a small security weakness
              can create problems if it goes unnoticed.
            </p>

            <p>
              At AnantNetra, we help organisations identify security gaps,
              understand their exposure and take practical steps to strengthen
              their digital security.
            </p>
          </m.div>

          {/* CTA Buttons */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={() =>
                navigateToServiceEnquiry(
                  "General Security Assessment",
                  "Request a Security Assessment",
                  "cyber-security",
                )
              }
              className="group inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-accent px-6 text-sm font-semibold text-brand-ink shadow-md shadow-brand-accent/20 transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent sm:w-auto"
            >
              <span>Request a Security Assessment</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() =>
                navigateToServiceEnquiry(
                  "Cybersecurity Advisory",
                  "Talk to Our Team",
                  "cyber-security",
                )
              }
              className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-line-dark bg-brand-surface/75 px-6 text-sm font-medium text-brand-text transition-colors duration-200 hover:border-brand-lavender/60 hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent sm:w-auto"
            >
              <span>Talk to Our Team</span>
            </button>
          </m.div>

          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-4 font-mono text-xs tracking-wide text-brand-muted"
          >
            Practical security assessments. Clear findings. Actionable
            recommendations.
          </m.p>
        </div>

        {/* Full-Width Security Assessment Section */}
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="w-full border-y border-line-dark"
        >
          {/* Section Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-line-dark py-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <Layers
                className="h-4 w-4 shrink-0 text-brand-accent"
                aria-hidden="true"
              />

              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-text">
                Environment Assessment View
              </span>
            </div>

            {/* State Toggle */}
            <div
              role="group"
              aria-label="Toggle assessment view"
              className="inline-flex w-full rounded-lg border border-line-dark bg-brand-surface/50 p-0.5 text-[11px] sm:w-auto"
            >
              <button
                type="button"
                onClick={() => setPostureMode("assess")}
                aria-pressed={postureMode === "assess"}
                className={`flex-1 cursor-pointer rounded-md px-3 py-2 font-medium transition-colors sm:flex-initial sm:py-1.5 ${
                  postureMode === "assess"
                    ? "bg-brand-accent/20 text-brand-accent"
                    : "text-brand-muted hover:text-brand-text"
                }`}
              >
                Identified Gaps
              </button>

              <button
                type="button"
                onClick={() => setPostureMode("visible")}
                aria-pressed={postureMode === "visible"}
                className={`flex-1 cursor-pointer rounded-md px-3 py-2 font-medium transition-colors sm:flex-initial sm:py-1.5 ${
                  postureMode === "visible"
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "text-brand-muted hover:text-brand-text"
                }`}
              >
                Security Visibility
              </button>
            </div>
          </div>

          {/* Three-Column Assessment Layout */}
          <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-3">
            {inspectionLayers.map((layer, index) => {
              const Icon = layer.icon;
              const isVisibleState = postureMode === "visible";

              return (
                <m.div
                  key={layer.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`group flex flex-col p-5 transition-colors duration-300 hover:bg-brand-surface/30 sm:p-6 ${
                    index !== 0
                      ? "border-t border-line-dark/70 sm:border-l sm:border-t-0"
                      : ""
                  } ${
                    index === 2
                      ? "sm:col-span-2 sm:border-l-0 lg:col-span-1 lg:border-l"
                      : ""
                  }`}
                >
                  {/* Icon and Accent */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-300 ${
                        isVisibleState
                          ? "border-brand-lavender/45 bg-brand-lavender/12 text-brand-lavender"
                          : "border-brand-accent/45 bg-brand-accent/12 text-brand-accent"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${
                        isVisibleState ? "bg-emerald-400" : "bg-brand-accent"
                      }`}
                    />
                  </div>

                  {/* Layer Information */}
                  <div className="mt-5">
                    <h2 className="font-heading text-base font-bold leading-snug text-brand-text sm:text-lg">
                      {layer.label}
                    </h2>

                    <p className="mt-2 min-h-10 text-xs leading-relaxed text-brand-muted sm:text-sm">
                      {layer.detail}
                    </p>
                  </div>

                  {/* Status Information */}
                  <div className="mt-5 border-t border-line-dark/70 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-brand-muted">
                      {isVisibleState ? "Assessment Outcome" : "Identified Risk"}
                    </span>

                    <div
                      className={`mt-2 flex items-start gap-2 text-xs font-medium leading-relaxed sm:text-sm ${
                        isVisibleState
                          ? "text-emerald-300"
                          : "text-brand-accent"
                      }`}
                    >
                      {isVisibleState ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <ShieldAlert
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      )}

                      <span>
                        {isVisibleState
                          ? layer.statusAfter
                          : layer.riskBefore}
                      </span>
                    </div>
                  </div>
                </m.div>
              );
            })}
          </div>

          {/* Bottom Summary */}
          <div className="flex flex-col justify-between gap-2 border-t border-line-dark/70 py-4 text-xs sm:flex-row sm:items-center">
            <span className="inline-flex items-center gap-2 text-brand-muted">
              <Activity
                className="h-3.5 w-3.5 shrink-0 text-brand-accent"
                aria-hidden="true"
              />
              <span>
                Risk indicators mapped to agreed engagement scope
              </span>
            </span>

            <span className="font-mono text-[11px] font-semibold tracking-wider text-brand-lavender">
              {postureMode === "visible"
                ? "CHECKPOINTS VERIFIED"
                : "GAP REVIEW"}
            </span>
          </div>
        </m.div>
      </div>
    </section>
  );
}
