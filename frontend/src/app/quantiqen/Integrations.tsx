"use client";

import { useState } from "react";
import {
  Activity,
  Cloud,
  ShieldAlert,
  Fingerprint,
  ClipboardList,
  ArrowUpRight,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const integrations = [
  {
    icon: Activity,
    title: "SIEM & Log Pipelines",
    vendors: ["Splunk", "Elastic", "QRadar"],
    accent: "#9b8bbf",
  },
  {
    icon: Cloud,
    title: "Cloud Posture (AWS / GCP)",
    vendors: ["AWS", "GCP", "Azure"],
    accent: "#f47b35",
  },
  {
    icon: ShieldAlert,
    title: "Vulnerability Scanners",
    vendors: ["Qualys", "Tenable", "Rapid7"],
    accent: "#f47b35",
  },
  {
    icon: Fingerprint,
    title: "Identity Providers",
    vendors: ["Okta", "Azure AD", "Ping"],
    accent: "#9b8bbf",
  },
  {
    icon: ClipboardList,
    title: "Ticketing (Jira / ServiceNow)",
    vendors: ["Jira", "ServiceNow", "PagerDuty"],
    accent: "#f47b35",
  },
];

const SWIPE_THRESHOLD = 50;

export default function Integrations() {
  const [selected, setSelected] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);

  const goToItem = (index: number) => {
    const next = (index + integrations.length) % integrations.length;
    setDirection(next > selected ? 1 : -1);
    setSelected(next);
  };

  const activeItem = integrations[selected];
  const ActiveIcon = activeItem.icon;

  return (
    <section
      id="integrations"
      className="relative w-full pt-10 pb-20 md:pt-12 md:pb-24 overflow-hidden bg-[#171426] content-visibility-auto"
    >
      {/* Unbroken Grid Matching Rest of Page */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(155,139,191,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(155,139,191,0.035)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Centered Brand Ambient Glow */}
      <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[38rem] h-[22rem] bg-[#9b8bbf]/[0.055] rounded-full blur-[140px] pointer-events-none" />

      <div className="brand-container relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-10 md:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-3.5 rounded-full border border-white/10 bg-[#272238]/60 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f47b35]" />
            <span
              className="text-[11px] font-semibold text-[#f47b35] tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-jetbrains-mono, monospace)" }}
            >
              FITS YOUR STACK
            </span>
          </div>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[#f5f3f8] max-w-4xl mx-auto leading-tight">
            Works Alongside the Tools{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f47b35] to-[#9b8bbf]">
              You Already Run
            </span>
          </h2>

          <p className="mt-3 text-base md:text-lg text-[#b7b0c5] max-w-xl mx-auto">
            No rip-and-replace required. QUANTIQEN connects directly to your
            existing telemetry and ticketing workflows.
          </p>
        </motion.div>

        {/* MOBILE VIEW: Pill Selector + Open Swipeable Panel (< md) */}
        <div className="md:hidden">
          <div className="grid grid-cols-5 gap-1 rounded-full border border-white/10 bg-[#272238]/40 p-1 mb-6 backdrop-blur-md">
            {integrations.map((item, idx) => {
              const Icon = item.icon;
              const isCurrent = idx === selected;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => goToItem(idx)}
                  aria-label={item.title}
                  className={`relative py-2.5 px-1.5 rounded-full flex items-center justify-center transition-colors ${
                    isCurrent ? "text-[#171426]" : "text-[#b7b0c5]"
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="mobile-stack-tab"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 28,
                      }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: item.accent }}
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4" />
                </button>
              );
            })}
          </div>

          <div className="border-y border-white/10 py-6 touch-pan-y select-none overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeItem.title}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 45 : -45 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -45 : 45 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (
                    info.offset.x < -SWIPE_THRESHOLD ||
                    info.velocity.x < -300
                  ) {
                    goToItem(selected + 1);
                  } else if (
                    info.offset.x > SWIPE_THRESHOLD ||
                    info.velocity.x > 300
                  ) {
                    goToItem(selected - 1);
                  }
                }}
                className="cursor-grab active:cursor-grabbing"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center border"
                    style={{
                      backgroundColor: `${activeItem.accent}18`,
                      borderColor: `${activeItem.accent}55`,
                      color: activeItem.accent,
                    }}
                  >
                    <ActiveIcon className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#f5f3f8]">
                    {activeItem.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2 pl-1">
                  {activeItem.vendors.map((vendor) => (
                    <span
                      key={vendor}
                      className="font-mono text-xs px-2.5 py-1 rounded-full border border-white/10 text-[#f5f3f8]/90"
                    >
                      {vendor}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              {integrations.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => goToItem(idx)}
                  aria-label={`Show ${item.title}`}
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: idx === selected ? "28px" : "8px",
                    backgroundColor:
                      idx === selected
                        ? item.accent
                        : "rgba(183, 176, 197, 0.3)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* DESKTOP VIEW: Open 5-Column Hairline-Divided Stack Strip (md+) */}
        <div className="hidden md:grid md:grid-cols-3 lg:grid-cols-5 border-y border-white/10 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {integrations.map((item, idx) => {
            const Icon = item.icon;
            const isActive = selected === idx;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.08 }}
                transition={{ delay: idx * 0.06, duration: 0.4 }}
                onMouseEnter={() => setSelected(idx)}
                onClick={() => setSelected(idx)}
                className={`group relative py-7 px-5 first:pl-2 last:pr-2 flex flex-col justify-between cursor-pointer transition-colors duration-300 ${
                  isActive ? "bg-white/[0.025]" : "hover:bg-white/[0.015]"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="integrations-active-bar"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                    className="absolute top-0 left-0 right-0 h-[2px]"
                    style={{
                      background: `linear-gradient(90deg, ${item.accent}, #9b8bbf)`,
                    }}
                  />
                )}

                <div>
                  <div className="mb-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center border transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: isActive
                          ? `${item.accent}18`
                          : "transparent",
                        borderColor: isActive
                          ? `${item.accent}65`
                          : "rgba(255, 255, 255, 0.12)",
                        color: item.accent,
                      }}
                    >
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                  </div>

                  <h3 className="font-heading text-sm lg:text-base font-bold text-[#f5f3f8] mb-4 leading-snug">
                    {item.title}
                  </h3>
                </div>

                {/* Minimal Inline Vendor Tags */}
                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[#b7b0c5]">
                  {item.vendors.map((vendor, vIdx) => (
                    <span
                      key={vendor}
                      className="inline-flex items-center gap-2 transition-colors group-hover:text-[#f5f3f8]"
                    >
                      {vendor}
                      {vIdx < item.vendors.length - 1 ? (
                        <span className="text-white/25" aria-hidden="true">
                          ·
                        </span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Open Bottom SDI Layer Callout Line (No heavy box) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-3 px-1"
        >
          <div className="flex items-center gap-3 text-center sm:text-left">
            <Layers className="hidden sm:block w-4 h-4 text-[#f47b35] shrink-0" />
            <p className="text-xs sm:text-sm text-[#b7b0c5]">
              <span className="font-semibold text-[#f5f3f8]">
                API-First Architecture:
              </span>{" "}
              Connect via REST webhooks or scheduled connectors without changing
              existing agent deployments.
            </p>
          </div>

          <a
            href="#pricing"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#f47b35] hover:underline shrink-0"
          >
            <span>Explore Security API</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}