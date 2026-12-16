"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { m, useReducedMotion } from "framer-motion";

import { ButtonLink } from "@/components/brand/ButtonLink";
import {
  EASE_OUT_EXPO,
  MotionScrollParallax,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";
import { founderProfile } from "../../founder/founder.data";

export function AboutFounderSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="py-8 sm:py-10">
      <div className="brand-container">
        <div className="overflow-hidden rounded-3xl border border-line-dark bg-gradient-to-br from-brand-surface/45 via-brand-surface/20 to-brand-ink/85 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Real Founder Photograph Fading In From Left with Soft Purple/Orange Light */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_BIDIRECTIONAL}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="relative lg:col-span-5"
            >
              <MotionScrollParallax offsetY={16}>
              {/* Soft Purple & Orange Light Halo Behind Photograph */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-[radial-gradient(circle_at_30%_30%,rgba(155,139,191,0.28),transparent_58%),radial-gradient(circle_at_75%_75%,rgba(244,123,53,0.24),transparent_60%)] blur-2xl"
              />

              <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-line-dark bg-brand-surface shadow-2xl shadow-black/50">
                <Image
                  src={founderProfile.photoUrl}
                  alt={founderProfile.photoAlt}
                  width={1280}
                  height={853}
                  sizes="(max-width: 1024px) 100vw, 448px"
                  className="block h-[340px] w-full object-cover object-[65%_20%] sm:h-[400px]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-ink/90 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-brand-ink/75 px-4 py-2.5 backdrop-blur-md">
                  <p className="font-heading text-sm font-semibold text-brand-text">
                    Parth Vyas
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-brand-accent">
                    Founder · AnantNetra Technologies
                  </p>
                </div>
              </div>
              </MotionScrollParallax>
            </m.div>

            {/* Right: Founder Narrative Revealing From Right */}
            <m.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_BIDIRECTIONAL}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7"
            >
              <p className="brand-eyebrow text-brand-accent">
                THE PERSON BEHIND ANANTNETRA
              </p>
              <h2 className="brand-heading mt-3 text-2xl sm:text-3xl leading-tight text-brand-text md:text-4xl lg:text-[2.75rem]">
               Building technology that solves real problems
              </h2>

              <h3 className="mt-5 font-heading text-lg font-semibold text-brand-text">
                Parth Vyas
              </h3>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-brand-lavender">
                Founder, AnantNetra Technologies
              </p>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base md:text-[17px]">
                <p>
                  AnantNetra was founded by Parth Vyas with an interest in
                  building practical technology across AI, cybersecurity and
                  software engineering.
                </p>
                <p>
                  His focus is on product development, engineering and turning
                  ideas into working solutions.
                </p>
              </div>

              <div className="mt-7">
                <ButtonLink href="/founder" className="rounded-full">
                  Connect with Parth
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
