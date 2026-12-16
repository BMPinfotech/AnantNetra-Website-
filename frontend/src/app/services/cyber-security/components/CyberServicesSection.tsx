"use client";

import { m } from "framer-motion";
import { ArrowRight, CheckCircle2, FileText } from "lucide-react";

import { Section } from "@/components/brand/Section";
import { EASE_OUT_EXPO, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";
import { navigateToServiceEnquiry } from "../../components/ServiceEnquirySection";
import { cyberServices } from "../cyber-security.data";

export function CyberServicesSection() {
  return (
    <Section id="cyber-services" tone="dark" className="border-b border-line-dark/60">
      <div className="max-w-3xl lg:max-w-5xl">
        <span className="brand-eyebrow text-brand-accent">WHAT WE DO</span>
        <h2 className="brand-text-gradient mt-3 whitespace-normal font-heading text-2xl font-bold leading-tight sm:text-3xl lg:whitespace-nowrap lg:text-4xl">
          Security Support That Addresses Real Business Needs.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
          Every organisation has a different digital environment. We focus on
          understanding the systems involved, identifying relevant risks and
          providing recommendations that make sense for your business.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {cyberServices.map((service, index) => (
          <m.article
            key={service.code}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_BIDIRECTIONAL}
            transition={{
              duration: 0.45,
              delay: (index % 2) * 0.08,
              ease: EASE_OUT_EXPO,
            }}
            whileHover={{ y: -3 }}
            className="flex flex-col rounded-2xl border border-line-dark bg-brand-surface/65 p-6 transition-colors hover:border-brand-accent/45 sm:p-7"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                {service.code}
              </span>
            </div>

            <h3 className="mt-2 font-heading text-xl font-bold text-brand-text">
              {service.title}
            </h3>

            <p className="mt-2.5 text-sm font-medium leading-relaxed text-brand-text/90">
              {service.intro}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">
              {service.scopeNote}
            </p>

            <div className="mt-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-brand-lavender">
                {service.listTitle}
              </div>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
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

            <div className="mt-5 rounded-xl border border-line-dark bg-brand-ink/65 p-3.5">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-lavender">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Deliverable</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-brand-text/90">
                {service.deliverable}
              </p>
            </div>

            {service.importantNote ? (
              <div className="mt-3 rounded-xl border border-brand-accent/25 bg-brand-accent/5 p-3.5">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
                  Important
                </div>
                <p className="mt-1 text-xs leading-relaxed text-brand-text/90">
                  {service.importantNote}
                </p>
              </div>
            ) : null}

            <div className="mt-5 pt-1">
              <button
                type="button"
                onClick={() =>
                  navigateToServiceEnquiry(
                    service.serviceOption,
                    service.buttonLabel,
                    "cyber-security",
                  )
                }
                className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-brand-accent/40 bg-brand-accent/10 px-4 py-2.5 text-xs font-semibold text-brand-accent transition-all hover:bg-brand-accent hover:text-brand-ink"
              >
                <span>{service.buttonLabel}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </m.article>
        ))}
      </div>
    </Section>
  );
}
