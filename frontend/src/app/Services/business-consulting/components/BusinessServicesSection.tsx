"use client";

import { m } from "framer-motion";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { EASE_OUT_EXPO, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";
import { businessServices } from "../business-consulting.data";

export function BusinessServicesSection() {
  return (
    <Section
      id="business-services"
      tone="dark"
      className="border-b border-line-dark/60"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <span className="brand-eyebrow text-brand-accent">HOW WE CAN HELP</span>
          <h2 className="brand-text-gradient mt-3 font-heading text-2xl font-bold leading-tight sm:text-3xl">
            Practical Business Guidance for the Decisions That Matter.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
            We work with businesses to understand their current position,
            evaluate opportunities and develop practical recommendations based
            on their requirements.
          </p>
        </div>

        <div className="space-y-5 lg:col-span-8">
          {businessServices.map((service, index) => (
            <m.article
              key={service.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_BIDIRECTIONAL}
              transition={{
                duration: 0.45,
                delay: (index % 2) * 0.06,
                ease: EASE_OUT_EXPO,
              }}
              className="rounded-2xl border border-line-dark bg-brand-surface/65 p-6 transition-colors hover:border-brand-accent/40 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                  {service.code}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    navigateToServiceEnquiry(
                      service.serviceOption,
                      service.buttonLabel,
                      "business-consulting",
                    )
                  }
                  className="group inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-brand-accent/40 bg-brand-accent/10 px-3 py-1.5 text-xs font-semibold text-brand-accent transition-all hover:bg-brand-accent hover:text-brand-ink"
                >
                  <span>{service.buttonLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <h3 className="mt-3 font-heading text-xl font-bold text-brand-text">
                {service.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-brand-text/90">
                {service.intro}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                {service.approach}
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 border-t border-line-dark/70 pt-4 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-lavender">
                    {service.listTitle}
                  </div>
                  <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-brand-muted"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-line-dark bg-brand-ink/65 p-3.5 sm:col-span-5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-lavender">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Deliverable</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-brand-text/90">
                    {service.deliverable}
                  </p>
                </div>
              </div>
            </m.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
