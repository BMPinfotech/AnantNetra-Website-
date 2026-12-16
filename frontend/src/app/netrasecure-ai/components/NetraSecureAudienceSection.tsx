"use client";

import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  GraduationCap,
  Layers,
  Users,
} from "lucide-react";

import { Card } from "@/components/brand/Card";
import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import {
  MotionReveal,
  MotionStaggerGrid,
  MotionStaggerItem,
} from "@/components/motion/MotionPrimitives";
import { audienceData } from "../netrasecure.data";

const audienceIcons = [
  GraduationCap,
  Users,
  Briefcase,
  Building2,
] as const;

export function NetraSecureAudienceSection() {
  return (
    <Section id="who-its-for" tone="transparent">
      <MotionReveal>
        <SectionHeader
          eyebrow={audienceData.eyebrow}
          title={
            <>
              Designed Around{" "}
              <span className="brand-text-gradient">
                Everyday Digital Users.
              </span>
            </>
          }
        />
      </MotionReveal>

      <MotionStaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {audienceData.cards.map((audience, idx) => {
          const Icon = audienceIcons[idx] ?? Users;
          return (
            <MotionStaggerItem key={audience.title} className="h-full">
              <Card interactive className="flex h-full min-w-0 flex-col">
                <div className="relative z-10">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-lavender/35 bg-brand-lavender/12 text-brand-lavender">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="relative z-10 mt-5 font-heading text-lg font-bold text-brand-text">
                  {audience.title}
                </h3>
                <p className="relative z-10 mt-2 text-sm leading-relaxed text-brand-muted">
                  {audience.description}
                </p>
              </Card>
            </MotionStaggerItem>
          );
        })}
      </MotionStaggerGrid>

      {/* Honest distinction to AnantNetra's enterprise product */}
      <MotionReveal delay={0.08} className="mt-8">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-line-dark bg-brand-surface/45 px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-start gap-3 sm:items-center">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-accent/35 bg-brand-accent/10 text-brand-accent sm:mt-0">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="text-xs leading-relaxed text-brand-muted sm:text-sm">
              <strong className="font-semibold text-brand-text">
                Need security decision infrastructure for an organisation?
              </strong>{" "}
              NetraSecure AI focuses on everyday cybersecurity guidance and
              awareness, while{" "}
              <span className="font-medium text-brand-text">QUANTIQEN</span> is
              built for organisational security risk prioritisation.
            </p>
          </div>
          <Link
            href="/quantiqen"
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent transition-colors hover:text-brand-text"
          >
            <span>Explore QUANTIQEN</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </MotionReveal>
    </Section>
  );
}