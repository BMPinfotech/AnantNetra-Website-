"use client";

import React, { useState, useEffect, useCallback, useMemo, memo } from "react";
import { AnimatePresence, m } from "framer-motion";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  ShieldAlert,
  ShieldCheck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/brand/StatusPill";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import { useContactModal } from "@/components/common/ContactModal";

type NavItem = {
  label: string;
  href: string;
  description?: string;
  status?: "available" | "coming-soon";
  disabled?: boolean;
};

const services: NavItem[] = [
  {
    label: "Cybersecurity",
    href: "/services/cyber-security",
    description: "Assessments, audits and practical security advisory.",
  },
  {
    label: "Technology Consulting",
    href: "/services/it-consulting",
    description: "Strategy, engineering and cloud architecture.",
  },
  {
    label: "Business Consultancy",
    href: "/services/business-consulting",
    description: "Operational clarity and sustainable growth.",
  },
];

const products: NavItem[] = [
  {
    label: "QUANTIQEN",
    href: "/quantiqen",
    description: "Security Decision Infrastructure platform.",
    status: "available",
  },
  {
    label: "NetraSecure AI",
    href: "/netrasecure-ai",
    description: "AI-powered cybersecurity assistant.",
    status: "coming-soon",
  },
];

const company: NavItem[] = [
  {
    label: "About Us",
    href: "/about-us",
    description: "Who we are and what we are building.",
  },
  {
    label: "Founder",
    href: "/founder",
    description: "Leadership vision and engineering principles.",
  },
  {
    label: "Events",
    href: "/events",
    description: "Upcoming activities and company updates.",
  },
];

const resources: NavItem[] = [
  {
    label: "Blog",
    href: "/blog",
    description: "Insights on AI, security, engineering and innovation.",
  },
  {
    label: "Knowledge Base",
    href: "/knowledge-base",
    description: "Comprehensive resources and documentation.",
    status: "coming-soon",
    disabled: true,
  },
  {
    label: "Press Release",
    href: "/press-release",
    description: "Latest company announcements and media coverage.",
    status: "coming-soon",
    disabled: true,
  },
  {
    label: "Whitepapers",
    href: "/whitepapers",
    description: "In-depth analysis and research on industry topics.",
    status: "coming-soon",
    disabled: true,
  },
];

