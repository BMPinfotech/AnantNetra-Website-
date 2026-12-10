"use client";

import { useState } from "react";
import {
  Activity,
  AlertTriangle,
  Cpu,
  Zap,
  Shield,
  ShieldCheck,
  Terminal,
  ArrowRight,
  Clock,
  Server,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const alerts = [
  {
    id: "CVE-2025-3184",
    source: "Vuln Scanner",
    icon: ShieldCheck,
    asset: "Payments-gw-03",
    score: 87,
    window: "24 Hours",
    reason: "Public-facing payment gateway with active exploit telemetry.",
    accent: "#f47b35",
  },
  {
    id: "EPSS 0.61",
    source: "Threat Intel",
    icon: Activity,
    asset: "Auth-edge-01",
    score: 79,
    window: "48 Hours",
    reason: "High 30-day exploitation probability on identity perimeter.",
    accent: "#f47b35",
  },
  {
    id: "login-anomaly",
    source: "IAM Telemetry",
    icon: Terminal,
    asset: "Admin-bastion-02",
    score: 74,
    window: "48 Hours",
    reason: "Off-hours privileged token reuse from unrecognized ASN.",
    accent: "#9b8bbf",
  },
  {
    id: "KEV-Listed",
    source: "CISA Feed",
    icon: Shield,
    asset: "Core-api-prod",
    score: 92,
    window: "12 Hours",
    reason: "Confirmed active exploitation in the wild on tier-1 service.",
    accent: "#f47b35",
  },
  {
    id: "cert-expiry",
    source: "TLS Monitor",
    icon: AlertTriangle,
    asset: "Webhook-relay-04",
    score: 54,
    window: "7 Days",
    reason: "Intermediate certificate nearing expiration; low immediate risk.",
    accent: "#9b8bbf",
  },
];

export default function SignalIntakeEngine() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const activeAlert = alerts[selectedIdx];

  return (
    <section className="relative w-full py-14 md:py-20 overflow-hidden bg-[#171426] content-visibility-auto">
      {/* Unbroken Grid Matching Rest of Page */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="brand-container relative z-10">
        {/* Main 3-Column Interactive Architecture */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Column 1: Interactive Signal Queue (4 cols) */}
          <div className="lg:col-span-4 flex flex-col rounded-2xl border border-white/10 bg-[#272238]/75 backdrop-blur-xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#9b8bbf]" />
                <span className="font-mono text-[11px] font-semibold text-[#b7b0c5] tracking-[0.14em] uppercase">
                  Raw Signal Intake
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#171426]/80 border border-white/10 font-mono text-[10px] text-[#f5f3f8]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#f47b35]" />
                5 Live Signals
              </span>
            </div>

            <p className="text-xs text-[#b7b0c5]/80 mb-3">
              Select any incoming signal to inspect its computed decision record:
            </p>

            <div className="space-y-2 flex-1">
              {alerts.map((alert, idx) => {
                const Icon = alert.icon;
                const isSelected = idx === selectedIdx;

                return (
                  <button
                    key={alert.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-all duration-200 ${
                      isSelected
                        ? "border-[#f47b35]/60 bg-[#171426] shadow-[0_6px_20px_rgba(244,123,53,0.14)]"
                        : "border-white/5 bg-[#171426]/45 hover:bg-[#171426]/80 hover:border-white/15"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon
                        className="w-4 h-4 shrink-0 transition-colors"
                        style={{
                          color: isSelected ? "#f47b35" : "#9b8bbf",
                        }}
                      />
                      <div className="min-w-0">
                        <span className="block font-mono text-xs font-semibold text-[#f5f3f8] truncate">
                          {alert.id}
                        </span>
                        <span className="block text-[11px] text-[#b7b0c5]/75 truncate">
                          {alert.source}
                        </span>
                      </div>
                    </div>

                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? "text-[#f47b35] translate-x-0.5"
                          : "text-[#b7b0c5]/30"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2: SDI Deterministic Engine (4 cols) */}
          <div className="lg:col-span-4 relative flex flex-col justify-between rounded-2xl border border-[#f47b35]/35 bg-[#272238]/90 backdrop-blur-xl p-6 sm:p-7 overflow-hidden">
            {/* Subtle top bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#9b8bbf] via-[#f47b35] to-[#9b8bbf]" />

            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold text-[#f47b35] tracking-[0.16em] uppercase">
                Deterministic Engine
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#f47b35]/15 text-[#f47b35] border border-[#f47b35]/30">
                Zero Drift
              </span>
            </div>

            {/* Clean Hardware-Style Processor Module */}
            <div className="my-8 flex flex-col items-center justify-center">
              <div className="relative w-32 h-32 rounded-2xl border border-white/15 bg-[#171426] flex flex-col items-center justify-center shadow-inner">
                {/* Inner micro-grid */}
                <div className="absolute inset-2 rounded-xl border border-[#9b8bbf]/20 bg-[linear-gradient(rgba(155,139,191,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.06)_1px,transparent_1px)] bg-[size:8px_8px]" />

                <Cpu className="relative z-10 w-8 h-8 text-[#f47b35] mb-1.5" />
                <span className="relative z-10 font-mono text-[10px] font-bold tracking-[0.2em] text-[#f5f3f8]">
                  SDI CORE
                </span>
              </div>

              {/* Pipeline Flow Indicators */}
              <div className="mt-5 flex items-center gap-2 font-mono text-[11px] text-[#b7b0c5]">
                <span className="px-2 py-0.5 rounded bg-[#171426]/80 border border-white/10">
                  Context
                </span>
                <ArrowRight className="w-3 h-3 text-[#f47b35]" />
                <span className="px-2 py-0.5 rounded bg-[#171426]/80 border border-white/10">
                  BIS Formula
                </span>
                <ArrowRight className="w-3 h-3 text-[#f47b35]" />
                <span className="px-2 py-0.5 rounded bg-[#171426]/80 border border-white/10">
                  Record
                </span>
              </div>
            </div>

            <p className="text-xs text-[#b7b0c5] text-center leading-relaxed border-t border-white/10 pt-4">
              Evaluates <span className="text-[#f5f3f8] font-mono">{activeAlert.id}</span> against asset criticality and live exploit intelligence.
            </p>
          </div>

          {/* Column 3: Auditable Decision Record (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#272238]/75 backdrop-blur-xl p-5 sm:p-6">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#f47b35]" />
                <span className="font-mono text-[11px] font-semibold text-[#b7b0c5] tracking-[0.14em] uppercase">
                  Auditable Decision Record
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeAlert.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex-1 flex flex-col justify-between space-y-4"
              >
                {/* BIS Score Readout */}
                <div className="rounded-xl border border-white/10 bg-[#171426]/85 p-4 text-center">
                  <span className="font-mono text-[10px] font-semibold text-[#b7b0c5] tracking-[0.18em] uppercase block mb-1">
                    Business Impact Score (BIS)
                  </span>
                  <div className="flex items-baseline justify-center gap-1.5">
                    <span
                      className="font-mono text-5xl font-bold leading-none"
                      style={{ color: activeAlert.accent }}
                    >
                      {activeAlert.score}
                    </span>
                    <span className="font-mono text-base font-semibold text-[#b7b0c5]/60">
                      / 100
                    </span>
                  </div>
                </div>

                {/* Asset & SLA Window */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-[#171426]/70 p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#b7b0c5] uppercase mb-1">
                      <Server className="w-3 h-3 text-[#9b8bbf]" />
                      <span>Asset</span>
                    </div>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#f5f3f8] block truncate">
                      {activeAlert.asset}
                    </span>
                  </div>

                  <div className="rounded-xl border border-[#f47b35]/35 bg-[#f47b35]/10 p-3.5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#f47b35] uppercase mb-1">
                      <Clock className="w-3 h-3" />
                      <span>Patch Window</span>
                    </div>
                    <span className="font-mono text-xs sm:text-sm font-bold text-[#f5f3f8] block">
                      {activeAlert.window}
                    </span>
                  </div>
                </div>

                {/* Plain-Language Rationale */}
                <div className="rounded-xl border border-white/10 bg-[#171426]/60 p-3.5">
                  <span className="font-mono text-[10px] text-[#9b8bbf] uppercase tracking-wider block mb-1">
                    Decision Rationale
                  </span>
                  <p className="text-xs text-[#b7b0c5] leading-relaxed">
                    {activeAlert.reason}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}