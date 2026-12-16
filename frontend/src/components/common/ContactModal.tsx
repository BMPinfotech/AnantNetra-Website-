"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, m } from "framer-motion";
import { Mail, MapPin, Phone, Rocket, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type ContactModalContextValue = {
  isOpen: boolean;
  openContactModal: (department?: string) => void;
  closeContactModal: () => void;
};

const ContactModalContext = createContext<ContactModalContextValue | null>(
  null,
);

export function useContactModal(): ContactModalContextValue {
  const ctx = useContext(ContactModalContext);
  if (!ctx) {
    throw new Error("useContactModal must be used within ContactModalProvider");
  }
  return ctx;
}

type ContactFields = {
  name: string;
  email: string;
  department: string;
  message: string;
};

type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[\p{L}\s'.-]+$/u;

function validateContact(values: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const department = values.department.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = "Full name is required.";
  } else if (name.length < 2) {
    errors.name = "Please enter at least 2 characters.";
  } else if (name.length > 100) {
    errors.name = "Full name must be 100 characters or fewer.";
  } else if (!NAME_REGEX.test(name)) {
    errors.name = "Please enter a valid name.";
  }

  if (!email) {
    errors.email = "Email address is required.";
  } else if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!department) {
    errors.department = "Please select a department.";
  }

  if (!message) {
    errors.message = "Message is required.";
  } else if (message.length < 10) {
    errors.message = "Please enter at least 10 characters.";
  } else if (message.length > 2000) {
    errors.message = "Message must be 2000 characters or fewer.";
  }

  return errors;
}

export function ContactModalTrigger({
  children,
  className,
  department,
}: {
  children: React.ReactNode;
  className?: string;
  department?: string;
}) {
  const { openContactModal } = useContactModal();

  return (
    <button
      type="button"
      onClick={() => openContactModal(department)}
      className={cn("cursor-pointer", className)}
    >
      {children}
    </button>
  );
}

export function ContactModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultDepartment, setDefaultDepartment] = useState("");

  const openContactModal = useCallback((department?: string) => {
    setDefaultDepartment(department ?? "");
    setIsOpen(true);
  }, []);

  const closeContactModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Safety net: intercept any click on a link pointing to /contact
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href='/contact']");
      if (anchor) {
        event.preventDefault();
        openContactModal();
      }
    };

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, [openContactModal]);

  return (
    <ContactModalContext.Provider
      value={{ isOpen, openContactModal, closeContactModal }}
    >
      {children}
      <ContactModalDialog
        isOpen={isOpen}
        defaultDepartment={defaultDepartment}
        onClose={closeContactModal}
      />
    </ContactModalContext.Provider>
  );
}

