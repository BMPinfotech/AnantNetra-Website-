"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, HelpCircle, X } from "lucide-react";

import { useContactModal } from "@/components/common/ContactModal";

export type FloatingFaqItem = {
  question: string;
  answer: string;
};

type FloatingFaqModalProps = {
  subjectName: string;
  faqs: readonly FloatingFaqItem[];
  ctaHeadingPrefix?: string;
  ctaDescription: string;
  primaryCtaLabel: string;
  onPrimaryCtaClick: () => void;
  secondaryCtaLabel?: string;
  onSecondaryCtaClick?: () => void;
};

export function FloatingFaqModal({
  subjectName,
  faqs,
  ctaHeadingPrefix = "Ready to talk about",
  ctaDescription,
  primaryCtaLabel,
  onPrimaryCtaClick,
  secondaryCtaLabel = "Talk to the Team",
  onSecondaryCtaClick,
}: FloatingFaqModalProps) {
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
      {/* Fixed Right-Middle Floating FAQ Trigger (matching QUANTIQEN) */}
      <m.button
        type="button"
        onClick={() => setIsModalOpen(true)}
        aria-label={`Open ${subjectName} Frequently Asked Questions`}
        initial={{ opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        whileHover={{ x: -4 }}
        whileTap={{ scale: 0.96 }}
        className="fixed right-0 top-3/4 -translate-y-1/2 z-40 flex cursor-pointer items-center gap-2 rounded-l-xl border border-r-0 border-brand-accent/40 bg-brand-surface/90 backdrop-blur-md px-3.5 py-3 text-brand-accent shadow-[0_0_25px_rgba(244,123,53,0.18)] hover:bg-secondary hover:border-brand-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
      >
        <HelpCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="font-mono text-xs font-semibold tracking-wider uppercase">
          FAQ
        </span>
      </m.button>

      {/* FAQ Popup Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <m.div
            key="floating-faq-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brand-ink/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="floating-faq-modal-title"
            data-lenis-prevent
            onClick={() => setIsModalOpen(false)}
          >
            <m.div
              key="floating-faq-modal-card"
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
                    id="floating-faq-modal-title"
                    className="font-heading text-xl sm:text-2xl font-bold text-brand-text"
                  >
                    Common questions about{" "}
                    <span className="text-brand-accent">{subjectName}</span>
                  </h2>
                </div>
                <m.button
                  type="button"
                  whileHover={{ rotate: 90, scale: 1.05 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close FAQ popup"
                  className="p-2 cursor-pointer rounded-lg text-brand-muted hover:text-brand-text hover:bg-secondary/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </m.button>
              </div>

              {/* Scrollable Body */}
              <div className="relative z-10 overflow-y-auto p-6 space-y-6">
                <div className="space-y-3">
                  {faqs.map((faq, idx) => {
                    const isOpen = openIndex === idx;
                    return (
                      <m.div
                        key={faq.question}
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
                          className="w-full cursor-pointer flex items-center justify-between gap-4 px-5 py-4 text-left text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/60"
                          aria-expanded={isOpen}
                          onClick={() => setOpenIndex(isOpen ? null : idx)}
                        >
                          <span className="font-heading font-medium text-sm sm:text-base">
                            {faq.question}
                          </span>
                          <m.span
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.22, ease: "easeInOut" }}
                            className="shrink-0 text-brand-accent"
                            aria-hidden="true"
                          >
                            <ChevronDown className="w-5 h-5" />
                          </m.span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <m.div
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
                                {faq.answer}
                              </div>
                            </m.div>
                          )}
                        </AnimatePresence>
                      </m.div>
                    );
                  })}
                </div>

                {/* CTA Banner inside Popup */}
                <m.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.3 }}
                  className="rounded-xl border border-brand-lavender/20 bg-brand-surface p-6 text-center relative overflow-hidden"
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(155,139,191,0.12),transparent_65%)]" />
                  <div className="relative z-10">
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-brand-text mb-2">
                      {ctaHeadingPrefix}{" "}
                      <span className="text-brand-accent">{subjectName}</span>?
                    </h3>
                    <p className="text-brand-muted text-sm max-w-xl mx-auto mb-5">
                      {ctaDescription}
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                      <m.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full sm:w-auto"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setIsModalOpen(false);
                            requestAnimationFrame(onPrimaryCtaClick);
                          }}
                          className="block w-full cursor-pointer sm:w-auto px-5 py-2.5 text-sm font-bold rounded-lg bg-brand-accent text-brand-ink hover:brightness-110 transition-all"
                        >
                          {primaryCtaLabel}
                        </button>
                      </m.div>
                      <m.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full sm:w-auto"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setIsModalOpen(false);
                            requestAnimationFrame(() => {
                              if (onSecondaryCtaClick) {
                                onSecondaryCtaClick();
                              } else {
                                openContactModal();
                              }
                            });
                          }}
                          className="block w-full cursor-pointer sm:w-auto px-5 py-2.5 text-sm font-semibold rounded-lg border border-brand-lavender/30 text-brand-text hover:border-brand-accent hover:text-brand-accent transition-colors"
                        >
                          {secondaryCtaLabel}
                        </button>
                      </m.div>
                    </div>
                  </div>
                </m.div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
