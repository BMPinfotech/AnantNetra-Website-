"use client";

import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { EASE_OUT_EXPO, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";
import { techProblems } from "../it-consulting.data";

export function TechChallengeSection() {
  return (
    <Section tone="dark" className="border-b border-line-dark/60">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-6">
          <span className="brand-eyebrow text-brand-lavender">
            THE TECHNOLOGY CHALLENGE
          </span>
          <h2 className="brand-text-gradient mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            Technology Should Move Your Business Forward. Not Slow It Down.
          </h2>
        </div>

        <div className="space-y-3 text-sm leading-relaxed text-brand-muted lg:col-span-6 sm:text-base">
          <p>
            Businesses often know what they want to improve, but the technical
            path is not always clear.
          </p>
          <p>
            Should you build or buy? Which technologies make sense? How should
            your application scale? Where can AI genuinely help? And how do you
            avoid investing in systems that do not solve the original problem?
          </p>
          <p className="font-medium text-brand-text">
            These are the questions we help you work through.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {techProblems.map((card, idx) => (
          <m.div
            key={card.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_BIDIRECTIONAL}
            transition={{
              duration: 0.45,
              delay: idx * 0.08,
              ease: EASE_OUT_EXPO,
            }}
            whileHover={{ y: -3 }}
            className="rounded-2xl border border-line-dark bg-brand-surface/65 p-6 transition-colors hover:border-brand-lavender/45"
          >
            <div className="h-1 w-10 rounded-full bg-gradient-to-r from-brand-lavender to-brand-accent" />
            <h3 className="mt-4 font-heading text-lg font-bold text-brand-text">
              {card.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              {card.description}
            </p>
          </m.div>
        ))}
      </div>

      <div className="mt-7">
        <button
          type="button"
          onClick={() =>
            navigateToServiceEnquiry(
              "Technology Strategy & Planning",
              "Work Through Your Technical Direction",
              "it-consulting",
            )
          }
          className="group inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-brand-lavender transition-colors hover:text-brand-text"
        >
          <span>Talk through your build-vs-buy and architecture questions</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </Section>
  );
}
