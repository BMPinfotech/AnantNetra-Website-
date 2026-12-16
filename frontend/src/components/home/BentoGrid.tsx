"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  Cpu,
  Lock,
  Globe2,
  LineChart,
  Brain,
  ArrowRight,
  Activity,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import {
  EASE_OUT_EXPO,
  MotionPulseDot,
  MotionReveal,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

type EcosystemNode = {
  id: string;
  label: string;
  layer: string;
  icon: LucideIcon;
  accent: "orange" | "lavender";
  headline: string;
  description: string;
  telemetry: { key: string; value: string }[];
  matrixStages: {
    stage: string;
    state: string;
    load: number;
  }[];
};

const nodes: EcosystemNode[] = [
  {
    id: "ai-architecture",
    label: "AI & Automation",
    layer: "How Our Work Connects",
    icon: Cpu,
    accent: "orange",
    headline: "Intelligent workflows built around real operations",
    description:
      "Build intelligent workflows that reduce repetitive work and help teams use information more effectively. We focus on choosing the right approach for the problem — not adding technology just for the sake of it.",
    telemetry: [
      { key: "Approach", value: "Problem-First Workflows" },
      { key: "Automation", value: "Operational Efficiency" },
      { key: "Adoption", value: "Practical Fit" },
    ],
    matrixStages: [
      { stage: "Workflow Discovery & Mapping", state: "Active", load: 94 },
      { stage: "Intelligent Task Automation", state: "Optimal", load: 88 },
      { stage: "Team Adoption & Feedback", state: "Synced", load: 91 },
    ],
  },
  {
    id: "cognitive-edge",
    label: "Intelligent Technologies",
    layer: "Capability Deep Dive",
    icon: Brain,
    accent: "lavender",
    headline: "Turn complex ideas into useful AI solutions.",
    description:
      "AI should do more than generate impressive demonstrations. It should help solve a real problem, fit into an existing workflow and deliver something people can use.",
    telemetry: [
      { key: "Applications", value: "Custom AI & ML" },
      { key: "Systems", value: "Assistants & Knowledge" },
      { key: "Integration", value: "Existing Workflows" },
    ],
    matrixStages: [
      { stage: "Custom AI & ML Applications", state: "Active", load: 95 },
      { stage: "Assistants & Knowledge Systems", state: "Verified", load: 90 },
      { stage: "Data Processing & Analytics", state: "Ready", load: 92 },
    ],
  },
  {
    id: "zero-trust",
    label: "Cybersecurity",
    layer: "Security by Design",
    icon: Lock,
    accent: "orange",
    headline: "Find weaknesses before they become bigger problems.",
    description:
      "A security issue can affect more than technology. It can disrupt operations, expose sensitive information and damage customer confidence. We help organizations understand their security posture and identify practical steps to improve it.",
    telemetry: [
      { key: "Assessments", value: "Web, App & API" },
      { key: "Testing", value: "VAPT & Architecture" },
      { key: "Response", value: "Incident Planning" },
    ],
    matrixStages: [
      { stage: "Web, App & API Assessments", state: "Scoped", load: 98 },
      { stage: "VAPT & Risk Prioritization", state: "Verified", load: 94 },
      { stage: "Architecture & Incident Review", state: "Ready", load: 96 },
    ],
  },
  {
    id: "predictive-scaling",
    label: "Software & Cloud",
    layer: "Building Digital Systems",
    icon: LineChart,
    accent: "lavender",
    headline: "From the first idea to a working product.",
    description:
      "Whether you are starting something new or improving an existing system, we help turn technical requirements into working software that is practical, maintainable and built around your requirements.",
    telemetry: [
      { key: "Applications", value: "Web & Custom Software" },
      { key: "Backends", value: "APIs, Cloud & Data" },
      { key: "Operations", value: "Automation & DevOps" },
    ],
    matrixStages: [
      { stage: "Web & Custom Software Build", state: "Active", load: 92 },
      { stage: "API & Database Engineering", state: "Balanced", load: 89 },
      { stage: "Cloud Architecture & DevOps", state: "Healthy", load: 97 },
    ],
  },
  {
    id: "global-impact",
    label: "Security & Risk",
    layer: "Business Priorities",
    icon: Globe2,
    accent: "orange",
    headline: "Understand risks and act on business priorities.",
    description:
      "Our goal is not simply to produce a list of findings. It is to help your team understand vulnerabilities, evaluate risks and decide what to address first based on business priorities.",
    telemetry: [
      { key: "Clarity", value: "Risk-Ranked Findings" },
      { key: "Context", value: "Business Priorities" },
      { key: "Outcome", value: "Actionable Next Steps" },
    ],
    matrixStages: [
      { stage: "Vulnerability Evaluation", state: "Active", load: 96 },
      { stage: "Business Impact Prioritization", state: "Aligned", load: 93 },
      { stage: "Clear Remediation Roadmap", state: "Verified", load: 97 },
    ],
  },
];

export default function BentoGrids() {
  const [activeId, setActiveId] = useState<string>(nodes[0].id);
  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];
  const ActiveIcon = activeNode.icon;
  const isLavender = activeNode.accent === "lavender";

  return (
    <Section
      id="ecosystem"
      tone="transparent"
      className="relative overflow-hidden !py-8 sm:!py-10"
    >
      {/* Subtle Ambient Aura Behind Schematic (radial gradient, zero blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,123,53,0.08)_0%,transparent_70%)]"
      />

      <MotionReveal>
        <SectionHeader
          eyebrow="How Our Work Connects"
          title="From intelligent systems to stronger digital security."
          description="We bring Artificial Intelligence Development, cybersecurity and software development together to solve technology challenges from different angles."
        />
      </MotionReveal>

      {/* Interactive Signal Bus (Desktop) & Clean Pill Switcher (Mobile) */}
      <MotionReveal delay={0.08} className="mt-7 sm:mt-9">
        {/* Mobile/Tablet: All 5 Nodes Visible as Clean Interactive Pills */}
        <div
          role="tablist"
          aria-label="Ecosystem architecture nodes"
          className="flex flex-wrap items-center justify-center gap-2 lg:hidden"
        >
          {nodes.map((node) => {
            const NodeIcon = node.icon;
            const selected = node.id === activeId;
            const nodeLavender = node.accent === "lavender";

            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                onPointerEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                className={cn(
                  "inline-flex cursor-default items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                  selected
                    ? nodeLavender
                      ? "border-brand-lavender/70 bg-brand-lavender/15 text-brand-text shadow-[0_0_20px_-6px_rgba(155,139,191,0.5)]"
                      : "border-brand-accent/70 bg-brand-accent/15 text-brand-text shadow-[0_0_20px_-6px_rgba(244,123,53,0.5)]"
                    : "border-line-dark bg-brand-surface/35 text-brand-muted hover:border-brand-text/30 hover:text-brand-text",
                )}
              >
                <NodeIcon
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    selected
                      ? nodeLavender
                        ? "text-brand-lavender"
                        : "text-brand-accent"
                      : "text-brand-muted",
                  )}
                  aria-hidden="true"
                />
                <span>{node.label}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop: Open Horizontal Signal Bus */}
        <div className="relative hidden lg:block">
          {/* Continuous Horizontal Connecting Bus Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-10 h-px bg-gradient-to-r from-transparent via-line-dark to-transparent"
          />

          {/* Interactive Node Rail */}
          <div
            role="tablist"
            aria-label="Ecosystem architecture nodes"
            className="relative z-10 grid grid-cols-5 gap-4 pt-3"
          >
            {nodes.map((node) => {
              const NodeIcon = node.icon;
              const selected = node.id === activeId;
              const nodeLavender = node.accent === "lavender";

              return (
                <button
                  key={node.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  onPointerEnter={() => setActiveId(node.id)}
                  onFocus={() => setActiveId(node.id)}
                  className="group relative flex cursor-default flex-col items-center text-center focus-visible:outline-none"
                >
                  {/* Circular Schematic Node */}
                  <div
                    className={cn(
                      "relative flex h-14 w-14 items-center justify-center rounded-full border bg-brand-ink transition-all duration-300",
                      selected
                        ? nodeLavender
                          ? "scale-110 border-brand-lavender text-brand-lavender shadow-[0_0_28px_rgba(155,139,191,0.45)]"
                          : "scale-110 border-brand-accent text-brand-accent shadow-[0_0_28px_rgba(244,123,53,0.45)]"
                        : "border-line-dark text-brand-muted group-hover:border-brand-text/40 group-hover:text-brand-text",
                    )}
                  >
                    {selected ? (
                      <m.span
                        initial={{ opacity: 0, scale: 0.88 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className={cn(
                          "absolute -inset-1.5 rounded-full border border-dashed",
                          nodeLavender
                            ? "border-brand-lavender/50"
                            : "border-brand-accent/50",
                        )}
                      />
                    ) : null}
                    <NodeIcon className="h-5 w-5" />
                  </div>

                  {/* Node Label & Layer Tag */}
                  <span
                    className={cn(
                      "mt-3.5 font-heading text-sm font-semibold transition-colors",
                      selected
                        ? "text-brand-text"
                        : "text-brand-muted group-hover:text-brand-text",
                    )}
                  >
                    {node.label}
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                      selected
                        ? nodeLavender
                          ? "text-brand-lavender"
                          : "text-brand-accent"
                        : "text-brand-muted/60",
                    )}
                  >
                    {node.layer}
                  </span>

                  {/* Active Drop-Line Connector */}
                  <div
                    className={cn(
                      "mt-3 h-6 w-px transition-opacity duration-300",
                      selected
                        ? nodeLavender
                          ? "bg-gradient-to-b from-brand-lavender to-transparent opacity-100"
                          : "bg-gradient-to-b from-brand-accent to-transparent opacity-100"
                        : "opacity-0",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Open Architectural Stage */}
        <div className="relative mt-5 border-t border-line-dark/80 pt-6 sm:pt-8 lg:mt-2">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
            {/* Left: Open Editorial + Spec Readout (7 cols) */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <m.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                >
                  <div className="inline-flex items-center gap-2.5">
                    <MotionPulseDot
                      className={cn(
                        "h-2 w-2 rounded-full",
                        isLavender ? "bg-brand-lavender" : "bg-brand-accent",
                      )}
                    />
                    <span
                      className={cn(
                        "font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em]",
                        isLavender ? "text-brand-lavender" : "text-brand-accent",
                      )}
                    >
                      {activeNode.layer} · {activeNode.label}
                    </span>
                  </div>

                  <h3 className="mt-3 sm:mt-4 font-heading text-xl font-bold leading-snug text-brand-text sm:text-3xl">
                    {activeNode.headline}
                  </h3>

                  <p className="mt-2.5 sm:mt-3.5 max-w-2xl text-sm leading-relaxed text-brand-muted sm:text-base">
                    {activeNode.description}
                  </p>

                  {/* Spec Strip: Clean Horizontal Key-Value Rows on Mobile, 3-Col Strip on sm+ */}
                  <dl className="mt-5 sm:mt-7 grid grid-cols-1 gap-2.5 border-t border-line-dark/70 pt-4 sm:grid-cols-3 sm:gap-6 sm:pt-5">
                    {activeNode.telemetry.map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between gap-3 border-b border-line-dark/40 pb-2 last:border-b-0 last:pb-0 sm:block sm:border-b-0 sm:border-l-2 sm:border-line-dark sm:pb-0 sm:pl-3.5 sm:transition-colors sm:hover:border-brand-accent"
                      >
                        <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted">
                          {item.key}
                        </dt>
                        <dd className="text-right text-xs font-semibold text-brand-text sm:mt-1 sm:text-left sm:text-sm">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </m.div>
              </AnimatePresence>

              {/* Inline Cycle Trigger */}
              <div className="mt-5 flex items-center justify-start gap-6 sm:mt-6">
                <button
                  type="button"
                  onClick={() => {
                    const idx = nodes.findIndex((n) => n.id === activeId);
                    setActiveId(nodes[(idx + 1) % nodes.length].id);
                  }}
                  className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent transition-colors hover:text-brand-text"
                >
                  <span>Cycle Next Node</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right: Live Layer Signal Matrix (5 cols, Modern Glass Schematic) */}
            <div className="relative rounded-2xl border border-line-dark/80 bg-gradient-to-br from-brand-surface/45 to-brand-ink/70 p-4 sm:p-6 backdrop-blur-sm lg:col-span-5">
              <div className="flex items-center justify-between border-b border-line-dark/70 pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-brand-text">
                  <Activity
                    className={cn(
                      "h-3.5 w-3.5",
                      isLavender ? "text-brand-lavender" : "text-brand-accent",
                    )}
                  />
                  Layer Execution Matrix
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-brand-muted">
                  Live Telemetry
                </span>
              </div>

              <AnimatePresence mode="wait">
                <m.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  className="mt-6 space-y-5"
                >
                  {/* Active Layer Header Emblem */}
                  <div className="flex items-center gap-3.5">
                    <div
                      className={cn(
                        "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border",
                        isLavender
                          ? "border-brand-lavender/50 text-brand-lavender"
                          : "border-brand-accent/50 text-brand-accent",
                      )}
                    >
                      <ActiveIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-heading text-base font-semibold text-brand-text">
                        {activeNode.label} Pipeline
                      </p>
                      <p className="font-mono text-[11px] text-brand-muted">
                        Subsystem · {activeNode.layer}
                      </p>
                    </div>
                  </div>

                  {/* Animated Signal Progress Rails */}
                  <div className="space-y-4">
                    {activeNode.matrixStages.map((item, idx) => (
                      <div key={item.stage} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-brand-text/90">
                            {item.stage}
                          </span>
                          <span
                            className={cn(
                              "font-mono text-[10px] uppercase tracking-wider",
                              isLavender
                                ? "text-brand-lavender"
                                : "text-brand-accent",
                            )}
                          >
                            {item.state}
                          </span>
                        </div>
                        <div className="h-1 w-full overflow-hidden rounded-full bg-line-dark/80">
                          <m.div
                            initial={{ width: 0 }}
                            animate={{ width: `${item.load}%` }}
                            transition={{
                              duration: 0.55,
                              delay: idx * 0.08,
                              ease: EASE_OUT_EXPO,
                            }}
                            className={cn(
                              "h-full rounded-full",
                              isLavender
                                ? "bg-gradient-to-r from-brand-lavender/60 to-brand-lavender"
                                : "bg-gradient-to-r from-brand-accent/60 to-brand-accent",
                            )}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}