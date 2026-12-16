"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trackCtaClick, trackEnquirySubmission } from "@/lib/analytics";
import { site } from "@/lib/site";

export const SERVICE_SELECT_EVENT = "anantnetra:select-service";

export function navigateToServiceEnquiry(
  serviceOption: string,
  ctaLabel: string,
  servicePage: string,
) {
  trackCtaClick(ctaLabel, servicePage, serviceOption);
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new CustomEvent(SERVICE_SELECT_EVENT, { detail: { serviceOption } }),
  );
  const el = document.getElementById("service-enquiry");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

type EnquiryFields = {
  fullName: string;
  workEmail: string;
  companyName: string;
  phoneNumber: string;
  serviceRequired: string;
  requirementSummary: string;
};

type EnquiryErrors = Partial<Record<keyof EnquiryFields, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,24}$/;

function validateEnquiry(values: EnquiryFields): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!EMAIL_REGEX.test(values.workEmail.trim())) {
    errors.workEmail = "Please enter a valid work email address.";
  }
  if (values.companyName.trim().length < 2) {
    errors.companyName = "Please enter your company or organisation name.";
  }
  if (values.phoneNumber.trim() && !PHONE_REGEX.test(values.phoneNumber.trim())) {
    errors.phoneNumber = "Please enter a valid phone number.";
  }
  if (!values.serviceRequired.trim()) {
    errors.serviceRequired = "Please select a service.";
  }
  if (values.requirementSummary.trim().length < 10) {
    errors.requirementSummary =
      "Please share a brief description (at least 10 characters).";
  }

  return errors;
}

type ServiceEnquirySectionProps = {
  sourcePage: string;
  defaultService: string;
  serviceOptions: string[];
  heading?: string;
  subheading?: string;
};

