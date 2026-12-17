"use client";

import { memo, useCallback, useEffect, useState } from "react";
import { m } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiMedium,
  SiQuora,
  SiReddit,
  SiThreads,
  SiX,
  SiYoutube,
} from "react-icons/si";

import { MotionReveal } from "@/components/motion/MotionPrimitives";
import { useContactModal } from "@/components/common/ContactModal";
import { site } from "@/lib/site";

const linkGroups = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Founder", href: "/founder" },
      // { label: "Events", href: "/events" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Cybersecurity", href: "/services/cyber-security" },
      { label: "Technology Consulting", href: "/services/it-consulting" },
      { label: "Business Consultancy", href: "/services/business-consulting" },
      { label: "Incident Response", href: "/incident-response" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "QUANTIQEN", href: "/quantiqen" },
      { label: "NetraSecure AI", href: "/netrasecure-ai", badge: "Coming Soon" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Cybersecurity Resources", href: "/services/cyber-security" },
      { label: "Insights", href: "" },
      { label: "Events", href: "/events" },
      { label: "FAQ's", href: "/quantiqen?faq=open" },
    ],
  },
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const focusRingClass =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink";

const FooterLink = memo(function FooterLink({
  href,
  label,
  badge,
}: {
  href: string;
  label: string;
  badge?: string;
}) {
  const { openContactModal } = useContactModal();

  if (href === "/contact") {
    return (
      <li>
        <button
          type="button"
          onClick={() => openContactModal()}
          className={`inline-flex cursor-pointer items-center gap-2 text-[13px] sm:text-sm text-brand-text/80 transition-colors duration-200 hover:text-brand-accent ${focusRingClass}`}
        >
          <span>{label}</span>
        </button>
      </li>
    );
  }

  if (!href) {
    return (
      <li>
        <span className="inline-flex items-center gap-2 text-[13px] sm:text-sm text-brand-text/60 cursor-default">
          <span>{label}</span>
          {badge ? (
            <span className="rounded-full border border-brand-lavender/30 bg-brand-lavender/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-lavender">
              {badge}
            </span>
          ) : null}
        </span>
      </li>
    );
  }

  return (
    <li>
      <Link
        href={href}
        className={`inline-flex items-center gap-2 text-[13px] sm:text-sm text-brand-text/80 transition-colors duration-200 hover:text-brand-accent ${focusRingClass}`}
      >
        <span>{label}</span>
        {badge ? (
          <span className="rounded-full border border-brand-lavender/30 bg-brand-lavender/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-brand-lavender">
            {badge}
          </span>
        ) : null}
      </Link>
    </li>
  );
});

const SocialLink = memo(function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const isExternal = href.startsWith("http");

  return (
    <m.a
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.95 }}
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line-dark bg-white/[0.02] text-brand-muted transition-colors duration-200 hover:border-brand-accent/50 hover:bg-brand-accent/10 hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink"
    >
      {children}
    </m.a>
  );
});