function ContactModalDialog({
  isOpen,
  defaultDepartment,
  onClose,
}: {
  isOpen: boolean;
  defaultDepartment: string;
  onClose: () => void;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [department, setDepartment] = useState<string>("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      const timerId = window.setTimeout(() => {
        setDepartment(defaultDepartment);
        setErrors({});
        setStatus(null);
      }, 0);
      return () => window.clearTimeout(timerId);
    }
  }, [isOpen, defaultDepartment]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const clearFieldError = useCallback((field: keyof ContactFields) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (isSubmitting) return;

      const form = e.currentTarget;
      const rawData = new FormData(form);
      const values: ContactFields = {
        name: String(rawData.get("name") || ""),
        email: String(rawData.get("email") || ""),
        department,
        message: String(rawData.get("message") || ""),
      };

      const validationErrors = validateContact(values);
      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        setStatus({
          type: "error",
          text: "Please fix the highlighted fields before submitting.",
        });
        return;
      }

      setErrors({});
      setIsSubmitting(true);
      setStatus(null);

      const formData = new FormData();
      formData.append("name", values.name.trim());
      formData.append("email", values.email.trim());
      formData.append("department", values.department);
      formData.append("message", values.message.trim());

      const accessKey =
        process.env.NEXT_PUBLIC_FORM_ACCESS_KEY_For_Contact || "";
      formData.append("access_key", accessKey);
      formData.append("subject", "New Contact Form Submission");
      formData.append("from_name", values.name.trim() || "AnantNetra Web Form");
      formData.append("replyto", values.email.trim());
      formData.append(
        "auto_response",
        "Hi {name}, thanks for contacting AnantNetra! We’ve received your message and will get back to you shortly.",
      );

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();

        if (data.success) {
          setStatus({ type: "success", text: "Message sent successfully!" });
          form.reset();
          setDepartment("");
        } else {
          setStatus({
            type: "error",
            text: data.message || "Something went wrong. Please try again.",
          });
        }
      } catch {
        setStatus({
          type: "error",
          text: "Connection error. Please try again.",
        });
      } finally {
        setIsSubmitting(false);
      }
    },
    [department, isSubmitting],
  );

  const handleCancel = useCallback(() => {
    formRef.current?.reset();
    setDepartment("");
    setErrors({});
    setStatus(null);
    onClose();
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <m.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-3xl border border-line-dark bg-brand-ink shadow-2xl shadow-black/70"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/60 to-transparent"
            />

            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line-dark/80 bg-brand-ink/95 px-6 py-4 backdrop-blur-md sm:px-8 sm:py-5">
              <div>
                <span className="brand-eyebrow inline-flex items-center gap-2 text-brand-accent">
                  <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
                  Get In Touch
                </span>
                <h2
                  id="contact-modal-title"
                  className="brand-heading mt-1 text-xl sm:text-2xl text-brand-text"
                >
                  Let&apos;s build something amazing together
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-dark bg-brand-surface/50 text-brand-muted transition-colors hover:border-brand-accent/50 hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Compact Direct Contact Bar */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-2.5 rounded-xl border border-line-dark bg-brand-surface/40 px-3.5 py-2.5 text-xs text-brand-muted transition-colors hover:border-brand-accent/40 hover:text-brand-text"
                >
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span className="truncate">{site.email}</span>
                </a>
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-2.5 rounded-xl border border-line-dark bg-brand-surface/40 px-3.5 py-2.5 text-xs text-brand-muted transition-colors hover:border-brand-accent/40 hover:text-brand-text"
                >
                  <Phone
                    className="h-3.5 w-3.5 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span className="truncate">{site.phone}</span>
                </a>
                <div className="flex items-center gap-2.5 rounded-xl border border-line-dark bg-brand-surface/40 px-3.5 py-2.5 text-xs text-brand-muted">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-brand-lavender"
                    aria-hidden="true"
                  />
                  <span className="truncate">{site.location}</span>
                </div>
              </div>

              {/* Contact Form */}
              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <FieldGroup className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field data-invalid={Boolean(errors.name) || undefined}>
                      <FieldContent>
                        <FieldLabel htmlFor="modal-contact-name">
                          Full Name
                        </FieldLabel>
                      </FieldContent>
                      <div className="w-full space-y-1">
                        <Input
                          id="modal-contact-name"
                          name="name"
                          placeholder="Your Full Name"
                          required
                          minLength={2}
                          maxLength={100}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "modal-name-error" : undefined
                          }
                          onChange={() => clearFieldError("name")}
                        />
                        <FieldError id="modal-name-error">
                          {errors.name}
                        </FieldError>
                      </div>
                    </Field>

                    <Field data-invalid={Boolean(errors.email) || undefined}>
                      <FieldContent>
                        <FieldLabel htmlFor="modal-contact-email">
                          Email
                        </FieldLabel>
                      </FieldContent>
                      <div className="w-full space-y-1">
                        <Input
                          id="modal-contact-email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          required
                          maxLength={254}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "modal-email-error" : undefined
                          }
                          onChange={() => clearFieldError("email")}
                        />
                        <FieldError id="modal-email-error">
                          {errors.email}
                        </FieldError>
                      </div>
                    </Field>
                  </div>

                  <Field data-invalid={Boolean(errors.department) || undefined}>
                    <FieldLabel>Department</FieldLabel>
                    <Select
                      name="department"
                      value={department}
                      onValueChange={(value) => {
                        setDepartment(value);
                        clearFieldError("department");
                      }}
                    >
                      <SelectTrigger
                        aria-invalid={Boolean(errors.department)}
                        aria-describedby={
                          errors.department ? "modal-dept-error" : undefined
                        }
                      >
                        <SelectValue placeholder="Choose department" />
                      </SelectTrigger>
                      <SelectContent className="z-[120]">
                        <SelectItem value="careers">Careers</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="sales">Sales</SelectItem>
                        <SelectItem value="support">Customer Support</SelectItem>
                        <SelectItem value="hr">Human Resources</SelectItem>
                        <SelectItem value="operations">Operations</SelectItem>
                      </SelectContent>
                    </Select>
                    <FieldError id="modal-dept-error">
                      {errors.department}
                    </FieldError>
                  </Field>

                  <Field data-invalid={Boolean(errors.message) || undefined}>
                    <FieldContent>
                      <FieldLabel htmlFor="modal-contact-message">
                        Message
                      </FieldLabel>
                    </FieldContent>
                    <div className="w-full space-y-1">
                      <Textarea
                        id="modal-contact-message"
                        name="message"
                        placeholder="Hey team, I’d like to discuss a project idea..."
                        required
                        minLength={10}
                        maxLength={2000}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "modal-message-error" : undefined
                        }
                        onChange={() => clearFieldError("message")}
                        className="min-h-28 w-full resize-none"
                      />
                      <FieldError id="modal-message-error">
                        {errors.message}
                      </FieldError>
                    </div>
                  </Field>

                  <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      disabled={isSubmitting}
                      onClick={handleCancel}
                      className="w-full sm:w-auto"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      {isSubmitting ? "Sending..." : "Submit"}
                    </Button>
                  </div>

                  <AnimatePresence>
                    {status ? (
                      <m.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                        role="status"
                        className={cn(
                          "pt-1 text-center text-sm font-medium",
                          status.type === "error"
                            ? "text-destructive"
                            : "text-brand-accent",
                        )}
                      >
                        {status.text}
                      </m.p>
                    ) : null}
                  </AnimatePresence>
                </FieldGroup>
              </form>
            </div>
          </m.div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}
