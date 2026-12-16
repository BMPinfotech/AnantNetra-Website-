"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  Bot,
  MessageSquareText,
  ShieldAlert,
} from "lucide-react";

import { Card } from "@/components/brand/Card";
import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import {
  MotionReveal,
  MotionStaggerGrid,
  MotionStaggerItem,
} from "@/components/motion/MotionPrimitives";
import { whyData } from "../netrasecure.data";

const whyIcons = [MessageSquareText, Bot, BookOpenCheck] as const;

export function NetraSecureWhySection() {
  return (
    <Section id="why-netrasecure" tone="transparent">
      <MotionReveal>
        <SectionHeader
          eyebrow={whyData.eyebrow}
          title={
            <>
              Cybersecurity Guidance Should Be{" "}
              <span className="brand-text-gradient">
                Accessible to Everyone.
              </span>
            </>
          }
        />
      </MotionReveal>

      <MotionStaggerGrid className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {whyData.cards.map((card, idx) => {
          const Icon = whyIcons[idx] ?? BookOpenCheck;

          return (
            <MotionStaggerItem key={card.title} className="h-full">
              <Card interactive className="flex h-full min-w-0 flex-col">
                <div className="relative z-10">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-accent/35 bg-brand-accent/10 text-brand-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="relative z-10 mt-5 font-heading text-lg font-bold text-brand-text sm:text-xl">
                  {card.title}
                </h3>
                <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-brand-muted">
                  {card.description}
                </p>
              </Card>
            </MotionStaggerItem>
          );
        })}
      </MotionStaggerGrid>

      {/* Honest Scope & Limitations Callout */}
      <MotionReveal delay={0.08} className="mt-8">
        <div className="relative overflow-hidden rounded-3xl border border-brand-accent/35 bg-gradient-to-r from-brand-accent/10 via-brand-surface/55 to-brand-ink/90 p-6 backdrop-blur-md sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-brand-accent/35 bg-brand-accent/12 text-brand-accent">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="max-w-2xl">
                <h3 className="font-heading text-base font-bold text-brand-text sm:text-lg">
                  {whyData.disclaimerTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                  {whyData.disclaimerBody}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3 border-t border-line-dark pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
              <Link
                href="/services/cyber-security"
                className="inline-flex items-center gap-1.5 rounded-full border border-line-dark bg-brand-ink/75 px-4 py-2 text-xs font-semibold text-brand-text transition-colors hover:border-brand-lavender/50 hover:text-brand-lavender"
              >
                <span>Security Services</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/incident-response"
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-accent/40 bg-brand-accent/10 px-4 py-2 text-xs font-semibold text-brand-accent transition-colors hover:bg-brand-accent hover:text-brand-ink"
              >
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Incident Response</span>
              </Link>
            </div>
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}