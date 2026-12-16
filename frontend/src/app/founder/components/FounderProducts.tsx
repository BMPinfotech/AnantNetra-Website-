"use client";

import { ArrowRight } from "lucide-react";

import { ButtonLink } from "@/components/brand/ButtonLink";
import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import { StatusPill } from "@/components/brand/StatusPill";
import { MotionReveal } from "@/components/motion/MotionPrimitives";

import { founderProfile } from "../founder.data";

export function FounderProducts() {
  const { productsSection } = founderProfile;

  return (
    <Section id="products" tone="dark" className="border-t border-line-dark">
      <MotionReveal>
        <SectionHeader
          eyebrow={productsSection.eyebrow}
          title={productsSection.heading}
          description={productsSection.intro}
        />
      </MotionReveal>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {productsSection.items.map((product) => {
          const isAvailable = product.statusTone === "available";
          return (
            <article
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-line-dark bg-brand-surface/65 p-6 transition-colors hover:border-brand-accent/45 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-xl font-bold text-brand-text sm:text-2xl">
                      {product.name}
                    </h3>
                    <p
                      className={`mt-1 text-xs font-medium ${
                        isAvailable ? "text-brand-accent" : "text-brand-lavender"
                      }`}
                    >
                      {product.subtitle}
                    </p>
                  </div>

                  <StatusPill status={product.statusTone}>
                    {product.statusLabel}
                  </StatusPill>
                </div>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-brand-muted">
                  {product.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                {"statusNote" in product && product.statusNote ? (
                  <p className="mt-4 font-mono text-xs text-brand-lavender">
                    {product.statusNote}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 pt-2">
                <ButtonLink
                  href={product.href}
                  variant={isAvailable ? "primary" : "secondary"}
                  className="rounded-full"
                >
                  {product.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
