"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { EASE_OUT_EXPO, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";
import { techServices } from "../it-consulting.data";

export function TechServicesSection() {
  const [focusedCode, setFocusedCode] = useState<string>(techServices[0].code);

  return (
    <Section
      id="tech-capabilities"
      tone="dark"
      className="border-b border-line-dark/60"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl lg:max-w-5xl">
          <span className="brand-eyebrow text-brand-lavender">
            OUR CAPABILITIES
          </span>
          <h2 className="brand-text-gradient mt-3 whitespace-normal font-heading text-2xl font-bold leading-tight sm:text-3xl lg:whitespace-nowrap lg:text-4xl">
            Practical Technology Guidance, From Planning to Building.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
            We bring together software engineering, AI and technology planning
            to help organisations make informed decisions and move projects
            forward.
          </p>
        </div>

        {/* Quick Anchor Strip */}
        <div className="flex flex-wrap gap-1.5 lg:max-w-md lg:justify-end">
          {techServices.map((s) => (
            <button
              key={s.code}
              type="button"
              onClick={() => {
                setFocusedCode(s.code);
                const el = document.getElementById(
                  s.code.toLowerCase().replace(/\s+/g, "-"),
                );
                el?.scrollIntoView({ behavior: "smooth", block: "nearest" });
              }}
              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] transition-colors ${
                focusedCode === s.code
                  ? "border-brand-lavender/60 bg-brand-lavender/15 text-brand-lavender"
                  : "border-line-dark bg-brand-surface/50 text-brand-muted hover:text-brand-text"
              }`}
            >
              {s.code.replace("SERVICE ", "")} · {s.title.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {techServices.map((service, index) => {
          const isFocused = focusedCode === service.code;
          return (
            <m.article
              id={service.code.toLowerCase().replace(/\s+/g, "-")}
              key={service.code}
              onMouseEnter={() => setFocusedCode(service.code)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_BIDIRECTIONAL}
              transition={{
                duration: 0.45,
                delay: (index % 3) * 0.07,
                ease: EASE_OUT_EXPO,
              }}
              whileHover={{ y: -3 }}
              className={`flex flex-col rounded-2xl border p-6 transition-all ${
                isFocused
                  ? "border-brand-lavender/50 bg-brand-surface/80"
                  : "border-line-dark bg-brand-surface/55 hover:border-brand-lavender/35"
              }`}
            >
              <div className="flex items-center justify-between border-b border-line-dark/70 pb-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-lavender">
                  {service.code}
                </span>
                <Layers className="h-4 w-4 text-brand-accent" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-heading text-lg font-bold text-brand-text">
                {service.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-brand-text/90">
                {service.intro}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-brand-muted sm:text-sm">
                {service.approach}
              </p>

              <div className="mt-4 flex-1">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-accent">
                  {service.listTitle}
                </div>
                <ul className="mt-2 space-y-1.5">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-brand-muted"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-lavender"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-line-dark/70 pt-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                  Deliverable
                </div>
                <p className="mt-1 text-xs leading-relaxed text-brand-text/90">
                  {service.deliverable}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    navigateToServiceEnquiry(
                      service.serviceOption,
                      service.buttonLabel,
                      "it-consulting",
                    )
                  }
                  className="group mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand-lavender/40 bg-brand-lavender/10 px-4 py-2.5 text-xs font-semibold text-brand-text transition-all hover:border-brand-accent hover:bg-brand-accent hover:text-brand-ink"
                >
                  <span>{service.buttonLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </m.article>
          );
        })}
      </div>
    </Section>
  );
}
