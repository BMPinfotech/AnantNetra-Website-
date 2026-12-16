"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight, ArrowUpRight, Cpu, Layers, ShieldCheck } from "lucide-react";

// import ContainerScroll from "./DynamicContainerScroll";
// import LazyVideo from "./LazyVideo";
// import { MotionReveal } from "@/components/motion/MotionPrimitives";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { scrollToTarget } from "@/components/motion/SmoothScrollProvider";
import { useContactModal } from "@/components/common/ContactModal";
import { cn } from "@/lib/utils";

const heroPillars = [
  {
    title: "AI Engineering",
    description: "Make AI useful in everyday business operations.",
    href: "/services/it-consulting",
    accent: "orange" as const,
    icon: Cpu,
  },
  {
    title: "Cybersecurity",
    description: "Know your risks. Understand what needs attention.",
    href: "/services/cyber-security",
    accent: "lavender" as const,
    icon: ShieldCheck,
  },
  {
    title: "Software & Cloud Systems",
    description: "Build digital systems that can grow with your business.",
    href: "/services/it-consulting",
    accent: "orange" as const,
    icon: Layers,
  },
] as const;

function HomePage() {
  return (
    <div className="relative w-full bg-transparent text-brand-text">
      <HeroSection />

      {/* Quantum Video Showcase
      <section
        id="video-section"
        className="relative z-20 w-full overflow-hidden border-t border-line-dark bg-brand-ink py-12 sm:py-16 md:py-20"
      >
        <div className="brand-glow pointer-events-none absolute inset-x-0 mx-auto h-80 max-w-4xl opacity-60" />
        <ContainerScroll
          titleComponent={
            <MotionReveal className="flex flex-col items-center gap-3 px-4 text-center">
              <span className="brand-eyebrow text-brand-accent">
                Quantum Intelligence
              </span>
              <h2 className="brand-heading text-[clamp(1.35rem,4.6vw,3.5rem)] leading-tight text-brand-text">
                Unleash the Power of{" "}
                <span className="brand-text-gradient">Quantum</span>
              </h2>
              <p className="brand-prose max-w-2xl text-center text-sm sm:text-base md:text-lg">
                High-precision digital infrastructure built to turn complex
                telemetry and compute into decisive operational advantage.
              </p>
            </MotionReveal>
          }
        >
          <LazyVideo
            src="/video_main.webm"
            mobileSrc="/video_main_mobile.mp4"
            className="h-full w-full object-cover"
          />
        </ContainerScroll>
      </section>
      */}

      {/* <ProductsSection /> */}
    </div>
  );
}

