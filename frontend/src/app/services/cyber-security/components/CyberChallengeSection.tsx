"use client";

import { m, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/brand/Section";
import {
  EASE_OUT_EXPO,
  VIEWPORT_BIDIRECTIONAL,
} from "@/components/motion/MotionPrimitives";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";
import { cyberProblems } from "../cyber-security.data";

export function CyberChallengeSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <span className="brand-eyebrow text-brand-accent">
            THE SECURITY CHALLENGE
          </span>
          <h2 className="brand-text-gradient mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            A Small Security Gap Can Become a Bigger
            <br />
            Business Problem.
          </h2>
        </div>

        <div className="space-y-3 text-sm leading-relaxed text-brand-muted lg:col-span-5 sm:text-base">
          <p>
            Not every security issue is obvious. Some weaknesses remain
            unnoticed until they affect a website, application, business process
            or customer.
          </p>
          <p>
            For growing businesses, understanding where to start can be
            difficult. You may not have an internal security team, or you may
            simply need an independent view of your current security posture.
            We help make that picture clearer.
          </p>
        </div>
      </div>

      {/* Open Hairline-Divided Matrix (No Card Boxes or Sequence Numbers) */}
      <div className="mt-9 grid grid-cols-1 divide-y divide-line-dark border-y border-line-dark md:grid-cols-3 md:divide-x md:divide-y-0">
        {cyberProblems.map((card, index) => {
          const isLavender = index === 1;

          return (
            <m.div
              key={card.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_BIDIRECTIONAL}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: EASE_OUT_EXPO,
              }}
              className="group relative flex flex-col justify-between px-4 py-7 transition-colors duration-300 hover:bg-white/[0.015] sm:px-6 sm:py-8 md:first:pl-2 md:last:pr-2"
            >
              <div>
                <span
                  aria-hidden="true"
                  className={`inline-block h-2 w-2 rounded-full ${
                    isLavender ? "bg-brand-lavender" : "bg-brand-accent"
                  }`}
                />
                <h3 className="mt-4 font-heading text-lg font-bold text-brand-text sm:text-xl">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                  {card.description}
                </p>
              </div>
            </m.div>
          );
        })}
      </div>

      <div className="mt-7 flex justify-start">
        <button
          type="button"
          onClick={() =>
            navigateToServiceEnquiry(
              "General Security Assessment",
              "Get an Independent Security View",
              "cyber-security",
            )
          }
          className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-brand-accent transition-colors hover:text-brand-text"
        >
          <span>Discuss an independent security review</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </Section>
  );
}