import Image from "next/image";

import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type AnantNetraLoaderProps = {
  variant?: "fullscreen" | "inline";
  label?: string;
  className?: string;
};

/**
 * Simple branded AnantNetra loader using pure CSS.
 */
export function AnantNetraLoader({
  variant = "fullscreen",
  label,
  className,
}: AnantNetraLoaderProps) {
  const isFullscreen = variant === "fullscreen";
  const ariaLabel = label ? `${site.name} — ${label}` : site.name;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={ariaLabel}
      className={cn(
        "flex flex-col items-center justify-center bg-brand-ink text-brand-text select-none",
        isFullscreen
          ? "min-h-[100dvh] w-full px-5"
          : "w-full rounded-2xl border border-line-dark bg-brand-surface/40 px-5 py-10",
        className,
      )}
    >
      <div
        className={cn(
          "relative flex items-center justify-center",
          isFullscreen ? "h-16 w-16" : "h-12 w-12",
        )}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-line-dark border-t-brand-accent animate-spin"
        />
        <Image
          src="/images/brand/logo-light.svg"
          alt={site.name}
          width={32}
          height={32}
          priority={isFullscreen}
          className={cn("object-contain", isFullscreen ? "h-7 w-7" : "h-5 w-5")}
        />
      </div>

      <p
        className={cn(
          "mt-3.5 font-heading font-semibold tracking-tight",
          isFullscreen ? "text-lg" : "text-sm",
        )}
      >
        <span className="brand-text-gradient">{site.shortName}</span>
      </p>

      {label ? (
        <p className="mt-1 text-xs text-brand-muted">{label}</p>
      ) : null}

      <span className="sr-only">{ariaLabel}</span>
    </div>
  );
}

export default AnantNetraLoader;
