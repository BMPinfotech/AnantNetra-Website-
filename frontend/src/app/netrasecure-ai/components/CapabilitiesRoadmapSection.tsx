"use client";

import {
  BookOpenCheck,
  Bot,
  CheckCircle2,
  Compass,
  Link2,
  ShieldCheck,
} from "lucide-react";

import { Card } from "@/components/brand/Card";
import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import { StatusPill } from "@/components/brand/StatusPill";
import {
  MotionReveal,
  MotionStaggerGrid,
  MotionStaggerItem,
} from "@/components/motion/MotionPrimitives";
import { site } from "@/lib/site";

const plannedCapabilities = [
  {
    icon: Bot,
    title: "AI-Powered Cybersecurity Assistance",
    description:
      "Conversational guidance designed to explain cybersecurity concepts, suspicious messages, and recommended next steps in plain language.",
  },
  {
    icon: Link2,
    title: "Suspicious URL & Link Review",
    description:
      "A planned pre-click review flow to inspect unfamiliar links and present risk-aware indicators before you interact with a page.",
  },
  {
    icon: BookOpenCheck,
    title: "Cybersecurity Awareness",
    description:
      "Practical educational resources built to help people recognize social engineering patterns and adopt safer everyday digital habits.",
  },
  {
    icon: Compass,
    title: "Guided Next-Step Checklists",
    description:
      "Structured follow-up actions so users know how to verify official channels, secure accounts, or escalate real incidents.",
  },
] as const;

const productSpecRows = [
  { label: "Product", value: "NetraSecure AI" },
  { label: "Category", value: "AI-Powered Cybersecurity Assistant" },
  { label: "Current Status", value: "In Active Development" },
  { label: "Public Download", value: "Not Yet Available" },
  { label: "Store Listings", value: "Added Only When Verified Live" },
  { label: "Questions", value: site.email },
] as const;

const releaseNotes = [
  "NetraSecure AI is not yet available for public download or purchase.",
  "Capabilities shown on this page are planned and may evolve before release.",
  "Official store links will be published here only once verified listings are live.",
] as const;

export function CapabilitiesRoadmapSection() {
  return (
    <Section id="capabilities" tone="transparent">
      <MotionReveal>
        <SectionHeader
          eyebrow="Planned Capabilities"
          title="What we are building for everyday digital safety."
          description="These capabilities are planned for NetraSecure AI. They are currently in development, and exact details may change prior to release."
        />
      </MotionReveal>

      <MotionStaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {plannedCapabilities.map((capability) => {
          const Icon = capability.icon;
          return (
            <MotionStaggerItem key={capability.title} className="h-full">
              <Card interactive className="flex h-full min-w-0 flex-col">
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <Icon
                      className="h-5 w-5 text-brand-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <StatusPill status="neutral">Planned</StatusPill>
                </div>
                <h3 className="relative z-10 mt-5 font-heading text-lg font-semibold text-brand-text sm:text-xl">
                  {capability.title}
                </h3>
                <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-brand-muted">
                  {capability.description}
                </p>
              </Card>
            </MotionStaggerItem>
          );
        })}
      </MotionStaggerGrid>

      {/* Transparent Release & Availability Panel */}
      <MotionReveal delay={0.08} id="availability" className="mt-10 scroll-mt-24">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card className="min-w-0 lg:col-span-7">
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-line-dark pb-5">
              <div>
                <p className="brand-eyebrow text-brand-lavender">
                  Release Transparency
                </p>
                <h3 className="mt-1.5 font-heading text-xl font-semibold text-brand-text sm:text-2xl">
                  Availability & Product Status
                </h3>
              </div>
              <StatusPill status="coming-soon">Coming Soon</StatusPill>
            </div>

            <dl className="relative z-10 mt-5 grid grid-cols-1 gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
              {productSpecRows.map((row) => (
                <div
                  key={row.label}
                  className="border-b border-line-dark/70 pb-3 last:border-b-0 sm:last:border-b"
                >
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                    {row.label}
                  </dt>
                  <dd className="mt-1 break-words font-medium text-brand-text">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-brand-lavender"
                  aria-hidden="true"
                />
                <h3 className="font-heading text-lg font-semibold text-brand-text">
                  What to expect at launch
                </h3>
              </div>

              <ul className="mt-5 space-y-3.5">
                {releaseNotes.map((note) => (
                  <li
                    key={note}
                    className="flex gap-3 text-sm leading-relaxed text-brand-muted"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-lavender"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="relative z-10 mt-6 border-t border-line-dark/70 pt-4 text-xs leading-relaxed text-brand-muted">
              Want to share feedback on what would make everyday security guidance
              more useful? Join the waitlist below or reach out to our team.
            </p>
          </Card>
        </div>
      </MotionReveal>
    </Section>
  );
}
