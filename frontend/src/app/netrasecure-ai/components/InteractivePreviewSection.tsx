"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  AlertTriangle,
  BookOpenCheck,
  Bot,
  Check,
  CheckCircle2,
  Link2,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import { StatusPill } from "@/components/brand/StatusPill";
import { EASE_OUT_EXPO, MotionReveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

type PreviewTabId = "assistant" | "scanner" | "awareness";

const previewTabs: {
  id: PreviewTabId;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  icon: typeof Bot;
}[] = [
  {
    id: "assistant",
    label: "AI Assistant",
    eyebrow: "Planned Capability 01",
    title: "Ask cybersecurity questions in plain language",
    description:
      "Select an everyday scenario to preview how NetraSecure AI is being designed to translate ambiguous situations into calm, actionable steps.",
    icon: Bot,
  },
  {
    id: "scanner",
    label: "URL Checker",
    eyebrow: "Planned Capability 02",
    title: "Inspect suspicious links before clicking",
    description:
      "Test sample URLs below to preview how link indicators—like encryption, lookalike patterns, and redirects—are summarized as risk-aware guidance.",
    icon: Link2,
  },
  {
    id: "awareness",
    label: "Cyber Awareness",
    eyebrow: "Planned Capability 03",
    title: "Build practical everyday security habits",
    description:
      "Toggle everyday safety habits in this interactive concept to see how bite-sized checkups help users spot gaps before an incident happens.",
    icon: BookOpenCheck,
  },
];

const assistantScenarios = [
  {
    id: "kyc-sms",
    chip: "Urgent KYC / Bank SMS",
    question:
      "I received an SMS saying my account will be blocked in 2 hours unless I tap a link to update KYC. What should I do?",
    summary:
      "High-urgency messages demanding immediate link clicks are a classic phishing tactic.",
    steps: [
      "Do not tap the link or share OTPs, PINs, or card details.",
      "Open your bank’s official app or type its verified website address directly.",
      "If unsure, call the official helpline printed on the back of your card.",
    ],
  },
  {
    id: "clicked-link",
    chip: "Clicked an unfamiliar link",
    question:
      "I accidentally opened a suspicious delivery tracking link, though I didn’t enter a password. Am I safe?",
    summary:
      "Opening a page alone rarely compromises a modern device if nothing was downloaded or entered, but quick checks help.",
    steps: [
      "Close the browser tab and avoid tapping any prompts or APK downloads.",
      "Check your device downloads folder and remove any unexpected files.",
      "If you entered any login details, change that password immediately and enable 2FA.",
    ],
  },
  {
    id: "upi-collect",
    chip: "Unexpected UPI collect request",
    question:
      "Someone buying an item online sent me a UPI link saying I need to enter my PIN to receive money. Is that normal?",
    summary:
      "No. You never need to enter a UPI PIN or approve a collect request to receive funds.",
    steps: [
      "Decline the request immediately—entering your PIN authorizes money leaving your account.",
      "Keep all buyer communication inside the verified marketplace platform.",
      "Report suspicious payment handles inside your UPI app.",
    ],
  },
] as const;

const sampleUrls = [
  {
    id: "caution-kyc",
    url: "http://kyc-update-alert.verify-account.example/login",
    verdict: "Caution · High Risk Indicators",
    tone: "warning" as const,
    checks: [
      { label: "Connection", value: "Unencrypted HTTP (No TLS)", flag: true },
      { label: "Domain Pattern", value: "Urgency & lookalike keywords", flag: true },
      { label: "Guidance", value: "Do not enter credentials", flag: true },
    ],
    advice:
      "This sample URL combines an unencrypted HTTP connection with urgency-based wording. Verify directly through the official provider portal instead.",
  },
  {
    id: "caution-short",
    url: "https://short.example/claim-reward-now",
    verdict: "Review · Shortened Destination",
    tone: "lavender" as const,
    checks: [
      { label: "Connection", value: "Valid HTTPS on shortener", flag: false },
      { label: "Destination", value: "Final redirect hidden", flag: true },
      { label: "Guidance", value: "Confirm sender before opening", flag: true },
    ],
    advice:
      "Shortened links hide the real destination domain. Only open them when you have independently verified the sender.",
  },
  {
    id: "low-risk",
    url: "https://anantnetra.com/netrasecure-ai",
    verdict: "Low Risk Indicators (Sample)",
    tone: "safe" as const,
    checks: [
      { label: "Connection", value: "Valid HTTPS / TLS", flag: false },
      { label: "Domain Pattern", value: "Direct brand domain", flag: false },
      { label: "Guidance", value: "Standard verification still applies", flag: false },
    ],
    advice:
      "Even when indicators look normal, always confirm the exact spelling of the domain before signing in or sharing sensitive information.",
  },
] as const;

const initialHabits = [
  {
    id: "2fa",
    label: "App-based 2FA enabled on primary email & banking",
    checked: true,
    tip: "Blocks most password-only takeover attempts.",
  },
  {
    id: "unique-pw",
    label: "Unique passwords used across financial & work accounts",
    checked: true,
    tip: "Prevents one leaked site password from unlocking others.",
  },
  {
    id: "link-verify",
    label: "Verify urgent payment or KYC requests via official apps",
    checked: true,
    tip: "Eliminates reliance on unverified SMS or chat links.",
  },
  {
    id: "updates",
    label: "Automatic OS & browser security updates turned on",
    checked: false,
    tip: "Patches known browser and device vulnerabilities promptly.",
  },
] as const;

export function InteractivePreviewSection() {
  const [activeTab, setActiveTab] = useState<PreviewTabId>("assistant");
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [urlIndex, setUrlIndex] = useState(0);
  const [habits, setHabits] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(initialHabits.map((h) => [h.id, h.checked])),
  );

  const activeMeta = previewTabs.find((t) => t.id === activeTab) ?? previewTabs[0];
  const currentScenario = assistantScenarios[scenarioIndex];
  const currentUrl = sampleUrls[urlIndex];

  const completedCount = initialHabits.filter((h) => habits[h.id]).length;
  const readinessScore = Math.round((completedCount / initialHabits.length) * 100);

  const toggleHabit = (id: string) => {
    setHabits((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Section id="interactive-preview" tone="transparent">
      <MotionReveal>
        <SectionHeader
          eyebrow="Interactive Concept Preview"
          title={
            <>
              See how NetraSecure AI is{" "}
              <span className="brand-text-gradient">designed to help.</span>
            </>
          }
          description="Explore an interactive simulation of the planned user experience. All responses and checks below are illustrative samples while the product is in development."
        />
      </MotionReveal>

      {/* Segmented Pill Selector */}
      <MotionReveal delay={0.06} className="mt-8 flex justify-center">
        <div
          role="tablist"
          aria-label="NetraSecure AI interactive concept modules"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-line-dark bg-brand-surface/45 p-1.5 backdrop-blur-md"
        >
          {previewTabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent sm:px-5 sm:text-sm",
                  isSelected
                    ? "text-brand-ink"
                    : "text-brand-muted hover:text-brand-text",
                )}
              >
                {isSelected ? (
                  <m.span
                    layoutId="netrasecure-preview-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-brand-accent shadow-[0_6px_20px_rgba(244,123,53,0.3)]"
                  />
                ) : null}
                <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </MotionReveal>

      {/* Split Concept Stage */}
      <MotionReveal delay={0.1} className="mt-8">
        <div className="relative overflow-hidden rounded-3xl border border-line-dark bg-gradient-to-b from-brand-surface/55 via-brand-surface/25 to-brand-ink/90 p-5 sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/55 to-transparent"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left Info & Controls */}
            <div className="min-w-0 lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusPill status="coming-soon">Concept Preview</StatusPill>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                  {activeMeta.eyebrow}
                </span>
              </div>

              <h3 className="mt-4 font-heading text-2xl font-bold leading-tight text-brand-text sm:text-3xl">
                {activeMeta.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                {activeMeta.description}
              </p>

              {/* Context-Specific Interactive Controls */}
              {activeTab === "assistant" ? (
                <div className="mt-6 space-y-2.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-lavender">
                    Choose a sample question
                  </p>
                  <div className="flex flex-col gap-2">
                    {assistantScenarios.map((scenario, idx) => {
                      const active = idx === scenarioIndex;
                      return (
                        <button
                          key={scenario.id}
                          type="button"
                          onClick={() => setScenarioIndex(idx)}
                          className={cn(
                            "flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent sm:text-sm",
                            active
                              ? "border-brand-accent/60 bg-brand-accent/12 text-brand-text"
                              : "border-line-dark bg-brand-ink/60 text-brand-muted hover:border-brand-lavender/45 hover:text-brand-text",
                          )}
                        >
                          <span className="truncate">{scenario.chip}</span>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "h-2 w-2 shrink-0 rounded-full",
                              active ? "bg-brand-accent" : "bg-white/15",
                            )}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {activeTab === "scanner" ? (
                <div className="mt-6 space-y-2.5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-lavender">
                    Select a sample URL to inspect
                  </p>
                  <div className="flex flex-col gap-2">
                    {sampleUrls.map((sample, idx) => {
                      const active = idx === urlIndex;
                      return (
                        <button
                          key={sample.id}
                          type="button"
                          onClick={() => setUrlIndex(idx)}
                          className={cn(
                            "flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left font-mono text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                            active
                              ? "border-brand-accent/60 bg-brand-accent/12 text-brand-text"
                              : "border-line-dark bg-brand-ink/60 text-brand-muted hover:border-brand-lavender/45 hover:text-brand-text",
                          )}
                        >
                          <span className="truncate">{sample.url}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {activeTab === "awareness" ? (
                <div className="mt-6 rounded-2xl border border-line-dark bg-brand-ink/65 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-lavender">
                      Simulated Checkup Score
                    </span>
                    <span className="font-heading text-lg font-bold text-brand-accent">
                      {readinessScore}%
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-lavender to-brand-accent transition-all duration-300"
                      style={{ width: `${readinessScore}%` }}
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-brand-muted">
                    Toggle habits inside the preview card to see how everyday
                    actions improve overall digital readiness.
                  </p>
                </div>
              ) : null}
            </div>

            {/* Right Interactive Concept Device Viewport */}
            <div className="min-w-0 lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-brand-lavender/25 bg-brand-ink/95 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
                {/* Simulated App Top Bar */}
                <div className="flex items-center justify-between border-b border-line-dark/80 bg-brand-surface/65 px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2">
                    <Sparkles
                      className="h-4 w-4 text-brand-accent"
                      aria-hidden="true"
                    />
                    <span className="font-heading text-xs font-semibold tracking-wide text-brand-text sm:text-sm">
                      NetraSecure AI
                    </span>
                  </div>
                  <span className="rounded-md border border-line-dark bg-brand-ink/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                    Simulated Preview
                  </span>
                </div>

                <div className="p-4 sm:p-6">
                  <AnimatePresence mode="wait">
                    {activeTab === "assistant" ? (
                      <m.div
                        key={`assistant-${currentScenario.id}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="space-y-4"
                      >
                        {/* User Message Bubble */}
                        <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm border border-brand-lavender/30 bg-brand-surface/80 p-3.5 sm:max-w-[85%]">
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-lavender">
                            You asked
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-brand-text sm:text-sm">
                            {currentScenario.question}
                          </p>
                        </div>

                        {/* Assistant Response Card */}
                        <div className="rounded-2xl rounded-tl-sm border border-brand-accent/35 bg-brand-accent/[0.08] p-4">
                          <div className="flex items-center gap-2">
                            <Bot
                              className="h-4 w-4 text-brand-accent"
                              aria-hidden="true"
                            />
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
                              Planned Assistant Guidance
                            </span>
                          </div>
                          <p className="mt-2 text-xs font-medium leading-relaxed text-brand-text sm:text-sm">
                            {currentScenario.summary}
                          </p>

                          <ul className="mt-3.5 space-y-2 border-t border-white/10 pt-3">
                            {currentScenario.steps.map((step, i) => (
                              <li
                                key={step}
                                className="flex items-start gap-2.5 text-xs leading-relaxed text-brand-muted sm:text-[13px]"
                              >
                                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-accent/20 font-mono text-[10px] font-bold text-brand-accent">
                                  {i + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </m.div>
                    ) : null}

                    {activeTab === "scanner" ? (
                      <m.div
                        key={`scanner-${currentUrl.id}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="space-y-4"
                      >
                        <div className="rounded-xl border border-line-dark bg-brand-surface/50 px-3.5 py-2.5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                            Inspected Sample Link
                          </p>
                          <p className="mt-1 break-all font-mono text-xs text-brand-text sm:text-sm">
                            {currentUrl.url}
                          </p>
                        </div>

                        {/* Risk Verdict Row */}
                        <div
                          className={cn(
                            "flex items-center justify-between gap-3 rounded-xl border px-4 py-3",
                            currentUrl.tone === "warning"
                              ? "border-brand-accent/45 bg-brand-accent/12 text-brand-accent"
                              : currentUrl.tone === "lavender"
                                ? "border-brand-lavender/45 bg-brand-lavender/12 text-brand-lavender"
                                : "border-emerald-400/35 bg-emerald-500/10 text-emerald-300",
                          )}
                        >
                          <div className="flex items-center gap-2.5">
                            {currentUrl.tone === "safe" ? (
                              <ShieldCheck className="h-4.5 w-4.5 shrink-0" />
                            ) : (
                              <ShieldAlert className="h-4.5 w-4.5 shrink-0" />
                            )}
                            <span className="text-xs font-semibold sm:text-sm">
                              {currentUrl.verdict}
                            </span>
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                            Informational
                          </span>
                        </div>

                        {/* Indicator Breakdown */}
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                          {currentUrl.checks.map((chk) => (
                            <div
                              key={chk.label}
                              className="rounded-xl border border-line-dark bg-brand-surface/40 p-3"
                            >
                              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-muted">
                                {chk.label}
                              </p>
                              <p
                                className={cn(
                                  "mt-1.5 flex items-start gap-1.5 text-xs font-medium",
                                  chk.flag
                                    ? "text-brand-accent"
                                    : "text-brand-text",
                                )}
                              >
                                {chk.flag ? (
                                  <AlertTriangle
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Lock
                                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-lavender"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>{chk.value}</span>
                              </p>
                            </div>
                          ))}
                        </div>

                        <p className="rounded-xl border border-line-dark/70 bg-brand-surface/30 p-3.5 text-xs leading-relaxed text-brand-muted sm:text-[13px]">
                          {currentUrl.advice}
                        </p>
                      </m.div>
                    ) : null}

                    {activeTab === "awareness" ? (
                      <m.div
                        key="awareness-panel"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2 pb-1">
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-lavender">
                            Interactive Hygiene Checklist
                          </span>
                          <span className="text-xs font-medium text-brand-text">
                            {completedCount} of {initialHabits.length} active
                          </span>
                        </div>

                        <ul className="space-y-2.5">
                          {initialHabits.map((habit) => {
                            const checked = habits[habit.id];
                            return (
                              <li key={habit.id}>
                                <button
                                  type="button"
                                  role="checkbox"
                                  aria-checked={checked}
                                  onClick={() => toggleHabit(habit.id)}
                                  className={cn(
                                    "flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                                    checked
                                      ? "border-brand-accent/40 bg-brand-accent/[0.07]"
                                      : "border-line-dark bg-brand-surface/35 hover:border-brand-lavender/40",
                                  )}
                                >
                                  <span
                                    aria-hidden="true"
                                    className={cn(
                                      "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                                      checked
                                        ? "border-brand-accent bg-brand-accent text-brand-ink"
                                        : "border-white/20 bg-brand-ink/70 text-transparent",
                                    )}
                                  >
                                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-xs font-semibold text-brand-text sm:text-sm">
                                      {habit.label}
                                    </p>
                                    <p className="mt-1 text-xs text-brand-muted">
                                      {habit.tip}
                                    </p>
                                  </div>
                                </button>
                              </li>
                            );
                          })}
                        </ul>

                        <div className="flex items-center gap-2 pt-1 text-xs text-brand-lavender">
                          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>
                            Designed to reinforce practical habits alongside AI
                            guidance.
                          </span>
                        </div>
                      </m.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}
