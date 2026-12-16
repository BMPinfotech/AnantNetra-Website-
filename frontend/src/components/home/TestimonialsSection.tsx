"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";

import { Section } from "@/components/brand/Section";
import { SectionHeader } from "@/components/brand/SectionHeader";
import {
  EASE_OUT_EXPO,
  MotionReveal,
} from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const AUTO_SCROLL_INTERVAL_MS = 5000;

const testimonials = [
  {
    quote:
      "Anantnetra Technologies has proper expertise in AI automation with strong industry experience and an excellent foundation in the tech stack. We are proud to partner with Anantnetra Technologies and look forward to continued collaboration.",
    name: "Dr. Yili Qin",
    designation: "Ph.D. in AI & Robotics",
    src: "/images/testimonials/testimonial-1.webp",
  },
  {
    quote:
      "We found Anantnetra Technologies’ cyber audit experience to be outstanding. Their cybersecurity team demonstrated great knowledge and expertise, delivering a detailed and high-quality audit report in minimal time. We truly appreciate their professionalism and efficiency.",
    name: "Alex S.",
    designation: "Project Manager, Cover",
    src: "/images/testimonials/testimonial-2.webp",
  },
];

export function AnimatedTestimonialsDemo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [spotlight, setSpotlight] = useState<{
    x: number;
    y: number;
    visible: boolean;
  }>({ x: 50, y: 50, visible: false });

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, AUTO_SCROLL_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = testimonials[activeIndex] ?? testimonials[0];

  return (
    <Section
      id="testimonials"
      tone="transparent"
      className="relative overflow-hidden !py-8 sm:!py-10"
    >
      <MotionReveal>
        <SectionHeader
          eyebrow="Work That Speaks For Itself"
          title="Ideas are important. What matters is what you build with them."
          description="Our work spans AI applications, cybersecurity initiatives, software development and technology research — built with clear decisions and genuine client collaboration."
        />
      </MotionReveal>

      <MotionReveal delay={0.06} className="mx-auto mt-6 sm:mt-8 max-w-4xl">
        <div
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setIsPaused(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") {
              setIsPaused(false);
              setSpotlight((prev) => ({ ...prev, visible: false }));
            }
          }}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            setSpotlight({ x, y, visible: true });
          }}
          className="group/stage relative overflow-hidden rounded-2xl border border-line-dark bg-gradient-to-br from-brand-surface/45 via-brand-surface/20 to-brand-ink/80 p-4 backdrop-blur-md transition-all duration-300 hover:border-brand-accent/40 hover:shadow-[0_20px_50px_-20px_rgba(244,123,53,0.18)] sm:rounded-3xl sm:p-7 md:p-8"
        >
          {/* Interactive Cursor Spotlight */}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 hidden md:block transition-opacity duration-300",
              spotlight.visible ? "opacity-100" : "opacity-0",
            )}
            style={{
              background: `radial-gradient(380px circle at ${spotlight.x}% ${spotlight.y}%, rgba(244, 123, 53, 0.11), rgba(155, 139, 191, 0.05) 45%, transparent 75%)`,
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/40 to-transparent transition-opacity duration-300 group-hover/stage:via-brand-accent/80"
          />

          <div className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-12 md:items-start md:gap-7">
            {/* Left: Interactive Hover/Click Author Switcher (2-col grid on mobile, vertical list on md+) */}
            <div
              role="tablist"
              aria-label="Client testimonials"
              className="grid grid-cols-2 gap-2 md:col-span-4 md:flex md:flex-col md:gap-2 md:border-r md:border-line-dark/70 md:pr-6"
            >
              {testimonials.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "group/tab relative flex min-w-0 items-center gap-2.5 rounded-xl border p-2.5 text-left transition-all duration-200 md:border-0 md:border-l-2 md:py-2.5 md:pl-4 md:pr-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                      isSelected
                        ? "border-brand-accent/60 bg-white/[0.05] text-brand-text md:border-brand-accent"
                        : "border-line-dark/60 bg-white/[0.015] text-brand-muted hover:border-brand-accent/40 hover:bg-white/[0.03] hover:text-brand-text md:border-transparent md:bg-transparent md:hover:translate-x-0.5",
                    )}
                  >
                    <div
                      className={cn(
                        "relative h-8 w-8 shrink-0 overflow-hidden rounded-full border transition-all duration-200 group-hover/tab:scale-105 group-hover/tab:border-brand-accent sm:h-10 sm:w-10",
                        isSelected ? "border-brand-accent" : "border-line-dark",
                      )}
                    >
                      <Image
                        src={item.src}
                        alt={item.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block truncate font-heading text-xs font-semibold sm:text-sm">
                        {item.name}
                      </span>
                      <span className="block truncate text-[10px] text-brand-muted sm:text-[11px]">
                        {item.designation}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Auto-Scrolling Editorial Quote Stage */}
            <div className="flex flex-col justify-between md:col-span-8 md:pl-4">
              <AnimatePresence mode="wait">
                <m.blockquote
                  key={current.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="block font-heading text-3xl leading-none text-brand-accent/70 select-none transition-transform duration-300 group-hover/stage:scale-105 group-hover/stage:text-brand-accent sm:text-4xl"
                  >
                    &ldquo;
                  </span>
                  <p className="mt-1.5 font-heading text-[15px] font-normal leading-relaxed text-brand-text sm:mt-2 sm:text-lg md:text-[1.35rem]">
                    {current.quote}
                  </p>

                  <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line-dark/60 pt-3.5 sm:mt-6 sm:pt-4">
                    <div>
                      <p className="font-heading text-sm font-semibold text-brand-text">
                        {current.name}
                      </p>
                      <p className="text-xs text-brand-muted">
                        {current.designation}
                      </p>
                    </div>

                    {/* Subtle Auto-Scroll Progress Indicators */}
                    <div
                      className="flex items-center gap-1.5"
                      aria-label="Testimonial progress"
                    >
                      {testimonials.map((item, idx) => {
                        const isSelected = idx === activeIndex;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`View quote from ${item.name}`}
                            className={cn(
                              "h-1.5 overflow-hidden rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                              isSelected
                                ? "w-8 bg-line-dark"
                                : "w-2 bg-line-dark hover:bg-brand-muted/60",
                            )}
                          >
                            {isSelected ? (
                              <m.span
                                key={`${activeIndex}-${isPaused ? "paused" : "running"}`}
                                initial={{ scaleX: isPaused ? 1 : 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                  duration: isPaused
                                    ? 0
                                    : AUTO_SCROLL_INTERVAL_MS / 1000,
                                  ease: "linear",
                                }}
                                style={{ transformOrigin: "left" }}
                                className="block h-full w-full rounded-full bg-brand-accent"
                              />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </footer>
                </m.blockquote>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </MotionReveal>
    </Section>
  );
}