function Footer() {
  const [copiedField, setCopiedField] = useState<"email" | "cin" | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [newsletterFeedback, setNewsletterFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const toggleGroup = useCallback((title: string) => {
    setOpenGroup((prev) => (prev === title ? null : title));
  }, []);

  const handleCopy = useCallback((text: string, field: "email" | "cin") => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    }
  }, []);

  const handleSubscribe = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (submitting) return;

      const trimmed = newsletterEmail.trim();
      if (!trimmed || !EMAIL_REGEX.test(trimmed)) {
        setNewsletterFeedback({
          type: "error",
          text: "Please enter a valid email address.",
        });
        return;
      }

      setSubmitting(true);
      setNewsletterFeedback(null);

      const accessKey =
        process.env.NEXT_PUBLIC_FORM_ACCESS_KEY_For_Contact || "";

      if (!accessKey) {
        setSubmitting(false);
        setNewsletterFeedback({
          type: "error",
          text: "Newsletter signup is currently unavailable. Please email us directly.",
        });
        return;
      }

      try {
        const formData = new FormData();
        formData.append("access_key", accessKey);
        formData.append("email", trimmed);
        formData.append("subject", "New Newsletter Subscription");
        formData.append("from_name", "AnantNetra Newsletter");

        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });
        const data = await response.json();

        if (data.success) {
          setNewsletterEmail("");
          setNewsletterFeedback({
            type: "success",
            text: "Subscribed — we’ll keep you updated.",
          });
        } else {
          setNewsletterFeedback({
            type: "error",
            text:
              data.message || "Unable to subscribe right now. Please try again.",
          });
        }
      } catch {
        setNewsletterFeedback({
          type: "error",
          text: "Connection error. Please try again.",
        });
      } finally {
        setSubmitting(false);
      }
    },
    [newsletterEmail, submitting],
  );

  return (
    <footer className="relative overflow-hidden border-t border-line-dark bg-brand-ink text-brand-text">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/40 to-transparent" />
      <div className="brand-grid-pattern pointer-events-none absolute inset-0 opacity-15" />
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(244,123,53,0.06)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(155,139,191,0.07)_0%,transparent_70%)]" />

      <MotionReveal y={10} className="relative z-10">
        {/* Top Band: Brand + Newsletter + Socials on Left, Open Nav Columns on Right */}
        <div className="brand-container py-10 sm:py-12">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-14">
            {/* Left Brand Column */}
            <div className="w-full lg:max-w-[400px] shrink-0">
              <Link
                href="/"
                className="group inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                <Image
                  src="/lightLogo.svg"
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain transition-transform duration-200 group-hover:scale-105"
                />
                <span className="font-heading text-lg font-semibold tracking-tight text-brand-text">
                  {site.name}
                </span>
              </Link>

              <p className="mt-2.5 text-xs sm:text-[13px] text-brand-muted">
                Beyond technology. Towards tomorrow.
              </p>

              {/* Newsletter Form */}
              <div className="mt-5">
                <label
                  htmlFor="footer-newsletter-email"
                  className="block text-xs sm:text-[13px] text-brand-muted"
                >
                  Subscribe to our newsletter
                </label>

                <form
                  onSubmit={handleSubscribe}
                  noValidate
                  className="mt-2.5 flex h-11 w-full overflow-hidden rounded-lg border border-line-dark bg-brand-surface/40 transition-colors focus-within:border-brand-accent/60"
                >
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterFeedback) setNewsletterFeedback(null);
                    }}
                    placeholder="Your email"
                    aria-label="Email address for newsletter"
                    className="min-w-0 flex-1 bg-transparent px-3.5 text-sm text-brand-text placeholder:text-brand-muted/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="shrink-0 cursor-pointer bg-brand-accent px-4 sm:px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-ink transition-colors hover:bg-brand-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-ink disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? "Sending" : "Subscribe"}
                  </button>
                </form>

                {newsletterFeedback ? (
                  <p
                    role="status"
                    className={
                      newsletterFeedback.type === "error"
                        ? "mt-2 text-xs text-red-400"
                        : "mt-2 text-xs text-emerald-400"
                    }
                  >
                    {newsletterFeedback.text}
                  </p>
                ) : null}
              </div>

              {/* Social Icons Row */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <SocialLink href={site.social.linkedin} label="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </SocialLink>
                <SocialLink href={site.social.instagram} label="Instagram">
                  <SiInstagram className="h-4 w-4" />
                </SocialLink>
                <SocialLink href={site.social.youtube} label="YouTube">
                  <SiYoutube className="h-4 w-4" />
                </SocialLink>
                <SocialLink href={site.social.x} label="X (Twitter)">
                  <SiX className="h-3.5 w-3.5" />
                </SocialLink>
                <SocialLink href={site.social.facebook} label="Facebook">
                  <SiFacebook className="h-4 w-4" />
                </SocialLink>
                <SocialLink href={site.social.threads} label="Threads">
                  <SiThreads className="h-4 w-4" />
                </SocialLink>
                <SocialLink href={site.social.medium} label="Medium">
                  <SiMedium className="h-4 w-4" />
                </SocialLink>
                <SocialLink href={site.social.quora} label="Quora">
                  <SiQuora className="h-4 w-4" />
                </SocialLink>
                <SocialLink href={site.social.reddit} label="Reddit">
                  <SiReddit className="h-4 w-4" />
                </SocialLink>
                <SocialLink href={`mailto:${site.email}`} label="Email">
                  <Mail className="h-4 w-4" />
                </SocialLink>
              </div>
            </div>

            {/* Right Navigation Columns (4 accordion rows on mobile, 4 open columns on sm+) */}
            {isMobile ? (
              <div className="grid grid-cols-1 border-t border-line-dark">
                {linkGroups.map((group) => {
                  const isOpen = openGroup === group.title;
                  const panelId = `footer-nav-${group.title.toLowerCase()}`;

                  return (
                    <nav
                      key={group.title}
                      aria-label={group.title}
                      className="border-b border-line-dark"
                    >
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.title)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className={`flex w-full cursor-pointer items-center justify-between py-3 text-left ${focusRingClass}`}
                      >
                        <span
                          className={`font-mono text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                            isOpen ? "text-brand-text" : "text-brand-muted"
                          }`}
                        >
                          {group.title}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            isOpen
                              ? "rotate-180 text-brand-accent"
                              : "text-brand-muted"
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen ? (
                        <ul id={panelId} className="space-y-2.5 pb-4 pt-1">
                          {group.links.map((link) => (
                            <FooterLink
                              key={`${group.title}-${link.label}`}
                              href={link.href}
                              label={link.label}
                              badge={"badge" in link ? link.badge : undefined}
                            />
                          ))}
                        </ul>
                      ) : null}
                    </nav>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-8 gap-y-9 sm:grid-cols-4 lg:gap-x-10 xl:gap-x-14">
                {linkGroups.map((group) => (
                  <nav key={group.title} aria-label={group.title}>
                    <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand-muted">
                      {group.title}
                    </h2>
                    <ul className="mt-4 space-y-2.5">
                      {group.links.map((link) => (
                        <FooterLink
                          key={`${group.title}-${link.label}`}
                          href={link.href}
                          label={link.label}
                          badge={"badge" in link ? link.badge : undefined}
                        />
                      ))}
                    </ul>
                  </nav>
                ))}
              </div>
            )}
          </div>

          {/* Contact Info Line (Left) + Startup India / MCA & Legal Links (Centered on Mobile, Right on Desktop) */}
          <div className="mt-8 flex flex-col gap-4 text-xs text-brand-muted lg:flex-row lg:items-end lg:justify-between lg:gap-6">
            <div className="flex flex-col items-start gap-2">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="inline-flex items-center gap-1.5">
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${site.email}`}
                    className={`hover:text-brand-text ${focusRingClass}`}
                  >
                    {site.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(site.email, "email")}
                    title="Copy email"
                    aria-label="Copy email address"
                    className="inline-flex h-5 w-5 items-center justify-center rounded text-brand-muted/80 transition-colors hover:bg-white/10 hover:text-brand-accent"
                  >
                    {copiedField === "email" ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </button>
                </span>

                <a
                  href={site.phoneHref}
                  className={`inline-flex items-center gap-1.5 hover:text-brand-text ${focusRingClass}`}
                >
                  <Phone
                    className="h-3.5 w-3.5 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>{site.phone}</span>
                </a>
              </div>

              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-brand-lavender"
                  aria-hidden="true"
                />
                <span>{site.location}</span>
              </span>
            </div>

            <div className="flex flex-col items-center gap-2 text-center lg:items-end lg:text-right">
              <button
                type="button"
                onClick={() => handleCopy(site.cin, "cin")}
                title="Click to copy CIN"
                className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded px-1 py-0.5 font-mono text-[11px] text-brand-muted transition-colors hover:bg-white/5 hover:text-brand-text ${focusRingClass}`}
              >
                <span>Startup India · MCA · CIN: {site.cin}</span>
                {copiedField === "cin" ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : null}
              </button>

              <div className="flex flex-col items-center gap-2 lg:items-end">
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-end">
                  <Link
                    href="/privacy-policy"
                    className={`hover:text-brand-text ${focusRingClass}`}
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms"
                    className={`hover:text-brand-text ${focusRingClass}`}
                  >
                    Terms &amp; Conditions
                  </Link>
                  <Link
                    href="/incident-response"
                    className={`font-medium text-brand-accent hover:text-brand-text ${focusRingClass}`}
                  >
                    Report an Incident
                  </Link>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-end">
                  <Link
                    href="/quantiqen-privacy"
                    className={`hover:text-brand-text ${focusRingClass}`}
                  >
                    QUANTIQEN Privacy
                  </Link>
                  <Link
                    href="/employee-rules"
                    className={`hover:text-brand-text ${focusRingClass}`}
                  >
                    Employee Rules
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-line-dark">
          <div className="brand-container flex items-center justify-center py-5 text-xs text-brand-muted lg:py-6">
            <p className="text-center">{site.copyright}</p>
          </div>
        </div>
      </MotionReveal>
    </footer>
  );
}

export default memo(Footer);