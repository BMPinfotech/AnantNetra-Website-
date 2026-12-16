"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Brain,
  Compass,
  Cpu,
  Globe2,
  Layers,
  Lightbulb,
  LineChart,
  Rocket,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import { EASE_OUT_EXPO, MotionReveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

type TabId = "capabilities" | "why-us" | "process";

const tabs: { id: TabId; label: string }[] = [
  { id: "capabilities", label: "Our Capabilities" },
  { id: "why-us", label: "Why AnantNetra" },
  { id: "process", label: "How We Work" },
];

type Capability = {
  title: string;
  previewTitle?: string;
  description: string;
  href: string;
  ctaLabel: string;
  icon: LucideIcon;
};

const capabilities: Capability[] = [
  {
    title: "AI Solutions & Automation",
    previewTitle: "Applied Artificial Intelligence",
    description:
      "Make AI useful in everyday business operations. From machine learning models to intelligent automation, we develop AI solutions designed around real workflows, business requirements and measurable outcomes.",
    href: "/services/it-consulting",
    ctaLabel: "Explore AI Solutions",
    icon: Brain,
  },
  {
    title: "Cybersecurity",
    description:
      "Know your risks. Understand what needs attention. We help organizations assess their digital security, identify weaknesses and make informed decisions about protecting their systems, applications and data.",
    href: "/services/cyber-security",
    ctaLabel: "Explore Cybersecurity",
    icon: ShieldCheck,
  },
  {
    title: "Software & Cloud Systems",
    description:
      "Build digital systems that can grow with your business. From web applications and APIs to cloud infrastructure and system integrations, we develop technology that is practical, maintainable and built around your requirements.",
    href: "/services/it-consulting",
    ctaLabel: "Explore Technology Services",
    icon: Compass,
  },
  {
    title: "Product Engineering",
    description:
      "Technology designed around real-world challenges. We develop products like QUANTIQEN and NetraSecure AI with a clear purpose and practical use rather than unnecessary complexity.",
    href: "/quantiqen",
    ctaLabel: "Explore QUANTIQEN",
    icon: Boxes,
  },
];

type Feature = {
  tag: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accent: "orange" | "lavender";
};

const features: Feature[] = [
  {
    tag: "Our Way of Working",
    title: "Problem-first thinking",
    description:
      "We start by understanding what you need, rather than pushing a predefined product or technology.",
    icon: Lightbulb,
    accent: "orange",
  },
  {
    tag: "Transparency",
    title: "Clear communication",
    description:
      "We explain the approach, scope, progress and limitations so you know what is happening throughout the project.",
    icon: Users,
    accent: "lavender",
  },
  {
    tag: "Security by Design",
    title: "Security-conscious engineering",
    description:
      "We consider security, access, data handling and maintainability as part of the engineering process.",
    icon: ShieldCheck,
    accent: "orange",
  },
  {
    tag: "Execution",
    title: "Practical delivery",
    description:
      "We focus on useful deliverables, realistic timelines and solutions that fit your actual requirements.",
    icon: LineChart,
    accent: "lavender",
  },
  {
    tag: "Focused Architecture",
    title: "Right-fit technology",
    description:
      "We focus on choosing the right approach for the problem — not adding technology just for the sake of it.",
    icon: Cpu,
    accent: "orange",
  },
  {
    tag: "Work That Speaks",
    title: "Show the real work",
    description:
      "We believe the best way to build trust is to show the work, explain the decisions and be clear about what a solution can and cannot do.",
    icon: Globe2,
    accent: "lavender",
  },
];

const steps = [
  {
    title: "Understand",
    description:
      "We learn about your business, current challenges, requirements and goals before recommending an approach.",
    icon: Search,
  },
  {
    title: "Plan",
    description:
      "We define the scope, technical direction, milestones and expected deliverables together.",
    icon: Compass,
  },
  {
    title: "Build & Validate",
    description:
      "We develop the solution in manageable stages, review progress and test the work against agreed requirements.",
    icon: Layers,
  },
  {
    title: "Deliver & Improve",
    description:
      "We deploy or hand over the solution, document what matters and discuss the next steps for maintenance or improvement.",
    icon: Rocket,
  },
];

const tabCopy: Record<
  TabId,
  {
    eyebrow: string;
    title: string;
    description: React.ReactNode;
    titleClassName?: string;
    descriptionClassName?: string;
  }
> = {
  capabilities: {
    eyebrow: "What We Do",
    title: "The right technology starts with the right problem.",
    titleClassName: "max-w-3xl text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem]",
    description:
      "Every business has different technology challenges. We help understand those challenges and build solutions that make a practical difference.",
  },
  "why-us": {
    eyebrow: "Our Way of Working",
    title: "Technology decisions should make business sense.",
    titleClassName: "max-w-3xl text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem]",
    description:
      "We believe good technology is not about using the most complicated tools. It is about understanding the problem and delivering a solution that makes sense.",
  },
  process: {
    eyebrow: "A Clear Delivery Process",
    title: "Understand the problem. Build the right solution.",
    titleClassName: "max-w-3xl text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem]",
    description:
      "Good technology projects begin with clear communication, realistic expectations and a shared understanding of the outcome.",
    descriptionClassName: "max-w-xl",
  },
};

export default function EngineeringHub() {
  const [activeTab, setActiveTab] = useState<TabId>("capabilities");
  const [activePractice, setActivePractice] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const practice = capabilities[activePractice] ?? capabilities[0];
  const PracticeIcon = practice.icon;
  const header = tabCopy[activeTab];

  return (
    <Section
      id="capabilities"
      tone="transparent"
      className="relative overflow-hidden !py-8 sm:!py-10"
    >
      <MotionReveal>
        <div className="flex flex-col items-center gap-5 text-center">
          <SectionHeader
            eyebrow={header.eyebrow}
            title={header.title}
            titleClassName={header.titleClassName}
            description={header.description}
            descriptionClassName={header.descriptionClassName}
          />

          {/* Interactive Animated Segmented Tab Bar */}
          <div
            role="tablist"
            aria-label="Engineering studio perspectives"
            className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-line-dark bg-brand-surface/40 p-1.5 backdrop-blur-md"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  onMouseEnter={() => setActiveTab(tab.id)}
                  onPointerEnter={() => setActiveTab(tab.id)}
                  onFocus={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative inline-flex cursor-default items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                    selected
                      ? "text-brand-ink"
                      : "text-brand-muted hover:text-brand-text",
                  )}
                >
                  {selected ? (
                    <m.span
                      layoutId="engineering-hub-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-brand-accent shadow-sm"
                    />
                  ) : null}
                  <span className="relative z-10 font-semibold">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </MotionReveal>

      {/* Interactive Tab Stage */}
      <div className="mt-6 sm:mt-8">
        <AnimatePresence mode="wait">
          {activeTab === "capabilities" ? (
            <m.div
              key="capabilities"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-7"
            >
              <ul
                role="tablist"
                aria-label="Capabilities practices"
                className="divide-y divide-line-dark/70 overflow-hidden rounded-2xl border border-line-dark bg-brand-ink/75 lg:col-span-7"
              >
                {capabilities.map((capability, idx) => {
                  const isSelected = idx === activePractice;
                  const Icon = capability.icon;

                  return (
                    <li key={capability.title} role="presentation">
                      <div
                        role="tab"
                        tabIndex={0}
                        aria-selected={isSelected}
                        onClick={() => setActivePractice(idx)}
                        onMouseEnter={() => setActivePractice(idx)}
                        onPointerEnter={() => setActivePractice(idx)}
                        onFocus={() => setActivePractice(idx)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActivePractice(idx);
                          }
                        }}
                        className={cn(
                          "group relative flex cursor-default items-start justify-between gap-4 px-5 py-3.5 sm:px-6 sm:py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent",
                          isSelected
                            ? "bg-brand-surface/45"
                            : "hover:bg-brand-surface/25",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute left-0 top-0 bottom-0 w-[2px] bg-brand-accent transition-opacity duration-200",
                            isSelected
                              ? "opacity-100"
                              : "opacity-0 group-hover:opacity-60",
                          )}
                        />

                        <div className="flex min-w-0 items-start gap-3.5">
                          <Icon
                            className={cn(
                              "mt-1 h-4.5 w-4.5 shrink-0 transition-colors",
                              isSelected
                                ? "text-brand-accent"
                                : "text-brand-lavender/80 group-hover:text-brand-accent",
                            )}
                            aria-hidden="true"
                          />

                          <div className="min-w-0">
                            <h3
                              className={cn(
                                "font-heading text-base sm:text-lg md:text-xl font-medium tracking-tight transition-all duration-200 group-hover:translate-x-1",
                                isSelected
                                  ? "text-brand-text"
                                  : "text-brand-muted group-hover:text-brand-text",
                              )}
                            >
                              {capability.title}
                            </h3>
                            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-brand-muted lg:hidden">
                              {capability.description}
                            </p>
                            {isSelected ? (
                              <Link
                                href={capability.href}
                                className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-accent lg:hidden"
                              >
                                <span>{capability.ctaLabel}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            ) : null}
                          </div>
                        </div>

                        <ArrowUpRight
                          className={cn(
                            "mt-1 hidden h-4 w-4 shrink-0 transition-all duration-200 lg:block",
                            isSelected
                              ? "translate-x-0.5 -translate-y-0.5 text-brand-accent"
                              : "text-brand-muted/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-accent",
                          )}
                          aria-hidden="true"
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="hidden lg:flex lg:col-span-5">
                <AnimatePresence mode="wait">
                  <m.div
                    key={practice.title}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                    className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-line-dark bg-gradient-to-br from-brand-surface/55 via-brand-surface/25 to-brand-ink/80 p-6 backdrop-blur-md"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(244,123,53,0.14)_0%,transparent_70%)]"
                    />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-accent/40 bg-brand-accent/10 text-brand-accent">
                          <PracticeIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-lavender">
                          Practice Overview
                        </span>
                      </div>

                      <h3 className="brand-heading mt-5 text-2xl text-brand-text">
                        {practice.previewTitle ?? practice.title}
                      </h3>

                      <p className="brand-prose mt-2.5 text-sm sm:text-base leading-relaxed">
                        {practice.description}
                      </p>
                    </div>

                    <div className="relative z-10 mt-5 border-t border-line-dark/60 pt-4">
                      <Link
                        href={practice.href}
                        className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent transition-colors hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-sm"
                      >
                        <span>{practice.ctaLabel}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </m.div>
          ) : null}

          {activeTab === "why-us" ? (
            <m.div
              key="why-us"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line-dark bg-line-dark/60 sm:grid-cols-2 lg:grid-cols-3"
            >
              {features.map((feature) => {
                const Icon = feature.icon;
                const isLavender = feature.accent === "lavender";

                return (
                  <div
                    key={feature.title}
                    className="group bg-brand-ink/90 p-5 sm:p-6 transition-colors duration-300 hover:bg-brand-surface/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={cn(
                          "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line-dark/80 bg-white/[0.03] transition-colors duration-300",
                          isLavender
                            ? "text-brand-lavender group-hover:border-brand-lavender/40 group-hover:bg-brand-lavender/10"
                            : "text-brand-accent group-hover:border-brand-accent/40 group-hover:bg-brand-accent/10",
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em]",
                          isLavender
                            ? "text-brand-lavender/85"
                            : "text-brand-accent/85",
                        )}
                      >
                        {feature.tag}
                      </span>
                    </div>

                    <h3 className="brand-heading mt-3.5 text-base sm:text-lg text-brand-text transition-colors group-hover:text-white">
                      {feature.title}
                    </h3>

                    <p className="brand-prose mt-1.5 text-xs sm:text-sm leading-relaxed text-brand-muted group-hover:text-brand-text/90">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </m.div>
          ) : null}

          {activeTab === "process" ? (
            <m.div
              key="process"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="rounded-2xl border border-line-dark bg-brand-ink/75 p-5 sm:p-8"
            >
              <ol className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                <div
                  className="pointer-events-none absolute left-7 right-7 top-7 hidden h-px bg-line-dark lg:block"
                  aria-hidden="true"
                />
                <m.div
                  aria-hidden="true"
                  animate={{ scaleX: (activeStep + 1) / steps.length }}
                  transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                  style={{ transformOrigin: "left" }}
                  className="pointer-events-none absolute left-7 right-7 top-7 hidden h-[2px] bg-gradient-to-r from-brand-accent via-brand-lavender to-brand-accent lg:block"
                />

                {steps.map((step, idx) => {
                  const isActive = activeStep === idx;
                  const isCompleted = idx <= activeStep;
                  const StepIcon = step.icon;

                  return (
                    <li
                      key={step.title}
                      onClick={() => setActiveStep(idx)}
                      onMouseEnter={() => setActiveStep(idx)}
                      onPointerEnter={() => setActiveStep(idx)}
                      onFocus={() => setActiveStep(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveStep(idx);
                        }
                      }}
                      tabIndex={0}
                      className="group relative flex cursor-default gap-4 focus-visible:outline-none lg:flex-col lg:gap-0"
                    >
                      <span
                        className={cn(
                          "relative z-10 inline-flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                          isActive
                            ? "-translate-y-0.5 border-brand-accent bg-brand-accent text-brand-ink shadow-[0_8px_24px_-6px_rgba(244,123,53,0.5)]"
                            : isCompleted
                              ? "border-brand-accent/60 bg-brand-ink text-brand-accent"
                              : "border-line-dark bg-brand-ink text-brand-accent group-hover:-translate-y-0.5 group-hover:border-brand-accent group-hover:bg-brand-accent group-hover:text-brand-ink",
                        )}
                      >
                        <StepIcon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                      </span>

                      <div
                        className={cn(
                          "lg:mt-6 lg:border-l lg:pl-4 lg:transition-colors lg:duration-300",
                          isActive
                            ? "lg:border-brand-accent/70"
                            : "lg:border-line-dark/70 lg:group-hover:border-brand-accent/60",
                        )}
                      >
                        <h3
                          className={cn(
                            "brand-heading text-base sm:text-lg transition-colors duration-200",
                            isActive
                              ? "text-white"
                              : "text-brand-text group-hover:text-white",
                          )}
                        >
                          {step.title}
                        </h3>
                        <p
                          className={cn(
                            "brand-prose mt-1.5 text-sm leading-relaxed transition-colors duration-200",
                            isActive
                              ? "text-brand-text/90"
                              : "text-brand-muted group-hover:text-brand-text/85",
                          )}
                        >
                          {step.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
    </Section>
  );
}
