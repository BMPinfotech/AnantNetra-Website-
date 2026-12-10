"use client";

import { ArrowRight } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/brand/ButtonLink";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

const floatingWords = [
  {
    label: "AI",
    position: "left-[6%] top-[24%] hidden md:inline-flex",
    delay: 0,
    drift: -10,
  },
  {
    label: "SECURITY",
    position: "right-[7%] top-[28%] hidden md:inline-flex",
    delay: 0.4,
    drift: 12,
  },
  {
    label: "ENGINEERING",
    position: "right-[12%] bottom-[16%] hidden lg:inline-flex",
    delay: 0.8,
    drift: -8,
  },
] as const;

const headlineLines = [
  { text: "We build technology", gradient: false },
  { text: "with a purpose.", gradient: true },
] as const;

export function AboutHeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-brand-ink pt-28 pb-16 sm:pt-36 sm:pb-20">
      {/* Subtle Animated Dark-Purple Background Gradient */}
      <m.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.55, 0.85, 0.55],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-24 left-1/2 h-[28rem] w-[54rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(155,139,191,0.18)_0%,rgba(39,34,56,0.45)_45%,transparent_72%)] blur-2xl"
      />
      <m.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1.05, 0.96, 1.05],
                opacity: [0.35, 0.65, 0.35],
              }
        }
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-24 right-[12%] h-72 w-96 rounded-full bg-[radial-gradient(circle,rgba(244,123,53,0.14)_0%,rgba(155,139,191,0.08)_50%,transparent_75%)] blur-2xl"
      />

      {/* Slow Orange Light Trail Sweeping Across the Screen */}
      {!prefersReducedMotion ? (
        <m.div
          aria-hidden="true"
          initial={{ x: "-35%", opacity: 0 }}
          animate={{ x: ["-35%", "135%"], opacity: [0, 0.85, 0.85, 0] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatDelay: 1.5,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute top-[44%] left-0 h-[2px] w-72 sm:w-[28rem] -rotate-6 bg-gradient-to-r from-transparent via-brand-accent/80 to-transparent shadow-[0_0_24px_rgba(244,123,53,0.65)]"
        />
      ) : null}

      {/* Subtle Floating Keyword Badges (Desktop / Tablet) */}
      {floatingWords.map((word) => (
        <m.span
          key={word.label}
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, word.drift, 0], opacity: [0.45, 0.85, 0.45] }
          }
          transition={{
            duration: 6,
            delay: word.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`pointer-events-none absolute z-10 items-center gap-1.5 rounded-full border border-line-dark/80 bg-brand-surface/55 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.2em] text-brand-lavender backdrop-blur-md ${word.position}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-accent/80" />
          {word.label}
        </m.span>
      ))}

      <div className="brand-container relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <m.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="brand-eyebrow text-brand-accent"
          >
            ABOUT ANANTNETRA
          </m.p>

          {/* Compact Inline Floating Keywords on Small Screens */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 font-mono text-[10px] font-semibold tracking-[0.18em] text-brand-lavender/85 md:hidden">
            <span>AI</span>
            <span aria-hidden="true" className="text-brand-accent">
              /
            </span>
            <span>SECURITY</span>
            <span aria-hidden="true" className="text-brand-accent">
              /
            </span>
            <span>ENGINEERING</span>
          </div>

          {/* 2-Line Revealed Headline matching Home page scale */}
          <h1 className="mx-auto mt-4 max-w-3xl lg:max-w-4xl font-heading text-[1.65rem] leading-[1.16] font-bold tracking-tight text-center text-brand-text sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem]">
            {headlineLines.map((line, index) => (
              <span key={line.text} className="block overflow-hidden">
                <m.span
                  initial={
                    prefersReducedMotion ? false : { y: "100%", opacity: 0 }
                  }
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 + index * 0.14,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={
                    line.gradient
                      ? "brand-text-gradient inline-block pb-1 whitespace-nowrap"
                      : "inline-block whitespace-nowrap"
                  }
                >
                  {line.text}
                </m.span>
              </span>
            ))}
          </h1>

          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42, ease: EASE_OUT_EXPO }}
            className="mx-auto mt-5 max-w-2xl space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base md:text-[17px]"
          >
            <p>
              We are AnantNetra Technologies, an India-based technology company
              working across AI, cybersecurity and software development.
            </p>
            <p className="text-brand-text/90">
              We turn ideas into working technology and focus on solving
              problems that matter.
            </p>
          </m.div>

          {/* Smooth Fade-Up CTA Buttons */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.54, ease: EASE_OUT_EXPO }}
            className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <ButtonLink
              href="#our-products"
              size="md"
              className="w-full rounded-full sm:w-auto"
            >
              Explore Our Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="/contact"
              variant="secondary"
              size="md"
              className="w-full rounded-full sm:w-auto"
            >
              Talk to Our Team
            </ButtonLink>
          </m.div>
        </div>
      </div>
    </section>
  );
}
