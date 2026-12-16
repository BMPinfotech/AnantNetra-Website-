"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2, X } from "lucide-react";

export type QuantiqenPricingPlan = {
  name: string;
  price: string;
  billingPeriod: "yearly" | "monthly";
};

type QuantiqenPricingAccessModalProps = {
  plan: QuantiqenPricingPlan | null;
  onClose: () => void;
};

type FormErrors = Partial<
  Record<"fullName" | "phoneNumber" | "workEmail", string>
>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,24}$/;

function validateForm(
  fullName: string,
  phoneNumber: string,
  workEmail: string,
): FormErrors {
  const errors: FormErrors = {};

  if (fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!PHONE_REGEX.test(phoneNumber.trim())) {
    errors.phoneNumber = "Please enter a valid mobile number.";
  }

  if (!EMAIL_REGEX.test(workEmail.trim())) {
    errors.workEmail = "Please enter a valid email address.";
  }

  return errors;
}

export default function QuantiqenPricingAccessModal({
  plan,
  onClose,
}: QuantiqenPricingAccessModalProps) {
  const firstInputRef = useRef<HTMLInputElement>(null);
  const formStartedAtRef = useRef(0);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (!plan) return;

    formStartedAtRef.current = Date.now();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstInputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [plan, onClose]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!plan || status === "submitting") return;

    const validationErrors = validateForm(fullName, phoneNumber, workEmail);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("submitting");
    setServerError("");

    try {
      const response = await fetch("/api/service-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          workEmail: workEmail.trim(),
          companyName: "QUANTIQEN purchase request",
          phoneNumber: phoneNumber.trim(),
          serviceRequired: `QUANTIQEN ${plan.name} - ${plan.price}`,
          requirementSummary: `Buy Now request for the QUANTIQEN ${plan.name} plan (${plan.price}). Customer requested purchase access and pricing details.`,
          sourcePage: "/quantiqen",
          startedAt: formStartedAtRef.current,
          website: "",
        }),
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(
          result?.error || "We could not submit your request. Please try again.",
        );
      }

      setStatus("success");
    } catch (error) {
      setStatus("error");
      setServerError(
        error instanceof Error
          ? error.message
          : "We could not submit your request. Please try again.",
      );
    }
  };

  const clearError = (field: keyof FormErrors) => {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  return (
    <AnimatePresence>
      {plan && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-[#171426]/85 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quantiqen-pricing-access-title"
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[91] flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-3xl border border-white/10 bg-[#272238] text-[#f5f3f8] shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
              <button
                type="button"
                aria-label="Close pricing access form"
                onClick={onClose}
                className="absolute right-4 top-4 z-10 rounded-full border border-white/10 bg-[#171426]/80 p-2 text-[#f5f3f8] transition-colors hover:border-[#f47b35]/60 hover:text-[#f47b35]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {status === "success" ? (
                <div className="px-6 py-12 text-center sm:px-8">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#f47b35]/35 bg-[#f47b35]/15 text-[#f47b35]">
                    <Check className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h2
                    id="quantiqen-pricing-access-title"
                    className="text-2xl font-bold"
                  >
                    Request received
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[#b7b0c5]">
                    Your {plan.name} plan request has been submitted. Our team
                    will contact you with purchase and access details.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-7 rounded-xl bg-[#f47b35] px-5 py-3 text-sm font-bold text-[#171426] transition hover:brightness-110"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <>
                  <div className="border-b border-white/10 px-6 pb-5 pt-7 sm:px-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f47b35]">
                      QUANTIQEN Access
                    </p>
                    <h2
                      id="quantiqen-pricing-access-title"
                      className="mt-2 pr-10 text-2xl font-bold"
                    >
                      Buy {plan.name} Plan
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#b7b0c5]">
                      Share your details to request purchase and access
                      information.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5 px-6 py-6 sm:px-8"
                  >
                    <div>
                      <label
                        htmlFor="quantiqen-plan"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Selected plan
                      </label>
                      <input
                        id="quantiqen-plan"
                        value={`${plan.name} — ${plan.price}`}
                        readOnly
                        aria-readonly="true"
                        className="w-full rounded-xl border border-[#f47b35]/35 bg-[#171426]/70 px-4 py-3 text-sm text-[#f5f3f8]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="quantiqen-full-name"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Full name
                      </label>
                      <input
                        ref={firstInputRef}
                        id="quantiqen-full-name"
                        name="fullName"
                        autoComplete="name"
                        value={fullName}
                        onChange={(event) => {
                          setFullName(event.target.value);
                          clearError("fullName");
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName
                            ? "quantiqen-full-name-error"
                            : undefined
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#171426]/70 px-4 py-3 text-sm outline-none transition placeholder:text-[#b7b0c5]/60 focus:border-[#f47b35] focus:ring-2 focus:ring-[#f47b35]/20"
                        placeholder="Enter your full name"
                      />
                      {errors.fullName && (
                        <p
                          id="quantiqen-full-name-error"
                          className="mt-1.5 text-xs text-red-300"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quantiqen-phone"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Mobile number
                      </label>
                      <input
                        id="quantiqen-phone"
                        name="phoneNumber"
                        type="tel"
                        autoComplete="tel"
                        value={phoneNumber}
                        onChange={(event) => {
                          setPhoneNumber(event.target.value);
                          clearError("phoneNumber");
                        }}
                        aria-invalid={Boolean(errors.phoneNumber)}
                        aria-describedby={
                          errors.phoneNumber
                            ? "quantiqen-phone-error"
                            : undefined
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#171426]/70 px-4 py-3 text-sm outline-none transition placeholder:text-[#b7b0c5]/60 focus:border-[#f47b35] focus:ring-2 focus:ring-[#f47b35]/20"
                        placeholder="+91 98765 43210"
                      />
                      {errors.phoneNumber && (
                        <p
                          id="quantiqen-phone-error"
                          className="mt-1.5 text-xs text-red-300"
                        >
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quantiqen-email"
                        className="mb-2 block text-sm font-semibold"
                      >
                        Email address
                      </label>
                      <input
                        id="quantiqen-email"
                        name="workEmail"
                        type="email"
                        autoComplete="email"
                        value={workEmail}
                        onChange={(event) => {
                          setWorkEmail(event.target.value);
                          clearError("workEmail");
                        }}
                        aria-invalid={Boolean(errors.workEmail)}
                        aria-describedby={
                          errors.workEmail
                            ? "quantiqen-email-error"
                            : undefined
                        }
                        className="w-full rounded-xl border border-white/10 bg-[#171426]/70 px-4 py-3 text-sm outline-none transition placeholder:text-[#b7b0c5]/60 focus:border-[#f47b35] focus:ring-2 focus:ring-[#f47b35]/20"
                        placeholder="you@company.com"
                      />
                      {errors.workEmail && (
                        <p
                          id="quantiqen-email-error"
                          className="mt-1.5 text-xs text-red-300"
                        >
                          {errors.workEmail}
                        </p>
                      )}
                    </div>

                    {status === "error" && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200"
                      >
                        {serverError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f47b35] px-5 py-3.5 text-sm font-bold text-[#171426] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {status === "submitting" && (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      )}
                      {status === "submitting" ? "Submitting..." : "Buy Now"}
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
