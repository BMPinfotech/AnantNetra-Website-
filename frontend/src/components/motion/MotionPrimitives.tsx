"use client";

import { useRef, type ReactNode } from "react";
import { m, useReducedMotion, useScroll, useTransform, type HTMLMotionProps } from "framer-motion";

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
} as const;

export const VIEWPORT_BIDIRECTIONAL = {
  once: false,
  amount: 0.08,
} as const;

type MotionRevealProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  disableAnimation?: boolean;
};

export function MotionReveal({
  children,
  delay = 0,
  x = 0,
  y = 20,
  duration = 0.55,
  once = false,
  disableAnimation = false,
  className,
  ...props
}: MotionRevealProps) {
  return (
    <m.div
      initial={disableAnimation ? false : { opacity: 0, x, y }}
      whileInView={
        disableAnimation ? undefined : { opacity: 1, x: 0, y: 0 }
      }
      viewport={disableAnimation ? undefined : once ? VIEWPORT_ONCE : VIEWPORT_BIDIRECTIONAL}
      transition={
        disableAnimation
          ? undefined
          : { duration, delay, ease: EASE_OUT_EXPO }
      }
      className={className}
      {...props}
    >
      {children}
    </m.div>
  );
}

const staggerContainerVariants = {
  hidden: {},
  visible: (stagger = 0.08) => ({
    transition: {
      staggerChildren: stagger,
    },
  }),
};

const staggerItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_OUT_EXPO,
    },
  },
};

export function MotionStaggerGrid({
  children,
  className,
  stagger = 0.08,
  once = false,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  once?: boolean;
}) {
  return (
    <m.div
      variants={staggerContainerVariants}
      custom={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={once ? VIEWPORT_ONCE : VIEWPORT_BIDIRECTIONAL}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function MotionStaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <m.div variants={staggerItemVariants} className={className}>
      {children}
    </m.div>
  );
}

export function MotionPulseDot({ className }: { className?: string }) {
  return (
    <m.span
      aria-hidden="true"
      className={className}
      animate={{ scale: [1, 1.85, 1], opacity: [0.85, 0.2, 0.85] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export function MotionHoverLift({
  children,
  className,
  y = -4,
  ...props
}: HTMLMotionProps<"div"> & { children: ReactNode; y?: number }) {
  return (
    <m.div
      whileHover={{ y }}
      transition={{ type: "spring", stiffness: 360, damping: 26 }}
      className={className}
      {...props}
    >
      {children}
    </m.div>
  );
}

export function MotionFloat({
  children,
  className,
  distance = 5,
  duration = 4,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
}) {
  return (
    <m.div
      animate={{ y: [0, -distance, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function MotionScrollParallax({
  children,
  className,
  offsetY = 24,
  scaleRange = [0.97, 1, 0.97],
}: {
  children: ReactNode;
  className?: string;
  offsetY?: number;
  scaleRange?: [number, number, number];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [offsetY, 0, -offsetY]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], scaleRange);

  return (
    <div ref={ref} className={className}>
      <m.div style={prefersReducedMotion ? undefined : { y, scale }}>
        {children}
      </m.div>
    </div>
  );
}
