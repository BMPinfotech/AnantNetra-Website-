import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, FileText, ShieldCheck } from "lucide-react";

import { ContactModalTrigger } from "@/components/common/ContactModal";
import { ButtonLink } from "@/components/brand/ButtonLink";
import { PageHero } from "@/components/brand/PageHero";
import { Section } from "@/components/brand/Section";
import {
  MotionReveal,
} from "@/components/motion/MotionPrimitives";

export type LegalSectionItem = {
  id: string;
  number: string;
  title: string;
  content: ReactNode;
};

type LegalDocumentLayoutProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  summaryTitle: string;
  summaryText: string;
  companionLabel: string;
  companionHref: string;
  highlights: { label: string; value: string }[];
  sections: LegalSectionItem[];
  disableAnimations?: boolean;
};

export function LegalDocumentLayout({
  eyebrow,
  title,
  description,
  summaryTitle,
  summaryText,
  companionLabel,
  companionHref,
  highlights,
  sections,
  disableAnimations = false,
}: LegalDocumentLayoutProps) {
  return (
    <div className="min-h-screen w-full bg-brand-ink text-brand-text">
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        className="pt-24 pb-10 md:pt-28 md:pb-12"
        disableAnimation={disableAnimations}
      >
        <div className="flex flex-wrap items-center gap-3">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="inline-flex items-center gap-2 rounded-xl border border-line-dark bg-brand-surface/70 px-3.5 py-2 text-xs"
            >
              <span className="font-mono uppercase tracking-[0.12em] text-brand-muted">
                {item.label}:
              </span>
              <span className="font-semibold text-brand-text">{item.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href="/contact">
            Legal &amp; Compliance Inquiry
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href={companionHref} variant="secondary">
            <FileText className="h-4 w-4" aria-hidden="true" />
            {companionLabel}
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="dark" className="py-10 md:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
          {/* Sticky Quick-Jump Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <MotionReveal disableAnimation={disableAnimations}>
              <div className="rounded-2xl border border-line-dark bg-brand-surface/65 p-5 md:p-6">
                <div className="flex items-center justify-between gap-2 border-b border-line-dark pb-3.5">
                  <span className="brand-eyebrow text-brand-accent">
                    Contents
                  </span>
                  <span className="font-mono text-[11px] text-brand-muted">
                    {sections.length} sections
                  </span>
                </div>

                <nav aria-label="Document sections" className="mt-4">
                  <ol className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1 max-h-[52vh] overflow-y-auto pr-1">
                    {sections.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="group flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-xs md:text-sm text-brand-muted transition-colors hover:bg-brand-ink/60 hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                        >
                          <span className="font-mono text-[10px] font-semibold text-brand-accent/80 group-hover:text-brand-accent">
                            {sec.number}
                          </span>
                          <span className="truncate">{sec.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </MotionReveal>

          </aside>

          {/* Main Clauses */}
          <div className="lg:col-span-8 space-y-6">
            <MotionReveal disableAnimation={disableAnimations}>
              <div className="relative overflow-hidden rounded-2xl border border-brand-accent/30 bg-brand-surface/70 p-6 md:p-8">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-accent/60 to-transparent" />
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-accent/30 bg-brand-accent/10 text-brand-accent">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-heading text-lg md:text-xl font-semibold text-brand-text">
                      {summaryTitle}
                    </h2>
                    <p className="brand-prose mt-2 text-sm md:text-base">
                      {summaryText}
                    </p>
                  </div>
                </div>
              </div>
            </MotionReveal>

            <div className="space-y-5">
              {sections.map((sec) => (
                <article
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-28 relative overflow-hidden rounded-2xl border border-line-dark bg-brand-surface/55 p-6 md:p-8 transition-colors hover:border-brand-accent/30"
                >
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand-lavender/35 to-transparent" />
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-accent">
                      {sec.number}
                    </span>
                    <h2 className="font-heading text-xl md:text-2xl font-semibold text-brand-text">
                      {sec.title}
                    </h2>
                  </div>
                  <div className="brand-prose space-y-3 text-sm md:text-base">
                    {sec.content}
                  </div>
                </article>
              ))}
            </div>

            <MotionReveal disableAnimation={disableAnimations}>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-line-dark bg-brand-surface/50 p-6 text-sm text-brand-muted">
                <p>
                  Visit us at{" "}
                  <a
                    href="https://www.anantnetra.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-brand-accent underline-offset-4 hover:underline"
                  >
                    www.anantnetra.com
                  </a>
                </p>
                <div className="flex items-center gap-4">
                  <Link
                    href={companionHref}
                    className="font-medium text-brand-lavender hover:text-brand-text transition-colors"
                  >
                    {companionLabel}
                  </Link>
                  <ContactModalTrigger className="font-medium text-brand-accent hover:text-brand-text transition-colors">
                    Contact Us →
                  </ContactModalTrigger>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </Section>
    </div>
  );
}
