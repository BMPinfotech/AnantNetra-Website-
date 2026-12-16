"use client";

import { useState, useEffect } from "react";
import { ChevronDown, HelpCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useContactModal } from "@/components/common/ContactModal";

const faqs = [
  {
    q: "What is Security Decision Infrastructure (SDI)?",
    a: "Security Decision Infrastructure (SDI) is a decision layer that connects technical security signals with business context. Instead of stopping at raw alerts or severity labels, SDI helps organisations understand what is at risk, evaluate business impact, prioritise what matters most, and decide what action to take next with clear reasoning.",
  },
  {
    q: "How is QUANTIQEN different from a SIEM?",
    a: "A SIEM collects, aggregates, and stores logs and security alerts across your environment. QUANTIQEN sits on top of that signal stream as a decision layer—evaluating findings against business context, calculating consistent risk priorities, and providing explainable recommendations so teams know which issues matter most and why.",
  },
  {
    q: "Does QUANTIQEN replace existing security tools?",
    a: "No. QUANTIQEN is not a replacement for your SIEM, EDR, XDR, firewall, vulnerability scanners, or antivirus. It sits alongside the security and ticketing tools you already run, turning their findings into structured, prioritised decisions without requiring a rip-and-replace.",
  },
  {
    q: "What types of security findings can QUANTIQEN assess?",
    a: "QUANTIQEN can assess security alerts, exposure signals, and findings across your applications, assets, identities, cloud configurations, vulnerability scanners, and log pipelines—enriching them with business context to evaluate overall impact.",
  },
  {
    q: "Does QUANTIQEN provide API access?",
    a: "Yes. QUANTIQEN provides API key access starting with the Signal plan, with expanded monthly API request allowances and full API access available in higher tiers (Command and Decision), as well as custom enterprise access discussed with our team.",
  },
  {
    q: "Is a dashboard available?",
    a: "Yes, dashboard access is available depending on the plan. Command includes limited dashboard access (up to 20) along with overview and security reports, while Decision includes full access to the advanced security dashboard and centralised asset visibility. Entry tiers (Signal and Context) focus on API access, protection logs, and risk scoring without full dashboard access.",
  },
  {
    q: "How does QUANTIQEN prioritise security risks?",
    a: "QUANTIQEN combines technical security findings with live threat intelligence and business context to compute a deterministic Business Impact Score—meaning the same inputs consistently produce the same priority—paired with plain-language reasoning explaining why an issue ranks high and what to address next.",
  },
  {
    q: "Is QUANTIQEN available for pilot access?",
    a: "Yes. Organisations can discuss pilot options, usage requirements, and access tiers directly with our team through the Request Access, Discuss Access & Pricing, or Talk to the team options on this page.",
  },
  {
    q: "How can an organisation request a demonstration?",
    a: "Click Request a Demo in the hero section or Request Access / Talk to the team on this page to open our inquiry form and share your organisation's requirements. Our team will follow up to schedule a walkthrough tailored to your workflow.",
  },
];