export function ServiceEnquirySection({
  sourcePage,
  defaultService,
  serviceOptions,
  heading = "Tell Us What You Need to Solve.",
  subheading = "Share a few details about your requirement. Our team will review your message and respond with clear next steps.",
}: ServiceEnquirySectionProps) {
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [serviceRequired, setServiceRequired] = useState(defaultService);
  const [requirementSummary, setRequirementSummary] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const startedAtRef = useRef<number>(0);

  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    const handleServiceSelect = (event: Event) => {
      const custom = event as CustomEvent<{ serviceOption?: string }>;
      const next = custom.detail?.serviceOption;
      if (next && serviceOptions.includes(next)) {
        setServiceRequired(next);
        setErrors((prev) => {
          if (!prev.serviceRequired) return prev;
          const copy = { ...prev };
          delete copy.serviceRequired;
          return copy;
        });
      }
    };

    window.addEventListener(SERVICE_SELECT_EVENT, handleServiceSelect);
    return () =>
      window.removeEventListener(SERVICE_SELECT_EVENT, handleServiceSelect);
  }, [serviceOptions]);

  const clearError = useCallback((field: keyof EnquiryFields) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const values: EnquiryFields = {
      fullName,
      workEmail,
      companyName,
      phoneNumber,
      serviceRequired,
      requirementSummary,
    };

    const validationErrors = validateEnquiry(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: "error",
        text: "Please complete the highlighted fields before submitting.",
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/service-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          sourcePage,
          website: honeypot,
          startedAt: startedAtRef.current,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
      };

      if (response.ok && data.success) {
        trackEnquirySubmission(sourcePage, serviceRequired);
        setStatus({
          type: "success",
          text: "Thank you for reaching out to AnantNetra. Your enquiry has been received. Our team will review the details and get in touch.",
        });
        setFullName("");
        setWorkEmail("");
        setCompanyName("");
        setPhoneNumber("");
        setRequirementSummary("");
        setServiceRequired(defaultService);
        startedAtRef.current = Date.now();
      } else {
        setStatus({
          type: "error",
          text: "We couldn't submit your enquiry right now. Please try again or contact our team directly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "We couldn't submit your enquiry right now. Please try again or contact our team directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="service-enquiry"
      className="relative w-full scroll-mt-24 border-t border-line-dark bg-brand-ink py-10 md:py-14"
    >
      <div className="brand-grid-pattern pointer-events-none absolute inset-0 opacity-20" />
      <div className="brand-container relative z-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-start">
          {/* Left Direct Contact Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="brand-eyebrow inline-flex items-center gap-2 rounded-full border border-line-dark bg-brand-surface/70 px-3.5 py-1.5 text-brand-accent">
                Start a Conversation
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold leading-tight text-brand-text sm:text-3xl">
                {heading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                {subheading}
              </p>
            </div>

            <div className="rounded-2xl border border-line-dark bg-brand-surface/60 p-5 space-y-4">
              <div className="text-xs font-mono uppercase tracking-[0.14em] text-brand-lavender">
                Direct Channels
              </div>

              <a
                href={`mailto:${site.email}`}
                onClick={() =>
                  trackCtaClick("Direct Email", sourcePage, `mailto:${site.email}`)
                }
                className="flex items-center gap-3 rounded-xl border border-line-dark/70 bg-brand-ink/60 p-3 text-sm text-brand-text transition-colors hover:border-brand-accent/50 hover:text-brand-accent"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-brand-muted">
                    Email
                  </div>
                  <div className="truncate font-medium">{site.email}</div>
                </div>
              </a>

              <a
                href={site.phoneHref}
                onClick={() =>
                  trackCtaClick("Direct Phone", sourcePage, site.phoneHref)
                }
                className="flex items-center gap-3 rounded-xl border border-line-dark/70 bg-brand-ink/60 p-3 text-sm text-brand-text transition-colors hover:border-brand-accent/50 hover:text-brand-accent"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-brand-muted">
                    Phone
                  </div>
                  <div className="font-medium">{site.phone}</div>
                </div>
              </a>

              <a
                href={site.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCtaClick("WhatsApp Direct", sourcePage, site.whatsappHref)
                }
                className="flex items-center gap-3 rounded-xl border border-line-dark/70 bg-brand-ink/60 p-3 text-sm text-brand-text transition-colors hover:border-brand-lavender/60 hover:text-brand-lavender"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-brand-lavender"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-brand-muted">
                    WhatsApp
                  </div>
                  <div className="font-medium">Message on WhatsApp</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-line-dark bg-brand-surface/75 p-6 shadow-xl shadow-black/25 backdrop-blur-md sm:p-8"
            >
              {/* Honeypot field for spam protection */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor={`${sourcePage}-website`}>Website</label>
                <input
                  id={`${sourcePage}-website`}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="enquiry-full-name" className="text-xs font-medium text-brand-text">
                    Full Name <span className="text-brand-accent">*</span>
                  </Label>
                  <Input
                    id="enquiry-full-name"
                    name="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      clearError("fullName");
                    }}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="h-10 border-line-dark bg-brand-ink/70 text-sm text-brand-text placeholder:text-brand-muted/60"
                  />
                  {errors.fullName ? (
                    <p className="text-xs text-red-400">{errors.fullName}</p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="enquiry-work-email" className="text-xs font-medium text-brand-text">
                    Work Email <span className="text-brand-accent">*</span>
                  </Label>
                  <Input
                    id="enquiry-work-email"
                    name="workEmail"
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => {
                      setWorkEmail(e.target.value);
                      clearError("workEmail");
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.workEmail)}
                    className="h-10 border-line-dark bg-brand-ink/70 text-sm text-brand-text placeholder:text-brand-muted/60"
                  />
                  {errors.workEmail ? (
                    <p className="text-xs text-red-400">{errors.workEmail}</p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="enquiry-company" className="text-xs font-medium text-brand-text">
                    Company Name <span className="text-brand-accent">*</span>
                  </Label>
                  <Input
                    id="enquiry-company"
                    name="companyName"
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => {
                      setCompanyName(e.target.value);
                      clearError("companyName");
                    }}
                    placeholder="Organisation or company name"
                    aria-invalid={Boolean(errors.companyName)}
                    className="h-10 border-line-dark bg-brand-ink/70 text-sm text-brand-text placeholder:text-brand-muted/60"
                  />
                  {errors.companyName ? (
                    <p className="text-xs text-red-400">{errors.companyName}</p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="enquiry-phone" className="text-xs font-medium text-brand-text">
                    Phone Number <span className="text-brand-muted">(optional)</span>
                  </Label>
                  <Input
                    id="enquiry-phone"
                    name="phoneNumber"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => {
                      setPhoneNumber(e.target.value);
                      clearError("phoneNumber");
                    }}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phoneNumber)}
                    className="h-10 border-line-dark bg-brand-ink/70 text-sm text-brand-text placeholder:text-brand-muted/60"
                  />
                  {errors.phoneNumber ? (
                    <p className="text-xs text-red-400">{errors.phoneNumber}</p>
                  ) : null}
                </div>
              </div>

              <div className="mt-4 space-y-1.5">
                <Label htmlFor="enquiry-service" className="text-xs font-medium text-brand-text">
                  Service Required <span className="text-brand-accent">*</span>
                </Label>
                <Select
                  value={serviceRequired}
                  onValueChange={(value) => {
                    setServiceRequired(value);
                    clearError("serviceRequired");
                  }}
                >
                  <SelectTrigger
                    id="enquiry-service"
                    aria-invalid={Boolean(errors.serviceRequired)}
                    className="h-10 w-full border-line-dark bg-brand-ink/70 text-sm text-brand-text"
                  >
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent className="border-line-dark bg-brand-ink text-brand-text">
                    {serviceOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.serviceRequired ? (
                  <p className="text-xs text-red-400">{errors.serviceRequired}</p>
                ) : null}
              </div>

              <div className="mt-4 space-y-1.5">
                <Label htmlFor="enquiry-summary" className="text-xs font-medium text-brand-text">
                  Brief Description of Requirement{" "}
                  <span className="text-brand-accent">*</span>
                </Label>
                <Textarea
                  id="enquiry-summary"
                  name="requirementSummary"
                  rows={4}
                  required
                  value={requirementSummary}
                  onChange={(e) => {
                    setRequirementSummary(e.target.value);
                    clearError("requirementSummary");
                  }}
                  placeholder="Share what you are building, assessing, or looking to improve..."
                  aria-invalid={Boolean(errors.requirementSummary)}
                  className="min-h-[104px] border-line-dark bg-brand-ink/70 text-sm text-brand-text placeholder:text-brand-muted/60"
                />
                {errors.requirementSummary ? (
                  <p className="text-xs text-red-400">
                    {errors.requirementSummary}
                  </p>
                ) : null}
              </div>

              {status ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                    status.type === "success"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                      : "border-red-500/40 bg-red-500/10 text-red-200"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : null}
                  <span>{status.text}</span>
                </div>
              ) : null}

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-start gap-1.5 text-xs text-brand-muted">
                  <ShieldCheck
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-lavender"
                    aria-hidden="true"
                  />
                  <span>
                    We respect your privacy. View our{" "}
                    <Link
                      href="/privacy-policy"
                      className="text-brand-text underline underline-offset-4 hover:text-brand-accent"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </p>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-11 shrink-0 cursor-pointer rounded-xl bg-brand-accent px-6 text-sm font-semibold text-brand-ink shadow-md shadow-brand-accent/20 transition-all hover:brightness-110 disabled:opacity-60"
                >
                  <span>
                    {isSubmitting
                      ? "Sending..."
                      : "Let's Discuss Your Requirement"}
                  </span>
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
