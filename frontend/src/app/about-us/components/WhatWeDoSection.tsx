"use client";

import Link from "next/link";
import { ArrowUpRight, Brain, Code2, ShieldCheck } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";

import {
  EASE_OUT_EXPO,
  MotionReveal,
  MotionStaggerGrid,
  MotionStaggerItem,
} from "@/components/motion/MotionPrimitives";

const focusAreas = [
  {
    id: "ai",
    title: "AI & Machine Learning",
    description:
      "Developing AI-powered applications, intelligent automation and solutions that address real-world business needs.",
    href: "/services/it-consulting",
    cta: "Explore AI Solutions",
    icon: Brain,
  },
  {
    id: "security",
    title: "Cybersecurity",
    description:
      "Helping organisations assess security risks, strengthen digital systems and make informed security decisions.",
    href: "/services/cyber-security",
    cta: "Explore Cybersecurity",
    icon: ShieldCheck,
  },
  {
    id: "engineering",
    title: "Software Engineering",
    description:
      "Turning ideas and requirements into useful digital products.",
    href: "/services",
    cta: "Explore Engineering",
    icon: Code2,
  },
] as const;

function AnimatedFocusIcon({
  id,
  Icon,
}: {
  id: (typeof focusAreas)[number]["id"];
  Icon: typeof Brain;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-line-dark bg-brand-ink/80 text-brand-accent transition-colors duration-300 group-hover:border-brand-accent/60 group-hover:bg-brand-accent/15">
      {/* Subtle geometric animated ring / indicator per icon */}
      {!prefersReducedMotion && id === "ai" ? (
        <m.span
          aria-hidden="true"
          animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -inset-1 rounded-2xl border border-brand-accent/30"
        />
      ) : null}

      {!prefersReducedMotion && id === "security" ? (
        <m.span
          aria-hidden="true"
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -inset-1 rounded-2xl border border-dashed border-brand-lavender/35"
        />
      ) : null}

      {!prefersReducedMotion && id === "engineering" ? (
        <m.span
          aria-hidden="true"
          animate={{ opacity: [0.25, 0.9, 0.25], y: [-1, 1, -1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-1 -right-1 h-2 w-2 rounded-full bg-brand-accent shadow-[0_0_8px_rgba(244,123,53,0.9)]"
        />
      ) : null}

      <m.div
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -2, 0] }
        }
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Icon className="h-5 w-5" aria-hidden="true" />
      </m.div>
    </div>
  );
}

export function WhatWeDoSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-8 sm:py-10">
      <div className="brand-container">
        <MotionReveal className="mx-auto max-w-2xl text-center">
          <p className="brand-eyebrow text-brand-accent">OUR FOCUS</p>
          <h2 className="brand-heading mt-3 text-2xl sm:text-3xl leading-tight text-brand-text md:text-4xl lg:text-[2.75rem]">
            Three areas. One direction.
          </h2>
        </MotionReveal>

        <MotionStaggerGrid
          stagger={0.12}
          className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {focusAreas.map((area) => (
            <MotionStaggerItem key={area.id} className="flex">
              <m.div
                whileHover={
                  prefersReducedMotion ? undefined : { y: -6 }
                }
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                className="group relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-line-dark bg-gradient-to-b from-brand-surface/50 via-brand-surface/20 to-brand-ink/85 p-7 sm:p-8 transition-all duration-300 hover:border-brand-accent/70 hover:shadow-[0_18px_42px_-14px_rgba(244,123,53,0.32)]"
              >
                {/* Hover Top Orange Glow Edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/0 to-transparent transition-all duration-300 group-hover:via-brand-accent/80"
                />

                <div>
                  <AnimatedFocusIcon id={area.id} Icon={area.icon} />

                  <h3 className="brand-heading mt-6 text-xl sm:text-2xl text-brand-text transition-colors group-hover:text-white">
                    {area.title}
                  </h3>

                  <p className="brand-prose mt-3 text-sm sm:text-base leading-relaxed text-brand-muted">
                    {area.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-line-dark/60 pt-4">
                  <Link
                    href={area.href}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-brand-accent transition-colors hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-md"
                  >
                    <span>{area.cta}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </m.div>
            </MotionStaggerItem>
          ))}
        </MotionStaggerGrid>
      </div>
    </section>
  );
}
