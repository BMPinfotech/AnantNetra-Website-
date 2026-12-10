"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

export function scrollToTarget(id: string, offset = -88) {
  if (typeof window === "undefined") return;
  const target = document.getElementById(id);
  if (!target) return;

  if (activeLenis) {
    activeLenis.scrollTo(target, { offset });
    return;
  }

  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY + offset,
  );
  window.scrollTo({ top, behavior: "smooth" });
}

export function SmoothScrollProvider() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    if (prefersReducedMotion || !isFinePointer) return;

    let cancelled = false;
    let observer: MutationObserver | undefined;
    let instance: Lenis | undefined;

    void Promise.all([import("lenis"), import("lenis/dist/lenis.css")]).then(
      ([{ default: LenisCtor }]) => {
        if (cancelled) return;

        instance = new LenisCtor({
          autoRaf: true,
          smoothWheel: true,
          syncTouch: false,
          lerp: 0.1,
          wheelMultiplier: 1,
          orientation: "vertical",
          gestureOrientation: "vertical",
          allowNestedScroll: true,
          stopInertiaOnNavigate: true,
          anchors: {
            offset: -88,
          },
          prevent: (node) =>
            Boolean(
              node.closest(
                '[data-lenis-prevent], [role="dialog"], #mobile-navigation',
              ),
            ),
        });

        lenisRef.current = instance;
        activeLenis = instance;

        const syncBodyLock = () => {
          if (!instance) return;
          if (document.body.style.overflow === "hidden") {
            instance.stop();
          } else {
            instance.start();
          }
        };

        observer = new MutationObserver(syncBodyLock);
        observer.observe(document.body, {
          attributes: true,
          attributeFilter: ["style"],
        });
        syncBodyLock();
      },
    );

    return () => {
      cancelled = true;
      observer?.disconnect();
      instance?.destroy();
      lenisRef.current = null;
      activeLenis = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        lenis.scrollTo(target, { offset: -88 });
        return;
      }
    }

    lenis.scrollTo(0, { immediate: true });
  }, [pathname]);

  return null;
}
