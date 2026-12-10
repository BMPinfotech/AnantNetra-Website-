"use client";

import { useEffect, useState } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], input, select, textarea, summary';

/**
 * Global GPU-accelerated ambient cursor glow rendered on fine-pointer desktop
 * devices. Uses Framer Motion springs without triggering React re-renders on move.
 */
export function GlobalCursorGlow() {
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-500);
  const rawY = useMotionValue(-500);
  const rawOpacity = useMotionValue(0);
  const rawScale = useMotionValue(1);

  const x = useSpring(rawX, { stiffness: 320, damping: 32, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 320, damping: 32, mass: 0.35 });
  const opacity = useSpring(rawOpacity, { stiffness: 220, damping: 28 });
  const scale = useSpring(rawScale, { stiffness: 260, damping: 26 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncEnabled = () => {
      const next = finePointer.matches && !reducedMotion.matches;
      setEnabled(next);
      if (!next) {
        rawOpacity.set(0);
      }
    };

    syncEnabled();
    finePointer.addEventListener("change", syncEnabled);
    reducedMotion.addEventListener("change", syncEnabled);

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") {
        return;
      }
      rawX.set(event.clientX);
      rawY.set(event.clientY);

      const target = event.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      rawOpacity.set(isInteractive ? 1 : 0.72);
      rawScale.set(isInteractive ? 1.18 : 1);
    };

    const handleMouseLeave = () => {
      rawOpacity.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      finePointer.removeEventListener("change", syncEnabled);
      reducedMotion.removeEventListener("change", syncEnabled);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [rawOpacity, rawScale, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <m.div
        style={{
          x,
          y,
          opacity,
          scale,
          marginLeft: -220,
          marginTop: -220,
          background:
            "radial-gradient(circle, rgba(244, 123, 53, 0.12) 0%, rgba(155, 139, 191, 0.065) 42%, transparent 72%)",
        }}
        className="h-[440px] w-[440px] rounded-full will-change-transform"
      />
    </div>
  );
}
