"use client";

import Image from "next/image";
import { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Linkedin, Mail } from "lucide-react";

import { ButtonLink } from "@/components/brand/ButtonLink";
import { StatusPill } from "@/components/brand/StatusPill";
import {
  EASE_OUT_EXPO,
  MotionPulseDot,
  MotionScrollParallax,
} from "@/components/motion/MotionPrimitives";

import { founderProfile } from "../founder.data";

export function FounderHero() {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 45 });

  const hasPhoto = Boolean(founderProfile.photoUrl) && !imageError;
  const initials = founderProfile.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 7,
      rotateY: (px - 0.5) * 8,
      glowX: px * 100,
      glowY: py * 100,
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 45 });
  };

  return (
    <section className="relative overflow-hidden bg-brand-ink pt-24 pb-16 text-brand-text md:pt-28 md:pb-20">
      <div className="brand-grid-pattern pointer-events-none absolute inset-0 opacity-40" />
      <m.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.08, 1], opacity: [0.55, 0.85, 0.55] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 top-16 h-[28rem] w-[28rem] rounded-full bg-brand-accent/10 blur-3xl"
      />
      <m.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }
        }
        transition={{ duration: 8, delay: 1, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-brand-lavender/10 blur-3xl"
      />

      <div className="brand-container relative z-10">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12 lg:gap-10">
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex">
              <StatusPill
                status="coming-soon"
                className="px-3.5 py-1.5 text-[11px] shadow-[0_0_24px_-6px_rgba(244,123,53,0.35)]"
              >
                <MotionPulseDot className="mr-2 h-1.5 w-1.5 rounded-full bg-brand-accent" />
                {founderProfile.statusBadge}
              </StatusPill>
            </div>

            <h1 className="font-heading max-w-4xl text-[1.85rem] leading-[1.12] font-bold tracking-tight text-brand-text sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem]">
              {founderProfile.name}
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-semibold leading-snug md:text-xl">
              <m.span
                initial={prefersReducedMotion ? false : { backgroundPosition: "0% 50%" }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
                }
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block bg-gradient-to-r from-brand-accent via-brand-lavender to-brand-accent bg-[length:200%_auto] bg-clip-text text-transparent"
              >
                {founderProfile.role}
              </m.span>
            </p>

            <p className="brand-prose mt-5 max-w-prose text-base md:text-lg">
              {founderProfile.bio}
            </p>

            <p className="mt-4 max-w-prose text-sm leading-relaxed text-brand-muted md:text-base">
              {founderProfile.tagline}
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {founderProfile.domainTags.map((tag, idx) => (
                <m.span
                  key={tag}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.12 + idx * 0.05,
                    ease: EASE_OUT_EXPO,
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                  className="inline-flex cursor-default items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wide text-brand-muted transition-all duration-200 hover:border-brand-accent/55 hover:bg-brand-accent/10 hover:text-brand-text hover:shadow-[0_0_20px_-6px_rgba(244,123,53,0.45)]"
                >
                  {tag}
                </m.span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <m.div
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              >
                <ButtonLink
                  href={founderProfile.ctas.primary.href}
                  external
                  className="w-full rounded-full sm:w-auto"
                >
                  {founderProfile.ctas.primary.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </m.div>

              <m.div
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              >
                <ButtonLink
                  href={founderProfile.ctas.secondary.href}
                  variant="secondary"
                  className="w-full rounded-full sm:w-auto"
                >
                  {founderProfile.ctas.secondary.label}
                </ButtonLink>
              </m.div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
              <a
                href={founderProfile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-md text-sm font-medium text-brand-muted transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
                aria-label="Visit LinkedIn profile"
              >
                <Linkedin className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${founderProfile.email}`}
                className="group inline-flex items-center gap-2 rounded-md text-sm font-medium text-brand-muted transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
                aria-label={`Email ${founderProfile.email}`}
              >
                <Mail className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                <span>{founderProfile.email}</span>
              </a>
            </div>
          </m.div>

          {/* Right: 3D Pointer-Tilt Portrait Frame + Scroll Scrub Parallax */}
          <m.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-none"
          >
            <MotionScrollParallax offsetY={16} scaleRange={[0.97, 1, 0.97]}>
              <div
                onMouseMove={handleMouseMove}
                onMouseLeave={resetTilt}
                style={{ perspective: "1100px" }}
                className="group relative"
              >
                <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-brand-accent/20 blur-2xl opacity-75 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -inset-px rounded-[1.6rem] bg-gradient-to-b from-brand-accent/45 via-white/10 to-brand-lavender/35 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                <div
                  style={
                    prefersReducedMotion
                      ? undefined
                      : {
                          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                          transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                        }
                  }
                  className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-brand-surface/70 shadow-[0_24px_80px_-32px_rgba(0,0,0,0.75)] backdrop-blur-sm transition-shadow duration-300 group-hover:border-brand-accent/45 group-hover:shadow-[0_28px_80px_-24px_rgba(244,123,53,0.28)]"
                >
                  {/* Pointer-following sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `radial-gradient(320px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(244, 123, 53, 0.16), rgba(155, 139, 191, 0.08) 45%, transparent 72%)`,
                    }}
                  />

                  <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-brand-surface">
                    {hasPhoto ? (
                      <Image
                        src={founderProfile.photoUrl}
                        alt={`Portrait of ${founderProfile.name}`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 32rem"
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        onError={() => setImageError(true)}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-b from-brand-surface via-brand-surface to-brand-ink px-6 text-center">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-brand-accent/30 bg-brand-accent/10 font-heading text-3xl font-semibold text-brand-accent">
                          {initials || "AN"}
                        </div>
                        <div>
                          <p className="text-lg font-semibold text-brand-text">
                            {founderProfile.name}
                          </p>
                          <p className="mt-1 text-sm text-brand-muted">
                            Founder portrait coming soon
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-ink/90 via-brand-ink/25 to-transparent" />

                    <div className="relative z-10 absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-white/10 bg-brand-ink/60 px-4 py-3 backdrop-blur-md sm:px-5">
                      <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-brand-muted uppercase">
                        AnantNetra Leadership
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full border border-brand-accent/35 bg-brand-accent/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-brand-accent uppercase">
                        <MotionPulseDot className="h-1.5 w-1.5 rounded-full bg-brand-accent" />
                        Verified
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </MotionScrollParallax>
          </m.div>
        </div>
      </div>
    </section>
  );
}
