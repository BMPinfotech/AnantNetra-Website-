"use client";

import { useState } from "react";
import Image from "next/image";
import { m } from "framer-motion";
import {
  Activity,
  AppWindow,
  ChevronUp,
  Cloud,
  Cpu,
  Fingerprint,
  Globe,
  Layers,
  Mail,
  Monitor,
  Radar,
  ShieldAlert,
  Siren,
} from "lucide-react";

import { Section } from "@/components/brand/Section";
import {
  EASE_OUT_EXPO,
  MotionFloat,
  MotionReveal,
  MotionScrollParallax,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const topNodes = [
  { label: "Attack Surface Management", icon: Radar },
  { label: "Vulnerability Assessment", icon: ShieldAlert },
  { label: "Application and API Security", icon: Layers },
  { label: "Risk Intelligence", icon: Activity },
  { label: "Cloud Security", icon: Cloud },
  { label: "Incident readiness", icon: Siren },
] as const;

const servicePills = [
  { id: "quantiqen", label: "Attack Surface Management" },
  { id: "netrasecure", label: "Vulnerability Assessment" },
  { id: "ai-ml", label: "Application and API Security" },
  { id: "cyber", label: "Risk Intelligence" },
  { id: "software", label: "Cloud Security" },
  { id: "cloud", label: "Incident Readiness" },
] as const;

const platformModules = [
  "AI Security Intelligence",
  "Security assessment",
  "Risk Prioritization",
  "Security Workflows",
  "Descision Support",
  // "AI Security Advisory",
] as const;

const bottomSources = [
  { label: "Web Apps", icon: Globe },
  { label: "APIs", icon: Monitor },
  { label: "Cloud Infrastructure", icon: Cloud },
  { label: "Network & hosts", icon: Fingerprint },
  { label: "Data & Databases", icon: Mail },
  { label: "Identity & Access", icon: AppWindow },
] as const;

export default function PlatformArchitecture() {
  const [hoveredPill, setHoveredPill] = useState<string | null>(null);
  const [hoveredSource, setHoveredSource] = useState<string | null>(null);

  return (
    <Section
      id="platform-architecture"
      tone="transparent"
      className="relative overflow-hidden !py-8 sm:!py-12"
    >
      {/* Subtle Ambient Brand Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[28rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,123,53,0.09)_0%,rgba(155,139,191,0.07)_45%,transparent_72%)]"
      />

      <MotionReveal className="relative z-10 w-full">
        {/* Tier 1: 6 Circular Dashed-Outline Nodes Connected by Dotted Horizontal Line (Hidden on Mobile) */}
        <div className="relative hidden sm:block">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[7%] right-[7%] top-7 hidden border-t border-dashed border-brand-lavender/40 lg:block"
          />

          <div className="relative z-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {topNodes.map((node, idx) => {
              const Icon = node.icon;
              const isOdd = idx % 2 === 1;
              return (
                <m.div
                  key={node.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_BIDIRECTIONAL}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: EASE_OUT_EXPO,
                  }}
                  whileHover={{ y: -3 }}
                  className="group flex flex-col items-center text-center"
                >
                  <div
                    aria-label={node.label}
                    className={cn(
                      "flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-dashed bg-brand-ink/90 transition-all duration-300 group-hover:scale-105",
                      isOdd
                        ? "border-brand-accent/65 text-brand-accent group-hover:border-brand-accent group-hover:shadow-[0_0_24px_-6px_rgba(244,123,53,0.65)]"
                        : "border-brand-lavender/65 text-brand-lavender group-hover:border-brand-lavender group-hover:shadow-[0_0_24px_-6px_rgba(155,139,191,0.65)]",
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>

        {/* Tier 2: 6 Rounded Service Pills + Dotted Vertical Signal Streams */}
        <div className="mt-7 sm:mt-8">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {servicePills.map((pill, pillIdx) => {
              const active = hoveredPill === pill.id;
              return (
                <m.div
                  key={pill.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_BIDIRECTIONAL}
                  transition={{
                    duration: 0.35,
                    delay: pillIdx * 0.04,
                    ease: EASE_OUT_EXPO,
                  }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  onMouseEnter={() => setHoveredPill(pill.id)}
                  onMouseLeave={() => setHoveredPill(null)}
                  className="flex flex-col items-center"
                >
                  <div
                    className={cn(
                      "flex h-11 w-full items-center justify-center rounded-xl border px-3 text-center font-heading text-xs sm:text-[13px] font-semibold tracking-wide transition-all duration-200",
                      active
                        ? "border-brand-accent/80 bg-brand-surface text-brand-text shadow-[0_0_24px_-6px_rgba(244,123,53,0.45)]"
                        : "border-brand-lavender/35 bg-brand-surface/65 text-brand-text/90 hover:border-brand-accent/60",
                    )}
                  >
                    {pill.label}
                  </div>

                  {/* Dotted Vertical Twin Data Streams with #f47b35 Flowing Current (Desktop) */}
                  <div
                    aria-hidden="true"
                    className="hidden h-10 items-center justify-center gap-0.5 lg:flex"
                  >
                    {[0, 1].map((col) => {
                      const phaseOffset = pillIdx * 5 + col * 14;
                      return (
                        <svg
                          key={col}
                          viewBox="0 0 12 40"
                          className="h-10 w-3 overflow-visible"
                        >
                          <line
                            x1="6"
                            y1="0"
                            x2="6"
                            y2="40"
                            stroke={
                              active ? "#f47b35" : "rgba(155, 139, 191, 0.45)"
                            }
                            strokeWidth="1.5"
                            strokeDasharray="2 3"
                          />
                          <m.line
                            x1="6"
                            y1="0"
                            x2="6"
                            y2="40"
                            stroke="#f47b35"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeDasharray="10 18"
                            initial={{ strokeDashoffset: 28 + phaseOffset }}
                            animate={{ strokeDashoffset: phaseOffset }}
                            transition={{
                              duration: active ? 0.55 : 1.15,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                            style={{
                              filter:
                                "drop-shadow(0 0 6px rgba(244, 123, 53, 0.95))",
                            }}
                          />
                        </svg>
                      );
                    })}
                  </div>
                </m.div>
              );
            })}
          </div>
        </div>

        {/* Tier 3: 3D Isometric AnantNetra Platform Slab */}
        <MotionScrollParallax offsetY={16} scaleRange={[0.96, 1, 0.96]}>
          <div className="relative mt-4 lg:mt-0">
            {/* Isometric Top Perspective Plane (Desktop) */}
            <div className="relative hidden w-full lg:block">
              {/* Perspective Deck */}
              <div
                className="relative h-44 w-full border-x border-t border-brand-lavender/30 bg-gradient-to-b from-brand-surface/50 via-brand-surface/85 to-[#2d2644]"
                style={{
                  transform: "perspective(850px) rotateX(32deg)",
                  transformOrigin: "bottom center",
                  boxShadow:
                    "inset 0 24px 48px -20px rgba(244, 123, 53, 0.16), 0 -10px 40px -15px rgba(155, 139, 191, 0.2)",
                }}
              />

              {/* Center Brand Logo + Reflection Sitting on Top of the 3D Deck */}
              <div className="pointer-events-none absolute inset-x-0 bottom-4 flex items-end justify-center px-14">
                <div className="flex flex-col items-center -mb-1">
                  <MotionFloat distance={4} duration={3.6}>
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(244,123,53,0.22)_0%,rgba(155,139,191,0.12)_55%,transparent_75%)]">
                      <Image
                        src="/images/brand/logo-light.svg"
                        alt="AnantNetra logo"
                        width={64}
                        height={64}
                        className="h-14 w-14 object-contain drop-shadow-[0_0_20px_rgba(244,123,53,0.55)]"
                      />
                    </div>
                  </MotionFloat>
                  {/* Subtle Mirror Reflection on Deck */}
                  <Image
                    src="/images/brand/logo-light.svg"
                    alt=""
                    width={48}
                    height={48}
                    aria-hidden="true"
                    className="-mt-3 h-7 w-7 scale-y-[-0.65] object-contain opacity-20 blur-[1px]"
                  />
                </div>
              </div>
            </div>

            {/* Mobile/Tablet Centered Header (Visible < lg) */}
            <div className="flex items-center justify-center rounded-t-2xl border border-b-0 border-line-dark bg-brand-surface/65 px-4 py-4 lg:hidden">
              <Image
                src="/images/brand/logo-light.svg"
                alt="AnantNetra logo"
                width={40}
                height={40}
                className="h-9 w-9 object-contain drop-shadow-[0_0_12px_rgba(244,123,53,0.5)]"
              />
            </div>

            {/* Front Face of the 3D Platform Slab */}
            <div className="relative w-full overflow-hidden rounded-b-2xl rounded-t-none border border-line-dark bg-gradient-to-r from-[#221d35] via-[#2b2442] to-[#221d35] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)] lg:rounded-t-none lg:rounded-b-xl">
              {/* Top Glowing Accent Seam */}
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-brand-lavender via-brand-accent to-brand-lavender"
              />

              {/* Main Platform Banner Row */}
              <div className="relative px-4 py-5 text-center sm:py-6">
                <h2 className="font-heading text-lg sm:text-2xl font-bold tracking-tight text-brand-text">
                  AnantNetra {<br />} Cybersecurity Architecture
                </h2>
              </div>

              {/* Neon Horizontal Divider + Centered "AI POWERED" Pill */}
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="h-[2px] w-full bg-gradient-to-r from-brand-lavender/70 via-brand-accent to-brand-lavender/70 shadow-[0_0_16px_rgba(244,123,53,0.65)]"
                />
                <span className="absolute inline-flex items-center gap-1.5 rounded-full border border-brand-accent/60 bg-gradient-to-r from-brand-accent to-[#e06622] px-3.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-brand-ink shadow-[0_0_20px_rgba(244,123,53,0.55)]">
                  <Cpu className="h-3 w-3" aria-hidden="true" />
                  AI Powered
                </span>
              </div>

              {/* 5-Column Core Architecture Modules Strip */}
              <div className="grid grid-cols-2 divide-y divide-x divide-line-dark/70 bg-brand-ink/45 sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0">
                {platformModules.map((mod, idx) => (
                  <div
                    key={mod}
                    className={cn(
                      "flex items-center justify-center px-3 py-3.5 text-center font-heading text-xs sm:text-[13px] font-medium text-brand-text/90 transition-colors hover:bg-white/[0.04] hover:text-brand-accent",
                      idx === platformModules.length - 1 &&
                        "col-span-2 sm:col-span-1",
                    )}
                  >
                    {mod}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionScrollParallax>

        {/* Tier 4: 6 Bottom Telemetry Inputs with Upward Flowing Chevrons */}
        <div className="mt-4 sm:mt-5">
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
            {bottomSources.map((source) => {
              const Icon = source.icon;
              const active = hoveredSource === source.label;

              return (
                <div
                  key={source.label}
                  onMouseEnter={() => setHoveredSource(source.label)}
                  onMouseLeave={() => setHoveredSource(null)}
                  className="group flex flex-col items-center text-center"
                >
                  {/* Animated Upward Chevrons */}
                  <div
                    aria-hidden="true"
                    className="mb-2 flex flex-col items-center -space-y-2.5"
                  >
                    {[0, 1, 2].map((step) => (
                      <m.span
                        key={step}
                        animate={{ opacity: [0.35, 1, 0.35] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          delay: (2 - step) * 0.2,
                          ease: "easeInOut",
                        }}
                      >
                        <ChevronUp
                          className={cn(
                            "h-3.5 w-3.5 transition-colors",
                            active
                              ? "text-brand-accent"
                              : "text-brand-accent/70 group-hover:text-brand-accent",
                          )}
                        />
                      </m.span>
                    ))}
                  </div>

                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200",
                      active
                        ? "border-brand-accent/60 bg-brand-accent/15 text-brand-accent"
                        : "border-line-dark/80 bg-brand-surface/40 text-brand-accent/85 group-hover:border-brand-accent/50 group-hover:text-brand-accent",
                    )}
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>

                  <span className="mt-2 text-[11px] sm:text-xs font-medium text-brand-muted transition-colors group-hover:text-brand-text">
                    {source.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}