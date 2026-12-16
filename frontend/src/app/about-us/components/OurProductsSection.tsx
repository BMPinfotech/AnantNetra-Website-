"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Lock,
  Plug,
  Radar,
  SearchCheck,
  ShieldCheck,
  Target,
} from "lucide-react";
import { m, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/brand/ButtonLink";
import { StatusPill } from "@/components/brand/StatusPill";
import {
  EASE_OUT_EXPO,
  MotionReveal,
  MotionScrollParallax,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const quantiqenStages = [
  {
    label: "Detect",
    detail: "Gather security signals across infrastructure",
    icon: Radar,
  },
  {
    label: "Understand",
    detail: "Connect raw telemetry with business context",
    icon: SearchCheck,
  },
  {
    label: "Score",
    detail: "Rank exposure by deterministic business impact",
    icon: BarChart3,
  },
  {
    label: "Decide",
    detail: "Guide teams with clear, explainable priorities",
    icon: Target,
  },
] as const;

const quantiqenModules = [
  { label: "Security API", icon: Plug },
  { label: "Risk Scoring", icon: BarChart3 },
  { label: "Decision Support", icon: ShieldCheck },
  { label: "Access Controls", icon: Lock },
] as const;

function QuantiqenBrowserPreview() {
  const prefersReducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
  });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % quantiqenStages.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 7,
      rotateY: (px - 0.5) * 8,
      glowX: px * 100,
      glowY: py * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{ perspective: "1100px" }}
      className="mt-6 w-full"
    >
      <div
        style={
          prefersReducedMotion
            ? undefined
            : {
                transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }
        }
        className="relative w-full overflow-hidden rounded-2xl border border-line-dark bg-brand-ink/95 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]"
      >
        {/* Subtle Pointer-Following Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300"
          style={{
            background: `radial-gradient(280px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(244, 123, 53, 0.12), rgba(155, 139, 191, 0.06) 45%, transparent 72%)`,
          }}
        />

        {/* Browser Chrome */}
        <div className="relative flex items-center justify-between border-b border-line-dark/80 bg-brand-surface/70 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-brand-accent/75" />
            <span className="h-2.5 w-2.5 rounded-full bg-brand-lavender/65" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <div className="rounded-md border border-line-dark/70 bg-brand-ink/70 px-3 py-0.5 font-mono text-[10px] tracking-wide text-brand-muted">
            anantnetra.com/quantiqen
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
            SDI Core
          </span>
        </div>

        {/* Browser Console Body: Real QUANTIQEN Workflow Stages & Core Capabilities */}
        <div className="relative space-y-4 p-4 sm:p-5">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {quantiqenStages.map((stage, index) => {
              const Icon = stage.icon;
              const isActive = activeStage === index;

              return (
                <button
                  key={stage.label}
                  type="button"
                  onMouseEnter={() => setActiveStage(index)}
                  onClick={() => setActiveStage(index)}
                  className={cn(
                    "cursor-pointer rounded-xl border p-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                    isActive
                      ? "border-brand-accent/65 bg-brand-accent/12 shadow-[0_0_24px_-10px_rgba(244,123,53,0.6)]"
                      : "border-line-dark/70 bg-brand-surface/35 hover:border-brand-lavender/45",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 transition-colors",
                      isActive ? "text-brand-accent" : "text-brand-lavender",
                    )}
                    aria-hidden="true"
                  />
                  <p className="mt-2 font-heading text-xs font-semibold text-brand-text sm:text-sm">
                    {stage.label}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Stage Explanation */}
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-line-dark/70 bg-brand-surface/40 px-4 py-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
                {quantiqenStages[activeStage].label}
              </span>
              <span className="text-xs text-brand-text sm:text-sm">
                {quantiqenStages[activeStage].detail}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {quantiqenModules.map((mod) => {
                const ModIcon = mod.icon;
                return (
                  <span
                    key={mod.label}
                    className="inline-flex items-center gap-1 rounded-md border border-line-dark/80 bg-brand-ink/70 px-2 py-1 font-mono text-[10px] text-brand-muted"
                  >
                    <ModIcon
                      className="h-3 w-3 text-brand-lavender"
                      aria-hidden="true"
                    />
                    {mod.label}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OurProductsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="our-products" className="scroll-mt-24 py-8 sm:py-10">
      <div className="brand-container">
        <MotionReveal className="mx-auto max-w-2xl text-center">
          <p className="brand-eyebrow text-brand-accent">OUR PRODUCTS</p>
          <h2 className="brand-heading mt-3 text-2xl sm:text-3xl leading-tight text-brand-text md:text-4xl lg:text-[2.75rem]">
            Ideas are important. Working products matter more.
          </h2>
        </MotionReveal>

        <div className="mt-8 w-full sm:mt-10">
          {/* Full-Width QUANTIQEN Working Product */}
          <m.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_BIDIRECTIONAL}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="relative flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-brand-accent/35 bg-gradient-to-b from-brand-surface/55 via-brand-surface/25 to-brand-ink/90 p-6 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/70 to-transparent"
            />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="brand-eyebrow text-brand-accent">
                  Security Decision Infrastructure
                </span>
                <StatusPill status="available">Working Product</StatusPill>
              </div>

              <h3 className="brand-heading mt-4 text-2xl text-brand-text sm:text-3xl">
                QUANTIQEN
              </h3>

              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-brand-muted sm:text-base">
                <p className="text-brand-text/95">
                  Security information is useful only when teams understand what
                  to do with it.
                </p>
                <p>
                 QUANTIQEN transforms security findings into prioritised risk insights and actionable recommendations,
helping organisations understand what matters and decide what to address first.
                </p>
              </div>

              {/* Browser-Framed Interactive Preview with Gentle 3D Tilt + Scroll Scrub */}
              <MotionScrollParallax offsetY={14}>
                <QuantiqenBrowserPreview />
              </MotionScrollParallax>
            </div>

            <div className="mt-7 border-t border-line-dark/60 pt-5">
              <ButtonLink
                href="/quantiqen"
                className="w-full rounded-full sm:w-auto"
              >
                Explore QUANTIQEN
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </m.article>
        </div>
      </div>
    </section>
  );
}