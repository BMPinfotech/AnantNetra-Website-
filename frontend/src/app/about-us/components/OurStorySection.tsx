"use client";

import { useEffect, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";

import { EASE_OUT_EXPO, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";

export function OurStorySection() {
  const prefersReducedMotion = useReducedMotion();
  const yearRef = useRef<HTMLDivElement>(null);
  const inView = useInView(yearRef, { once: true, amount: 0.4 });
  const [displayYear, setDisplayYear] = useState(2020);

  useEffect(() => {
    if (prefersReducedMotion) {
      const reducedMotionFrame = window.requestAnimationFrame(() =>
        setDisplayYear(2026),
      );
      return () => window.cancelAnimationFrame(reducedMotionFrame);
    }
    if (!inView) return;

    let frame = 0;
    const startYear = 2020;
    const targetYear = 2026;
    const duration = 900;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayYear(Math.round(startYear + (targetYear - startYear) * eased));
      if (progress < 1) {
        frame = window.requestAnimationFrame(step);
      }
    };

    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, prefersReducedMotion]);

  return (
    <section className="py-8 sm:py-10">
      <div className="brand-container">
        {/* Subtle Zoom-In Container on Viewport Entry */}
        <m.div
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, scale: 0.96, y: 20 }
          }
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={VIEWPORT_BIDIRECTIONAL}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="relative overflow-hidden rounded-3xl border border-line-dark bg-gradient-to-br from-brand-surface/50 via-brand-surface/20 to-brand-ink/90 p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Large Animated 2026 with Glowing Drawn Outline */}
            <div ref={yearRef} className="lg:col-span-5">
              <div className="relative mx-auto flex max-w-sm flex-col items-center justify-center rounded-2xl bg-brand-ink/75 px-8 py-10 text-center shadow-[0_0_50px_-18px_rgba(244,123,53,0.35)]">
                {/* Soft Orange + Purple Halo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(244,123,53,0.16)_0%,rgba(155,139,191,0.08)_55%,transparent_80%)]"
                />

                {/* Animated Glowing Line Drawing Around the Year */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 320 200"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <defs>
                    <linearGradient
                      id="story-year-glow"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#f47b35" />
                      <stop offset="50%" stopColor="#9b8bbf" />
                      <stop offset="100%" stopColor="#f47b35" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="2"
                    y="2"
                    width="316"
                    height="196"
                    rx="16"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="1.5"
                  />
                  <m.rect
                    x="2"
                    y="2"
                    width="316"
                    height="196"
                    rx="16"
                    fill="none"
                    stroke="url(#story-year-glow)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={VIEWPORT_BIDIRECTIONAL}
                    transition={{ duration: 1.4, ease: EASE_OUT_EXPO }}
                    style={{
                      filter: "drop-shadow(0 0 8px rgba(244, 123, 53, 0.55))",
                    }}
                  />
                </svg>

                <span className="relative font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-lavender">
                  Founded
                </span>

                <m.span
                  initial={
                    prefersReducedMotion ? false : { scale: 0.9, opacity: 0.4 }
                  }
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={VIEWPORT_BIDIRECTIONAL}
                  transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                  className="brand-text-gradient relative mt-2 font-heading text-6xl font-bold tracking-tight sm:text-7xl tabular-nums"
                >
                  {displayYear}
                </m.span>

                <span className="relative mt-3 font-mono text-[11px] tracking-[0.14em] text-brand-muted">
                 INCORPORATED 2026 · JAIPUR · INDIA
                </span>
              </div>
            </div>

            {/* Right: Short Story Beside the Year */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_BIDIRECTIONAL}
              transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7"
            >
              <p className="brand-eyebrow text-brand-accent">HOW IT STARTED</p>
              <h2 className="brand-heading mt-3 text-2xl sm:text-3xl leading-tight text-brand-text md:text-4xl lg:text-[2.75rem]">
                Every good idea starts with a question.
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-brand-muted sm:text-base md:text-[17px]">
                <p className="text-brand-text/95">
                  AnantNetra&apos;s journey began in 2025 with a simple ambition: to build useful technology, solve real
problems and keep pushing what is possible. The venture was formally incorporated as AnantNetra
Technologies Private Limited in March 2026
                </p>
                <p>
                  Today, we are working on products and solutions across AI,
                  cybersecurity and software engineering.
                </p>
              </div>

              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-brand-accent/40 bg-brand-accent/10 px-4 py-2 text-xs sm:text-sm font-medium text-brand-text shadow-[0_0_24px_-8px_rgba(244,123,53,0.45)]">
                <Sparkles
                  className="h-4 w-4 shrink-0 text-brand-accent"
                  aria-hidden="true"
                />
                <span>Started in 2025. Incorporated in 2026. Built with purpose.</span>
              </div>
            </m.div>
          </div>
        </m.div>
      </div>
    </section>
  );
}
