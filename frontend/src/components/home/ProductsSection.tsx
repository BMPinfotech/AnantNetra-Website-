"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { ArrowRight, Check, Clock } from "lucide-react";

import { ButtonLink } from "@/components/brand/ButtonLink";
import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import { StatusPill } from "@/components/brand/StatusPill";
import {
  EASE_OUT_EXPO,
  MotionReveal,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

type Product = {
  name: string;
  category: string;
  description: string;
  highlights: string[];
  status: "available" | "coming-soon";
  statusLabel: string;
  ctaLabel: string;
  ctaHref: string;
  ctaVariant: "primary" | "secondary";
  note?: string;
};

const products: Product[] = [
  {
    name: "QUANTIQEN",
    category: "Security Decision Infrastructure",
    description:
      "Security information creates value when it leads to better decisions. QUANTIQEN helps organisations assess security risks, understand their potential business impact and prioritise the actions that matter most. Built with an API-first approach, it brings greater structure and clarity to security decision-making.",
    highlights: [
      "Security risk assessment",
      "Risk intelligence and prioritization",
      "Security API and integrations",
      "Decision support and recommendations",
    ],
    status: "available",
    statusLabel: "Available",
    ctaLabel: "Explore QUANTIQEN",
    ctaHref: "/quantiqen",
    ctaVariant: "primary",
  },
  {
    name: "NetraSecure AI",
    category: "Cybersecurity guidance for everyday digital life.",
    description:
      "Cybersecurity should be easier to understand and access. NetraSecure AI is being developed to help people and businesses recognize digital risks, check suspicious URLs and find practical cybersecurity guidance.",
    highlights: [
      "AI-assisted cybersecurity guidance",
      "Suspicious URL assessment",
      "Cybersecurity awareness resources",
      "Practical digital safety support",
    ],
    status: "coming-soon",
    statusLabel: "In Development",
    ctaLabel: "Explore NetraSecure AI",
    ctaHref: "/netrasecure-ai",
    ctaVariant: "secondary",
    note: "Product preview only — no purchase is available yet.",
  },
];

export default function ProductsSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; visible: boolean }>({
    x: 50,
    y: 50,
    visible: false,
  });

  return (
    <Section
      id="products"
      tone="transparent"
      className="relative overflow-hidden !py-8 sm:!py-10"
    >
      <MotionReveal>
        <SectionHeader
          eyebrow="Products We Are Building"
          title="Technology designed around real-world challenges."
          description="We are developing our own products to address important gaps in AI and cybersecurity. Each product has a clear purpose, with a focus on practical use rather than unnecessary complexity."
        />
      </MotionReveal>

      {/* Unified Modern Glass Split Container with Interactive Cursor Spotlight */}
      <MotionReveal delay={0.06} className="mt-6 sm:mt-8">
        <div
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            setSpotlight({ x, y, visible: true });
          }}
          onMouseLeave={() => setSpotlight((prev) => ({ ...prev, visible: false }))}
          className="relative overflow-hidden rounded-3xl border border-line-dark bg-gradient-to-b from-brand-surface/50 via-brand-surface/20 to-brand-ink/60 backdrop-blur-md"
        >
          {/* Pointer-tracking spotlight */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 hidden md:block transition-opacity duration-300",
              spotlight.visible ? "opacity-100" : "opacity-0",
            )}
            style={{
              background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(244, 123, 53, 0.1), rgba(155, 139, 191, 0.05) 45%, transparent 75%)`,
            }}
          />
          {/* Subtle top edge sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/40 to-transparent"
          />

          <div className="grid grid-cols-1 divide-y divide-line-dark/70 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            {products.map((product, idx) => {
              const isAvailable = product.status === "available";
              const HighlightIcon = isAvailable ? Check : Clock;
              const isActive = activeIndex === idx;

              return (
                <div
                  key={product.name}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={cn(
                    "group relative flex h-full flex-col p-6 transition-colors duration-300 sm:p-8 lg:p-10",
                    isActive ? "bg-white/[0.02]" : "bg-transparent",
                  )}
                >
                  {/* Ambient Corner Glow */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                      isAvailable
                        ? "bg-[radial-gradient(circle,rgba(244,123,53,0.14)_0%,transparent_70%)]"
                        : "bg-[radial-gradient(circle,rgba(155,139,191,0.14)_0%,transparent_70%)]",
                      isActive && "opacity-75",
                    )}
                  />

                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="brand-eyebrow text-brand-muted">
                        {product.category}
                      </p>
                      <StatusPill status={product.status}>
                        {product.statusLabel}
                      </StatusPill>
                    </div>

                    <h3 className="brand-heading mt-4 text-2xl sm:text-3xl text-brand-text">
                      {product.name}
                    </h3>

                    <p className="brand-prose mt-2.5 text-sm leading-relaxed sm:text-base">
                      {product.description}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {product.highlights.map((highlight, hIdx) => (
                        <m.li
                          key={highlight}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={VIEWPORT_BIDIRECTIONAL}
                          transition={{
                            duration: 0.35,
                            delay: 0.08 + hIdx * 0.05,
                            ease: EASE_OUT_EXPO,
                          }}
                          whileHover={{ y: -2 }}
                          className="flex items-center gap-2.5 rounded-xl border border-line-dark/70 bg-brand-ink/45 px-3 py-2.5 text-xs sm:text-[13px] text-brand-text/90 transition-colors group-hover:border-line-dark"
                        >
                          <HighlightIcon
                            className={cn(
                              "h-3.5 w-3.5 shrink-0",
                              isAvailable
                                ? "text-brand-accent"
                                : "text-brand-lavender",
                            )}
                            aria-hidden="true"
                          />
                          <span className="truncate">{highlight}</span>
                        </m.li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-7">
                      <ButtonLink
                        href={product.ctaHref}
                        variant={product.ctaVariant}
                        className="w-full rounded-full sm:w-auto"
                      >
                        {product.ctaLabel}
                        {product.ctaVariant === "primary" ? (
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        ) : null}
                      </ButtonLink>

                      {product.note ? (
                        <p className="mt-2.5 text-xs text-brand-muted">
                          {product.note}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}
