"use client";

import { useEffect, useState } from "react";

import { AnantNetraLoader } from "@/components/brand/AnantNetraLoader";
import { cn } from "@/lib/utils";

const MIN_DISPLAY_MS = 100;
const FADE_DURATION_MS = 180;

/**
 * Renders the branded AnantNetra loader on initial SSR paint and fades it out
 * immediately after React hydrates so mobile load feels instant.
 */
export function InitialPageLoader() {
  const [fading, setFading] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      const reducedMotionFrame = window.requestAnimationFrame(() =>
        setDismissed(true),
      );
      return () => window.cancelAnimationFrame(reducedMotionFrame);
    }

    let rafId = 0;
    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let unmountTimer: ReturnType<typeof setTimeout> | undefined;

    rafId = window.requestAnimationFrame(() => {
      fadeTimer = setTimeout(() => {
        setFading(true);
        unmountTimer = setTimeout(() => {
          setDismissed(true);
        }, FADE_DURATION_MS);
      }, MIN_DISPLAY_MS);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (unmountTimer) clearTimeout(unmountTimer);
    };
  }, []);

  if (dismissed) return null;

  return (
    <div
      aria-hidden={fading}
      className={cn(
        "fixed inset-0 z-[90] transition-opacity duration-200 ease-out",
        fading ? "pointer-events-none opacity-0" : "opacity-100",
      )}
    >
      <AnantNetraLoader variant="fullscreen" />
    </div>
  );
}
