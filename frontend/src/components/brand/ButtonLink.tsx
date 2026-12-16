"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { useContactModal } from "@/components/common/ContactModal";
import { scrollToTarget } from "@/components/motion/SmoothScrollProvider";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "muted";
type ButtonSize = "sm" | "md" | "lg";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;

const baseClasses =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink";

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-accent text-brand-ink shadow-sm hover:bg-brand-accent/90 hover:shadow-[0_0_26px_-4px_rgba(244,123,53,0.65)] active:translate-y-px",
  secondary:
    "border border-white/20 bg-white/5 text-brand-text hover:border-brand-lavender/60 hover:bg-white/10 hover:shadow-[0_0_24px_-6px_rgba(155,139,191,0.45)]",
  ghost:
    "text-brand-muted hover:bg-white/5 hover:text-brand-text hover:shadow-[0_0_18px_-6px_rgba(244,123,53,0.3)]",
  muted:
    "cursor-not-allowed border border-white/10 bg-white/5 text-brand-muted/60",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
  external = false,
  onClick,
  ...props
}: ButtonLinkProps) {
  const { openContactModal } = useContactModal();

  const classes = cn(
    baseClasses,
    sizeClasses[size],
    variantClasses[variant],
    className,
  );

  if (href === "/contact" || href === "#contact") {
    return (
      <button
        type="button"
        onClick={() => openContactModal()}
        className={cn("cursor-pointer", classes)}
      >
        {children}
      </button>
    );
  }

  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        className={classes}
        onClick={(e) => {
          e.preventDefault();
          scrollToTarget(href.slice(1));
          onClick?.(e);
        }}
        {...props}
      >
        {children}
      </a>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick} {...props}>
      {children}
    </Link>
  );
}