function HeroSection() {
  const { openContactModal } = useContactModal();
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 40 });
  const [hoveredPillar, setHoveredPillar] = useState<string | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | undefined>(undefined);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (isDesktop) {
      const desktopFrame = window.requestAnimationFrame(() =>
        setVideoSrc("/video_hero.mp4"),
      );
      return () => window.cancelAnimationFrame(desktopFrame);
    }

    // On mobile, let critical text/CSS/JS paint first, then load the compressed 480p hero video
    let cancelled = false;
    const enableVideo = () => {
      if (!cancelled) setVideoSrc("/video_hero_mobile.mp4");
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(enableVideo, { timeout: 250 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(idleId);
      };
    }

    const timerId = globalThis.setTimeout(enableVideo, 120);
    return () => {
      cancelled = true;
      globalThis.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    const section = heroRef.current;
    const video = videoRef.current;
    if (!section || !video || !videoSrc) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [videoSrc]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-fit sm:min-h-[84svh] lg:min-h-[88svh] w-full flex-col justify-between overflow-hidden bg-brand-ink px-4 pt-24 pb-10 sm:px-6 sm:pt-28 sm:pb-12 md:pt-32 md:pb-14"
    >
      {/* Full-Bleed Background Video + Interactive Cursor Spotlight */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="brand-glow absolute inset-x-0 top-0 h-[75%] opacity-60" />
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay={Boolean(videoSrc)}
          loop
          muted
          playsInline
          preload={videoSrc ? "metadata" : "none"}
          onLoadedData={(e) => {
            setVideoReady(true);
            void e.currentTarget.play().catch(() => {});
          }}
          className={cn(
            "h-full w-full object-cover transition-opacity duration-500",
            videoReady ? "opacity-50" : "opacity-0",
          )}
        />
        <div className="brand-grid-pattern absolute inset-0 opacity-25" />

        {/* Subtle Interactive Mouse Aura */}
        <div
          className="hidden md:block absolute inset-0 transition-opacity duration-500"
          style={{
            background: `radial-gradient(520px circle at ${mousePos.x}% ${mousePos.y}%, rgba(244, 123, 53, 0.09), rgba(155, 139, 191, 0.04) 45%, transparent 75%)`,
          }}
        />

        <div className="absolute inset-0 bg-brand-ink/55" />
        <div className="absolute inset-0 bg-linear-to-b from-brand-ink/80 via-brand-ink/30 to-brand-ink" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-brand-ink" />
      </div>

      {/* Main Hero Copy — immediately visible on SSR/first paint for fast mobile LCP */}
      <div className="brand-container relative z-10 my-auto flex flex-col items-center py-4 text-center sm:py-6">
        {/* Headline */}
        <h1 className="mx-auto max-w-3xl lg:max-w-4xl font-heading text-[1.65rem] leading-[1.16] font-bold tracking-tight text-center text-brand-text sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem]">
         Technology that solves problems.{" "}
          <span className="brand-text-gradient inline-block transition-transform duration-300 hover:scale-[1.01]">
           Security that builds confidence. 
          </span>
        </h1>

        {/* Subtitle */}
        <m.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-brand-muted sm:mt-5 sm:text-base md:text-[17px]"
        >
         We build AI-powered products, cybersecurity solutions and digital systems that help businesses work smarter, manage risk and move forward with confidence. 
        </m.p>

        {/* CTA Buttons with Rich Hover Effects */}
        <m.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: EASE_OUT_EXPO }}
          className="mt-7 sm:mt-8 flex w-full max-w-md sm:max-w-none flex-col items-center justify-center gap-3.5 sm:flex-row"
        >
          {/* Primary Shimmer CTA */}
          <m.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto"
          >
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget("products");
              }}
              className="group relative inline-flex h-11 w-full cursor-pointer sm:w-auto sm:min-w-48 items-center justify-center gap-2 overflow-hidden rounded-xl bg-brand-accent px-6 text-sm font-semibold text-brand-ink shadow-lg shadow-brand-accent/20 transition-all duration-300 hover:shadow-[0_0_28px_-4px_rgba(244,123,53,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
            >
              {/* Diagonal Hover Sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative z-10">Explore Our Products</span>
              <ArrowRight
                className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </m.div>

          {/* Secondary Glass CTA */}
          <m.div
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto"
          >
            <button
              type="button"
              onClick={() => openContactModal()}
              className="group inline-flex h-11 w-full cursor-pointer sm:w-auto sm:min-w-48 items-center justify-center gap-2 rounded-xl border border-line-dark bg-brand-surface/90 md:bg-brand-surface/75 px-6 text-sm font-medium text-brand-text md:backdrop-blur-md transition-all duration-300 hover:border-brand-lavender/60 hover:bg-brand-surface hover:text-white hover:shadow-[0_0_24px_-6px_rgba(155,139,191,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
            >
              <span>Talk to Our Team</span>
              <ArrowUpRight
                className="h-4 w-4 text-brand-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-lavender"
                aria-hidden="true"
              />
            </button>
          </m.div>
        </m.div>
      </div>

      {/* Bottom 3 Transparent Pillars Centered Over Video */}
      <div className="brand-container relative z-10 mt-10 sm:mt-12">
        <div className="grid grid-cols-1 gap-6 border-t border-line-dark/50 bg-transparent pt-6 sm:grid-cols-3 sm:gap-8 sm:pt-8">
          {heroPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isHovered = hoveredPillar === pillar.title;
            const isDimmed = hoveredPillar !== null && !isHovered;
            const isLavender = pillar.accent === "lavender";

            return (
              <m.div
                key={pillar.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.22 + idx * 0.08,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={{ y: -3 }}
              >
                <Link
                  href={pillar.href}
                  onMouseEnter={() => setHoveredPillar(pillar.title)}
                  onMouseLeave={() => setHoveredPillar(null)}
                  onFocus={() => setHoveredPillar(pillar.title)}
                  onBlur={() => setHoveredPillar(null)}
                  className={cn(
                    "group relative flex w-full flex-col items-center justify-center gap-2.5 bg-transparent text-center transition-opacity duration-300 focus-visible:outline-none",
                    isDimmed ? "opacity-55" : "opacity-100",
                  )}
                >
                  {/* Animated Top Accent Bar Centered */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -top-[33px] left-1/2 hidden h-[2px] w-0 -translate-x-1/2 transition-all duration-300 ease-out group-hover:w-3/4 sm:block",
                      isLavender ? "bg-brand-lavender" : "bg-brand-accent",
                    )}
                  />

                  {/* Transparent Icon Emblem */}
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line-dark/60 bg-transparent transition-all duration-300",
                      isLavender
                        ? "text-brand-lavender group-hover:border-brand-lavender/60 group-hover:shadow-[0_0_20px_-4px_rgba(155,139,191,0.55)]"
                        : "text-brand-accent group-hover:border-brand-accent/60 group-hover:shadow-[0_0_20px_-4px_rgba(244,123,53,0.55)]",
                    )}
                  >
                    <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  </span>

                  {/* Centered Copy */}
                  <div className="min-w-0 flex-1 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <p
                        className={cn(
                          "font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors",
                          isLavender ? "text-brand-lavender" : "text-brand-accent",
                        )}
                      >
                        {pillar.title}
                      </p>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-brand-muted/50 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-brand-text"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mx-auto mt-1 max-w-xs text-center text-xs leading-relaxed text-brand-muted transition-colors duration-200 group-hover:text-brand-text/90">
                      {pillar.description}
                    </p>
                  </div>
                </Link>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HomePage;