"use client";

import React, { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  ChevronDown,
  Mail,
} from "lucide-react";

import { useContactModal } from "@/app/components/ContactModal";
import { ButtonLink } from "@/components/brand/ButtonLink";
import { Card } from "@/components/brand/Card";
import { Section } from "@/components/brand/Section";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EASE_OUT_EXPO, MotionReveal } from "@/components/motion/MotionPrimitives";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "What is NetraSecure AI?",
    a: "NetraSecure AI is an upcoming AI-powered cybersecurity assistant from AnantNetra Technologies. It is being built to help users understand digital risks in plain language, inspect suspicious links before clicking, and learn safer everyday digital habits.",
  },
  {
    q: "Is NetraSecure AI available to download right now?",
    a: "No. NetraSecure AI is currently in active development and is not yet available for public download or purchase. Official store or release links will be published only when verified listings go live.",
  },
  {
    q: "How is NetraSecure AI different from QUANTIQEN?",
    a: "QUANTIQEN is our Security Decision Infrastructure platform built for organizations and security teams to prioritize technical signals with business context. NetraSecure AI is being developed for everyday users and small teams who want approachable, plain-language cybersecurity guidance.",
  },
  {
    q: "Can NetraSecure AI guarantee that a website or message is 100% safe?",
    a: "No security assistant or automated link check can guarantee 100% safety. NetraSecure AI is designed to provide informational, risk-aware guidance so you can make more informed choices—always verify critical financial or account actions through official channels.",
  },
  {
    q: "How can I stay informed when early access opens?",
    a: `You can join the updates waitlist on this page or write directly to ${site.email}. We will only use your contact details to share NetraSecure AI release updates or respond to your inquiry.`,
  },
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function WaitlistAndFaqSection() {
  const { openContactModal } = useContactModal();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("personal");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleWaitlistSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setFormMessage({
        type: "error",
        text: "Please enter your name (at least 2 characters).",
      });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setFormMessage({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    const accessKey =
      process.env.NEXT_PUBLIC_FORM_ACCESS_KEY_For_Contact || "";

    if (!accessKey) {
      openContactModal("marketing");
      return;
    }

    setIsSubmitting(true);
    setFormMessage(null);

    const formData = new FormData();
    formData.append("access_key", accessKey);
    formData.append("subject", "NetraSecure AI Waitlist & Early Access");
    formData.append("from_name", trimmedName);
    formData.append("replyto", trimmedEmail);
    formData.append("name", trimmedName);
    formData.append("email", trimmedEmail);
    formData.append("department", "marketing");
    formData.append(
      "message",
      `NetraSecure AI Waitlist Registration — Interest: ${interest}`,
    );

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setFormMessage({
          type: "success",
          text: "You’re on the update list! We will notify you when verified release details are ready.",
        });
        setName("");
        setEmail("");
      } else {
        setFormMessage({
          type: "error",
          text:
            data.message ||
            "Could not submit right now. Please use the Contact Us form or email us directly.",
        });
      }
    } catch {
      setFormMessage({
        type: "error",
        text: "Connection error. Please try again or email us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section id="waitlist" tone="transparent">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Waitlist / Notify Me Card */}
        <MotionReveal x={-14} y={0} className="min-w-0 lg:col-span-5">
          <Card className="h-full">
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-accent/35 bg-brand-accent/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-accent">
                  <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
                  Early Access Updates
                </div>

                <h2 className="mt-4 font-heading text-2xl font-bold text-brand-text sm:text-3xl">
                  Join the NetraSecure AI waitlist
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
                  Get notified when early access opens or verified store
                  listings go live. No spam—only milestone updates.
                </p>

                <form
                  onSubmit={handleWaitlistSubmit}
                  noValidate
                  className="mt-6 space-y-4"
                >
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="waitlist-name"
                      className="text-xs font-medium text-brand-muted"
                    >
                      Your Name
                    </Label>
                    <Input
                      id="waitlist-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      required
                      maxLength={100}
                      className="h-11 rounded-xl border-line-dark bg-brand-ink/75 text-brand-text placeholder:text-brand-muted/60"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="waitlist-email"
                      className="text-xs font-medium text-brand-muted"
                    >
                      Email Address
                    </Label>
                    <Input
                      id="waitlist-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      maxLength={254}
                      className="h-11 rounded-xl border-line-dark bg-brand-ink/75 text-brand-text placeholder:text-brand-muted/60"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="waitlist-interest"
                      className="text-xs font-medium text-brand-muted"
                    >
                      Primary Interest
                    </Label>
                    <Select value={interest} onValueChange={setInterest}>
                      <SelectTrigger
                        id="waitlist-interest"
                        className="h-11 w-full rounded-xl border-line-dark bg-brand-ink/75 text-brand-text"
                      >
                        <SelectValue placeholder="Choose interest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal">
                          Personal &amp; Family Safety
                        </SelectItem>
                        <SelectItem value="small-team">
                          Small Business / Team Awareness
                        </SelectItem>
                        <SelectItem value="beta-tester">
                          Early Beta Testing &amp; Feedback
                        </SelectItem>
                        <SelectItem value="partnership">
                          Ecosystem / Distribution Inquiry
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-accent px-6 text-sm font-semibold text-brand-ink shadow-sm transition-all duration-200 hover:brightness-110 hover:shadow-[0_0_26px_-4px_rgba(244,123,53,0.65)] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    <span>
                      {isSubmitting ? "Submitting..." : "Notify Me at Launch"}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <AnimatePresence>
                    {formMessage ? (
                      <m.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                        role="status"
                        className={cn(
                          "flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed",
                          formMessage.type === "success"
                            ? "border-brand-accent/40 bg-brand-accent/12 text-brand-text"
                            : "border-destructive/40 bg-destructive/12 text-destructive",
                        )}
                      >
                        {formMessage.type === "success" ? (
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                            aria-hidden="true"
                          />
                        ) : null}
                        <span>{formMessage.text}</span>
                      </m.div>
                    ) : null}
                  </AnimatePresence>
                </form>
              </div>

              <div className="mt-6 border-t border-line-dark/70 pt-4 text-xs text-brand-muted">
                Prefer direct email? Reach us at{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-medium text-brand-accent underline-offset-4 hover:underline"
                >
                  {site.email}
                </a>
                .
              </div>
            </div>
          </Card>
        </MotionReveal>

        {/* Right: Frequently Asked Questions */}
        <MotionReveal x={14} y={0} delay={0.08} className="min-w-0 lg:col-span-7">
          <div className="flex h-full flex-col justify-between">
            <div>
              <p className="brand-eyebrow text-brand-lavender">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-brand-text sm:text-3xl">
                Clear answers while we build
              </h2>

              <div className="mt-6 divide-y divide-line-dark border-y border-line-dark">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q} className="py-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                      >
                        <span className="font-heading text-sm font-semibold text-brand-text sm:text-base">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4.5 w-4.5 shrink-0 text-brand-accent transition-transform duration-200",
                            isOpen && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <m.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                            className="overflow-hidden"
                          >
                            <p className="pb-4 pr-6 text-sm leading-relaxed text-brand-muted">
                              {faq.a}
                            </p>
                          </m.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Compact Closing Talk-to-Team Strip */}
            <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-line-dark bg-brand-surface/40 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-heading text-base font-semibold text-brand-text">
                  Questions for the AnantNetra team?
                </p>
                <p className="mt-1 text-xs text-brand-muted sm:text-sm">
                  Discuss NetraSecure AI or broader cybersecurity requirements.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <ButtonLink
                  href="/contact"
                  variant="secondary"
                  size="sm"
                  className="rounded-full"
                >
                  Contact Us
                </ButtonLink>
                <ButtonLink
                  href={`mailto:${site.email}`}
                  variant="ghost"
                  size="sm"
                  external
                  className="rounded-full border border-line-dark"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email Team
                </ButtonLink>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </Section>
  );
}