export default function FaqSectionQ() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openContactModal } = useContactModal();

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("faq") !== "open") {
      return;
    }

    const timerId = window.setTimeout(() => setIsModalOpen(true), 0);
    return () => window.clearTimeout(timerId);
  }, []);

  // Close popup on Escape key and lock background scroll while open
  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  return (
    <>
      {/* Fixed Right-Middle Floating FAQ Trigger */}
      <motion.button
        type="button"
        onClick={() => setIsModalOpen(true)}
        aria-label="Open Frequently Asked Questions"
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.96 }}
        className="fixed right-0 top-3/4 -translate-y-1/2 z-40 flex items-center gap-2 rounded-l-xl border border-r-0 border-brand-accent/40 bg-brand-surface/90 backdrop-blur-md px-3.5 py-3 text-brand-accent shadow-[0_0_25px_rgba(244,123,53,0.18)] hover:bg-secondary hover:border-brand-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
      >
        <HelpCircle className="w-5 h-5 shrink-0" />
        <span className="font-mono text-xs font-semibold tracking-wider uppercase">
          FAQ
        </span>
      </motion.button>

      {/* FAQ Popup Modal with Framer Motion */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            key="faq-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brand-ink/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="faq-modal-title"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              key="faq-modal-card"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative w-full max-w-3xl max-h-[85vh] flex flex-col rounded-2xl border border-line-dark bg-brand-ink shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Brand Accent Radial Glow */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(244,123,53,0.12)_0%,transparent_70%)]" />

              {/* Modal Header */}
              <div className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-line-dark bg-brand-surface/40">
                <div>
                  <span className="font-mono text-[11px] font-semibold text-brand-accent tracking-[0.2em] block mb-1">
                    FAQ
                  </span>
                  <h2
                    id="faq-modal-title"
                    className="font-heading text-xl sm:text-2xl font-bold text-brand-text"
                  >
                    Common questions about{" "}
                    <span className="text-brand-accent">QUANTIQEN</span>
                  </h2>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ rotate: 90, scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close FAQ popup"
                  className="p-2 rounded-lg text-brand-muted hover:text-brand-text hover:bg-secondary/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Scrollable Body */}
              <div className="relative z-10 overflow-y-auto p-6 space-y-6">
                {/* Accordion List */}
                <div className="space-y-3">
                  {faqs.map((faq, idx) => {
                    const isOpen = openIndex === idx;
                    return (
                      <motion.div
                        key={faq.q}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.04, duration: 0.25 }}
                        className={`rounded-xl border transition-colors overflow-hidden ${
                          isOpen
                            ? "border-brand-accent/40 bg-brand-surface"
                            : "border-line-dark bg-brand-surface/50 hover:bg-brand-surface/80"
                        }`}
                      >
                        <button
                          type="button"
                          className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/60"
                          aria-expanded={isOpen}
                          onClick={() => setOpenIndex(isOpen ? null : idx)}
                        >
                          <span className="font-heading font-medium text-sm sm:text-base">
                            {faq.q}
                          </span>
                          <motion.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.22, ease: "easeInOut" }}
                            className="shrink-0 text-brand-accent"
                          >
                            <ChevronDown className="w-5 h-5" />
                          </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              key="content"
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: 0.24,
                                ease: [0.04, 0.62, 0.23, 0.98],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 pb-5 text-brand-muted text-sm leading-relaxed border-t border-line-dark pt-4">
                                {faq.a}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>

                {/* CTA Banner inside Popup */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.3 }}
                  className="rounded-xl border border-brand-lavender/20 bg-brand-surface p-6 text-center relative overflow-hidden"
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(155,139,191,0.12),transparent_65%)]" />
                  <div className="relative z-10">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-brand-text mb-2">
                      Ready to talk about{" "}
                      <span className="text-brand-accent">QUANTIQEN</span>?
                    </h3>
                    <p className="text-brand-muted text-sm max-w-xl mx-auto mb-5">
                      Request a demo or speak with our team about your security decision challenges.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={() => {
                            setIsModalOpen(false);
                            requestAnimationFrame(() => openContactModal("sales"));
                          }}
                          className="block w-full cursor-pointer sm:w-auto px-5 py-2.5 text-sm font-bold rounded-lg bg-brand-accent text-brand-ink hover:brightness-110 transition-all"
                        >
                          Request a Demo
                        </button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={() => {
                            setIsModalOpen(false);
                            requestAnimationFrame(() => openContactModal());
                          }}
                          className="block w-full cursor-pointer sm:w-auto px-5 py-2.5 text-sm font-semibold rounded-lg border border-brand-lavender/30 text-brand-text hover:border-brand-accent hover:text-brand-accent transition-colors"
                        >
                          Talk to the Team
                        </button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}