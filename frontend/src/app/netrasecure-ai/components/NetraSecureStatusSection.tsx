"use client";

import { Clock3, Info, ShieldCheck } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { StatusPill } from "@/components/brand/StatusPill";
import { MotionReveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";
import { developmentStatusData } from "../netrasecure.data";

export function NetraSecureStatusSection() {
  return (
    <Section id="development-status" tone="transparent">
      <MotionReveal>
        <div className="relative overflow-hidden rounded-3xl border border-line-dark bg-gradient-to-b from-brand-surface/55 via-brand-surface/20 to-brand-ink/85 backdrop-blur-md">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/55 to-transparent"
          />

          <div className="grid grid-cols-1 divide-y divide-line-dark/70 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Narrative */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <span className="brand-eyebrow text-brand-accent">
                  {developmentStatusData.eyebrow}
                </span>
                <h2 className="brand-heading mt-3 text-2xl leading-tight text-brand-text sm:text-3xl">
                  We&apos;re Building It{" "}
                  <span className="brand-text-gradient">With Purpose.</span>
                </h2>

                <div className="brand-prose mt-5 space-y-4 text-sm sm:text-base">
                  {developmentStatusData.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-line-dark bg-brand-ink/65 p-4 text-xs leading-relaxed text-brand-muted">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-lavender"
                  aria-hidden="true"
                />
                <p>
                  Official release announcements and verified availability
                  details will be published directly by AnantNetra once ready.
                </p>
              </div>
            </div>

            {/* Right Structured Status Table */}
            <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line-dark pb-5">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-lavender/35 bg-brand-lavender/12 text-brand-lavender">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-lavender">
                      Release Transparency
                    </p>
                    <h3 className="mt-0.5 font-heading text-lg font-bold text-brand-text sm:text-xl">
                      Current Product Status
                    </h3>
                  </div>
                </div>

                <StatusPill status="coming-soon">
                  <Clock3 className="h-3 w-3" aria-hidden="true" />
                  In Development
                </StatusPill>
              </div>

              <dl className="mt-5 divide-y divide-line-dark/70">
                {developmentStatusData.details.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <dt className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-brand-muted">
                      {row.label}
                    </dt>
                    <dd
                      className={cn(
                        "text-sm font-semibold sm:text-right",
                        row.highlight ? "text-brand-accent" : "text-brand-text",
                      )}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}
