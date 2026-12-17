"use client";

import type { ReactNode } from "react";
import { m, useReducedMotion } from "framer-motion";

import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  align?: "left" | "center";
  className?: string;
  disableAnimation?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  align = "left",
  className,
  disableAnimation = false,
}: PageHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = !disableAnimation && !prefersReducedMotion;

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-line-dark bg-brand-ink py-16 text-brand-text md:py-20",
        className,
      )}
    >
      <div className="brand-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <m.div
        aria-hidden="true"
        animate={
          shouldAnimate
            ? { scale: [1, 1.06, 1], opacity: [0.6, 0.8, 0.6] }
            : undefined
        }
        transition={
          shouldAnimate
            ? { duration: 7, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
        className="brand-glow pointer-events-none absolute -right-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 opacity-70"
      />

      <div
        className={cn(
          "brand-container relative z-10",
          align === "center" && "text-center",
        )}
      >
        {eyebrow ? (
          <m.span
            initial={shouldAnimate ? { opacity: 0, y: 10 } : false}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
            transition={
              shouldAnimate
                ? { duration: 0.45, ease: EASE_OUT_EXPO }
                : undefined
            }
            className="brand-eyebrow mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-brand-accent"
          >
            {eyebrow}
          </m.span>
        ) : null}

        <m.h1
          initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
          animate={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
          transition={
            shouldAnimate
              ? { duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }
              : undefined
          }
          className="brand-display max-w-4xl"
        >
          {title}
        </m.h1>

        {description ? (
          <m.p
            initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
            transition={
              shouldAnimate
                ? { duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }
                : undefined
            }
            className="brand-prose mt-5 max-w-prose text-base md:text-lg"
          >
            {description}
          </m.p>
        ) : null}

        {children ? (
          <m.div
            initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
            animate={shouldAnimate ? { opacity: 1, y: 0 } : undefined}
            transition={
              shouldAnimate
                ? { duration: 0.5, delay: 0.22, ease: EASE_OUT_EXPO }
                : undefined
            }
            className="mt-8"
          >
            {children}
          </m.div>
        ) : null}
      </div>
    </section>
  );
}
