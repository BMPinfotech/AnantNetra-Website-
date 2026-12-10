"use client";

import { useCallback, useRef, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  interactive?: boolean;
};

export function Card({
  interactive = false,
  className,
  children,
  onMouseMove,
  onMouseLeave,
  ...props
}: CardProps) {
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (glowRef.current) {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glowRef.current.style.background = `radial-gradient(360px circle at ${x}px ${y}px, rgba(244, 123, 53, 0.12), rgba(155, 139, 191, 0.06) 45%, transparent 75%)`;
        glowRef.current.style.opacity = "1";
      }
      onMouseMove?.(e);
    },
    [onMouseMove],
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (glowRef.current) {
        glowRef.current.style.opacity = "0";
      }
      onMouseLeave?.(e);
    },
    [onMouseLeave],
  );

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-line-dark bg-brand-surface/70 p-6 text-brand-text transition-all duration-300 hover:border-brand-accent/35 hover:shadow-[0_0_36px_-14px_rgba(244,123,53,0.3)] md:p-8",
        interactive &&
          "hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-[0_18px_44px_-20px_rgba(244,123,53,0.4)]",
        className,
      )}
      {...props}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px bg-gradient-to-r from-transparent via-brand-accent/0 to-transparent transition-all duration-300 group-hover:via-brand-accent/65"
      />
      {children}
    </div>
  );
}
