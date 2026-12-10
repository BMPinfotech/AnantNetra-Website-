"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, ShieldAlert } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { MotionReveal } from "@/components/motion/MotionPrimitives";

export function LimitationsBanner() {
  return (
    <Section id="limitations" tone="transparent" className="!py-8 sm:!py-12">
      <MotionReveal>
        <div className="relative overflow-hidden rounded-3xl border border-brand-accent/35 bg-gradient-to-r from-brand-accent/12 via-brand-surface/70 to-brand-ink/90 p-6 sm:p-8 md:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/70 to-transparent"
          />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-accent/35 bg-brand-accent/15">
                <AlertTriangle
                  className="h-5 w-5 text-brand-accent"
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0 max-w-2xl">
                <p className="brand-eyebrow text-brand-accent">
                  Important Limitations
                </p>
                <h2 className="mt-2 font-heading text-xl font-bold text-brand-text sm:text-2xl">
                  Informational guidance, not a guarantee
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Scans and AI guidance are informational only and do not
                  guarantee that a link, device, or transaction is completely
                  safe. Always verify important information through official
                  channels and use your own judgment before sharing sensitive
                  data or making a transaction.
                </p>
              </div>
            </div>

            <div className="shrink-0 border-t border-line-dark pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-lavender">
                Active Security Concern?
              </p>
              <p className="mt-1 text-xs text-brand-muted">
                Need immediate incident support today?
              </p>
              <Link
                href="/incident-response"
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-brand-accent/45 bg-brand-ink/80 px-4 py-2 text-xs font-semibold text-brand-accent transition-colors hover:border-brand-accent hover:bg-brand-accent hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Report an Incident</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}