function isActivePath(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

function getActiveHref(pathname: string, items: NavItem[]): string | null {
  const match = items.find(
    (item) => !item.disabled && isActivePath(pathname, item.href),
  );
  return match ? match.href : null;
}

const statusLabel = {
  available: "Available",
  "coming-soon": "Coming Soon",
} as const;

// --- Memoized Desktop Sub-components ---

const DesktopMenu = memo(function DesktopMenu({
  label,
  items,
  activeHref,
  align = "left",
}: {
  label: string;
  items: NavItem[];
  activeHref: string | null;
  align?: "left" | "right";
}) {
  const isActive = activeHref !== null;
  const { openContactModal } = useContactModal();

  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger
        className={cn(
          "h-9 rounded-full px-2.5 py-1.5 text-[13px] font-medium tracking-wide whitespace-nowrap transition-all duration-200 hover:bg-white/[0.06] hover:text-brand-text data-[state=open]:bg-white/[0.07] data-[state=open]:text-brand-text 2xl:px-3.5",
          isActive ? "bg-white/[0.06] text-brand-text" : "text-brand-muted",
        )}
      >
        <span className="inline-flex items-center gap-1.5">
          {isActive ? (
            <span className="h-1 w-1 rounded-full bg-brand-accent" aria-hidden="true" />
          ) : null}
          <span>{label}</span>
        </span>
      </NavigationMenuTrigger>
      <NavigationMenuContent
        className={cn(
          "w-[340px] rounded-2xl border border-line-dark/90 bg-brand-ink/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl lg:w-[370px]",
          align === "right" ? "md:left-auto md:right-0" : "md:left-0",
        )}
      >
        <ul className="divide-y divide-line-dark/50">
          {items.map((item) => {
            const itemActive = !item.disabled && activeHref === item.href;

            if (item.disabled) {
              return (
                <li key={item.href}>
                  <div
                    aria-disabled="true"
                    className="cursor-default select-none rounded-xl p-3 opacity-75"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-brand-text">
                        {item.label}
                      </span>
                      {item.status ? (
                        <StatusPill status={item.status}>
                          {statusLabel[item.status]}
                        </StatusPill>
                      ) : null}
                    </div>
                    {item.description ? (
                      <span className="mt-0.5 block text-xs leading-relaxed text-brand-muted">
                        {item.description}
                      </span>
                    ) : null}
                  </div>
                </li>
              );
            }

            return (
              <li key={item.href}>
                <NavigationMenuLink
                  asChild
                  className={cn(
                    "group/item rounded-xl p-3 transition-all duration-200 hover:bg-white/[0.05] focus-visible:ring-2 focus-visible:ring-brand-accent",
                    itemActive && "bg-white/[0.06]",
                  )}
                >
                  {item.href === "/contact" ? (
                    <button
                      type="button"
                      onClick={() => openContactModal()}
                      className="w-full cursor-pointer text-left"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-brand-text transition-colors group-hover/item:text-brand-accent">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 -translate-x-1 text-brand-muted opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:text-brand-accent group-hover/item:opacity-100"
                          aria-hidden="true"
                        />
                      </div>
                      {item.description ? (
                        <span className="mt-0.5 block text-xs leading-relaxed text-brand-muted">
                          {item.description}
                        </span>
                      ) : null}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      data-active={itemActive ? "true" : undefined}
                      aria-current={itemActive ? "page" : undefined}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-brand-text transition-colors group-hover/item:text-brand-accent">
                          {item.label}
                        </span>
                        {item.status ? (
                          <StatusPill status={item.status}>
                            {statusLabel[item.status]}
                          </StatusPill>
                        ) : (
                          <ArrowUpRight
                            className="h-3.5 w-3.5 -translate-x-1 text-brand-muted opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:text-brand-accent group-hover/item:opacity-100"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      {item.description ? (
                        <span className="mt-0.5 block text-xs leading-relaxed text-brand-muted">
                          {item.description}
                        </span>
                      ) : null}
                    </Link>
                  )}
                </NavigationMenuLink>
              </li>
            );
          })}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
});

// --- Separate Security Quick Actions (Below-Navbar Bottom-Right at Top, Top-Right When Scrolled) ---

const BlinkingIncidentIcon = memo(function BlinkingIncidentIcon({
  className,
}: {
  className?: string;
}) {
  return (
    <m.span
      aria-hidden="true"
      animate={{ opacity: [1, 0.2, 1], scale: [1, 1.12, 1] }}
      transition={{ duration: 1.25, repeat: Infinity, ease: "easeInOut" }}
      className="inline-flex shrink-0 items-center justify-center"
    >
      <ShieldAlert className={className} aria-hidden="true" />
    </m.span>
  );
});

const SecurityQuickActions = memo(function SecurityQuickActions({
  pathname,
  topRight = false,
}: {
  pathname: string;
  topRight?: boolean;
}) {
  const advisoryActive = isActivePath(pathname, "/services/cyber-security");

  const basePillClass = cn(
    "group inline-flex cursor-pointer items-center whitespace-nowrap rounded-full border font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
    topRight
      ? "h-10 gap-1.5 px-3 text-[11px] shadow-[0_16px_48px_-12px_rgba(0,0,0,0.75)] backdrop-blur-xl 2xl:px-3.5 2xl:text-xs"
      : "gap-1.5 px-3 py-1.5 text-[11px] shadow-lg shadow-black/40 sm:px-3.5 sm:text-xs md:backdrop-blur-xl",
  );

  return (
    <div className="flex shrink-0 flex-nowrap items-center justify-end gap-1.5 2xl:gap-2">
      <Link
        href="/incident-response"
        className={cn(
          basePillClass,
          topRight
            ? "border-brand-accent/45 bg-brand-ink/85 text-brand-accent hover:border-brand-accent hover:bg-brand-surface"
            : "border-brand-accent/45 bg-brand-ink/95 text-brand-accent hover:border-brand-accent hover:bg-brand-surface md:bg-brand-ink/90",
        )}
      >
        <BlinkingIncidentIcon className="h-3.5 w-3.5 shrink-0" />
        <span>Report an Incident</span>
      </Link>

      <Link
        href="/services/cyber-security"
        aria-current={advisoryActive ? "page" : undefined}
        className={cn(
          basePillClass,
          advisoryActive
            ? "border-brand-lavender bg-brand-surface text-brand-lavender"
            : topRight
              ? "border-brand-lavender/40 bg-brand-ink/85 text-brand-text hover:border-brand-lavender hover:bg-brand-surface hover:text-brand-lavender"
              : "border-brand-lavender/40 bg-brand-ink/95 text-brand-text hover:border-brand-lavender hover:bg-brand-surface hover:text-brand-lavender md:bg-brand-ink/90",
        )}
      >
        <ShieldCheck
          className="h-3.5 w-3.5 shrink-0 text-brand-lavender"
          aria-hidden="true"
        />
        <span>Threat Advisory</span>
      </Link>
    </div>
  );
});

// --- Mobile Sub-menu logic ---

type MobileRow =
  | {
      id: string;
      label: string;
      href: string;
      accent?: boolean;
      items?: undefined;
    }
  | {
      id: string;
      label: string;
      items: NavItem[];
      href?: undefined;
      accent?: undefined;
    };

const mobileRows: MobileRow[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "services", label: "Services", items: services },
  { id: "products", label: "Products", items: products },
  { id: "company", label: "Company", items: company },
  { id: "resources", label: "Resources", items: resources },
  { id: "contact", label: "Contact Us", href: "/contact" },
  {
    id: "incident",
    label: "Report an Incident",
    href: "/incident-response",
    accent: true,
  },
];

const MobileMenu = memo(function MobileMenu({
  pathname,
  openSection,
  onToggleSection,
  onClose,
}: {
  pathname: string;
  openSection: string | null;
  onToggleSection: (section: string) => void;
  onClose: () => void;
}) {
  const { openContactModal } = useContactModal();
  return (
    <m.div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
      className="fixed inset-0 z-[60] flex h-[100dvh] flex-col bg-brand-ink text-brand-text md:hidden"
    >
      {/* Top Bar matching Persist full-screen mobile menu */}
      <div className="flex items-center justify-between border-b border-line-dark px-5 py-3.5 sm:px-6">
        <Link
          href="/"
          onClick={onClose}
          aria-label={`${site.name} home`}
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
        >
          <Image
            src="/images/brand/logo-light.svg"
            alt={`${site.name} logo`}
            width={40}
            height={40}
            className="h-9 w-9 object-contain"
          />
          <span className="font-heading text-lg font-semibold tracking-tight text-brand-text">
            {site.shortName}
          </span>
        </Link>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onClose}
          aria-label="Close menu"
          className="h-10 w-10 rounded-xl border border-line-dark bg-brand-surface/50 text-brand-text hover:bg-brand-surface focus-visible:ring-2 focus-visible:ring-brand-accent"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>

      {/* Scrollable Numbered Navigation List */}
      <nav
        aria-label="Mobile"
        className="flex-1 overflow-y-auto overscroll-contain px-5 py-2 sm:px-6"
      >
        <ul className="divide-y divide-line-dark/70">
          {mobileRows.map((row, idx) => {
            if (row.items) {
              const expanded = openSection === row.id;
              const sectionActive = row.items.some(
                (item) => !item.disabled && isActivePath(pathname, item.href),
              );

              return (
                <m.li
                  key={row.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.24,
                    delay: idx * 0.035,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => onToggleSection(row.id)}
                    aria-expanded={expanded}
                    aria-controls={`mobile-${row.id}`}
                    className="group flex w-full items-center justify-between rounded-md py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    <span
                      className={cn(
                        "font-heading text-[21px] font-normal tracking-tight transition-colors group-hover:text-brand-text",
                        expanded || sectionActive
                          ? "text-brand-text"
                          : "text-brand-muted",
                      )}
                    >
                      {row.label}
                    </span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 text-brand-muted transition-transform duration-200",
                        expanded && "rotate-180 text-brand-accent",
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {expanded ? (
                      <m.ul
                        id={`mobile-${row.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                        className="space-y-1 overflow-hidden pb-4 pl-3"
                      >
                        {row.items.map((item) => {
                          const itemActive =
                            !item.disabled && isActivePath(pathname, item.href);

                          if (item.disabled) {
                            return (
                              <li key={item.href}>
                                <div
                                  aria-disabled="true"
                                  className="flex cursor-default select-none items-center justify-between gap-3 rounded-lg py-2 pr-2 text-sm text-brand-muted opacity-75"
                                >
                                  <span className="truncate">{item.label}</span>
                                  {item.status ? (
                                    <StatusPill
                                      status={item.status}
                                      className="shrink-0"
                                    >
                                      {statusLabel[item.status]}
                                    </StatusPill>
                                  ) : null}
                                </div>
                              </li>
                            );
                          }

                          return (
                            <li key={item.href}>
                              {item.href === "/contact" ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    onClose();
                                    openContactModal();
                                  }}
                                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg py-2 pr-2 text-left text-sm text-brand-muted transition-colors hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                                >
                                  <span className="truncate">{item.label}</span>
                                </button>
                              ) : (
                                <Link
                                  href={item.href}
                                  onClick={onClose}
                                  aria-current={itemActive ? "page" : undefined}
                                  className={cn(
                                    "flex items-center justify-between gap-3 rounded-lg py-2 pr-2 text-sm transition-colors hover:text-brand-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
                                    itemActive
                                      ? "font-medium text-brand-accent"
                                      : "text-brand-muted",
                                  )}
                                >
                                  <span className="truncate">{item.label}</span>
                                  {item.status ? (
                                    <StatusPill
                                      status={item.status}
                                      className="shrink-0"
                                    >
                                      {statusLabel[item.status]}
                                    </StatusPill>
                                  ) : null}
                                </Link>
                              )}
                            </li>
                          );
                        })}
                      </m.ul>
                    ) : null}
                  </AnimatePresence>
                </m.li>
              );
            }

            const itemActive = isActivePath(pathname, row.href);

            return (
              <m.li
                key={row.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.24,
                  delay: idx * 0.035,
                  ease: EASE_OUT_EXPO,
                }}
              >
                {row.href === "/contact" ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      openContactModal();
                    }}
                    className="group flex w-full cursor-pointer items-center justify-between rounded-md py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    <span className="font-heading text-[21px] font-normal tracking-tight text-brand-muted transition-colors group-hover:text-brand-text">
                      {row.label}
                    </span>
                  </button>
                ) : (
                  <Link
                    href={row.href}
                    onClick={onClose}
                    aria-current={itemActive ? "page" : undefined}
                    className="group flex items-center justify-between rounded-md py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                  >
                    <span
                      className={cn(
                        "font-heading text-[21px] font-normal tracking-tight transition-colors group-hover:text-brand-text",
                        row.accent
                          ? "text-brand-accent"
                          : itemActive
                            ? "text-brand-text"
                            : "text-brand-muted",
                      )}
                    >
                      {row.label}
                    </span>
                    {row.accent ? (
                      <BlinkingIncidentIcon className="h-4 w-4 shrink-0 text-brand-accent" />
                    ) : null}
                  </Link>
                )}
              </m.li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Pill CTA */}
      <div className="border-t border-line-dark/70 px-5 py-4 sm:px-6">
        <button
          type="button"
          onClick={() => {
            onClose();
            openContactModal();
          }}
          className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-brand-accent/60 bg-brand-accent/10 px-6 font-heading text-sm font-semibold text-brand-text transition-all duration-200 hover:bg-brand-accent hover:text-brand-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
        >
          <span>Talk to Us</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </m.div>
  );
});

function ClientNavbar() {
  const pathname = usePathname();
  const { openContactModal } = useContactModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      setMobileOpen(false);
      setOpenSection(null);
    }, 0);
    return () => window.clearTimeout(timerId);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setOpenSection(null);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpen(false);
        setOpenSection(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleViewportChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleViewportChange);
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const handleMobileToggle = useCallback(() => {
    setMobileOpen((prev) => !prev);
    setOpenSection(null);
  }, []);

  const handleMobileClose = useCallback(() => {
    setMobileOpen(false);
    setOpenSection(null);
  }, []);

  const handleToggleSection = useCallback((section: string) => {
    setOpenSection((prev) => (prev === section ? null : section));
  }, []);

  const servicesActiveHref = useMemo(
    () => getActiveHref(pathname, services),
    [pathname],
  );
  const productsActiveHref = useMemo(
    () => getActiveHref(pathname, products),
    [pathname],
  );
  const companyActiveHref = useMemo(
    () => getActiveHref(pathname, company),
    [pathname],
  );
  const resourcesActiveHref = useMemo(
    () => getActiveHref(pathname, resources),
    [pathname],
  );

  const headerClass = useMemo(() => {
    return cn(
      "fixed left-0 right-0 z-50 overflow-visible",
      scrolled ? "top-3 px-3 sm:px-5 2xl:px-6" : "top-0 px-0",
    );
  }, [scrolled]);

  if (pathname === "/incident-response") return null;

  return (
    <>
      <header className={headerClass}>
        <div
          className={cn(
            "w-full",
            scrolled &&
              "flex items-center justify-between gap-2 sm:gap-3 2xl:grid 2xl:grid-cols-[1fr_auto_1fr] 2xl:items-center 2xl:gap-4",
          )}
        >
          {scrolled ? (
            <div className="hidden 2xl:block" aria-hidden="true" />
          ) : null}

          <nav
            aria-label="Main"
            className={cn(
              "flex items-center justify-between gap-2 overflow-visible sm:gap-3",
              scrolled
                ? "min-w-0 flex-1 rounded-full border border-line-dark/90 bg-brand-ink/85 px-3 py-2 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:px-4 2xl:w-max 2xl:flex-none 2xl:px-5"
                : "brand-container mx-auto border-b border-transparent bg-gradient-to-b from-brand-ink/85 via-brand-ink/40 to-transparent py-3 backdrop-blur-[2px]",
            )}
          >
            <Link
              href="/"
              aria-label={`${site.name} home`}
              className="flex shrink-0 items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <Image
                src="/images/brand/logo-light.svg"
                alt={`${site.name} logo`}
                width={44}
                height={44}
                priority
                className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9"
              />
              <span className="whitespace-nowrap font-heading text-base font-semibold tracking-tight text-brand-text sm:text-lg 2xl:text-xl">
                {site.shortName}
              </span>
            </Link>

            {/* Modern Open Desktop Navigation */}
            <div className="hidden min-w-0 items-center lg:flex">
              <NavigationMenu viewport={false}>
                <NavigationMenuList className="flex items-center gap-0.5">
                  <DesktopMenu
                    label="Services"
                    items={services}
                    activeHref={servicesActiveHref}
                  />
                  <DesktopMenu
                    label="Products"
                    items={products}
                    activeHref={productsActiveHref}
                  />
                  <DesktopMenu
                    label="Company"
                    items={company}
                    activeHref={companyActiveHref}
                  />
                  <DesktopMenu
                    label="Resources"
                    items={resources}
                    activeHref={resourcesActiveHref}
                  />
                </NavigationMenuList>
              </NavigationMenu>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 2xl:gap-2">
              <Link
                href="/quantiqen"
                className="hidden h-9 shrink-0 items-center whitespace-nowrap rounded-full border border-line-dark/80 bg-white/[0.03] px-2.5 text-xs font-medium tracking-wide text-brand-text transition-all duration-200 hover:border-brand-lavender/50 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent lg:inline-flex 2xl:px-4"
              >
                QUANTIQEN
              </Link>

              <button
                type="button"
                onClick={() => openContactModal()}
                className="hidden h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-accent px-2.5 text-xs font-semibold text-brand-ink shadow-sm shadow-brand-accent/20 transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent lg:inline-flex 2xl:px-4"
              >
                <span>Talk to Us</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-full border border-line-dark bg-brand-surface/40 text-brand-text hover:bg-brand-surface focus-visible:ring-2 focus-visible:ring-brand-accent sm:h-10 sm:w-10 lg:hidden"
                onClick={handleMobileToggle}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </Button>
            </div>
          </nav>

          {scrolled ? (
            <div className="hidden shrink-0 justify-end xl:flex">
              {!mobileOpen ? (
                <SecurityQuickActions pathname={pathname} topRight />
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Bottom-Right Separate Security Quick-Action Pills below Navbar when at top of page */}
        {!scrolled && !mobileOpen ? (
          <div
            style={{ height: 0 }}
            className="brand-container flex items-start justify-end overflow-visible"
          >
            <div className="shrink-0 pt-2">
              <SecurityQuickActions pathname={pathname} />
            </div>
          </div>
        ) : null}
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <MobileMenu
            pathname={pathname}
            openSection={openSection}
            onToggleSection={handleToggleSection}
            onClose={handleMobileClose}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default memo(ClientNavbar);
