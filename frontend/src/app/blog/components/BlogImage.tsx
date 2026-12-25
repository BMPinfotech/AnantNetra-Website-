"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";

import { cn } from "@/lib/utils";

type BlogImageProps = {
  src?: string | null;
  alt?: string | null;
  fallbackAlt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
};

/**
 * Renders a blog image safely across varying aspect ratios without cropping
 * faces or diagrams, while filling non-16:9 frames with an ambient backdrop.
 */
export function BlogImage({
  src,
  alt,
  fallbackAlt,
  sizes,
  priority = false,
  className,
  imageClassName,
}: BlogImageProps) {
  const validSrc = src?.trim() || "";
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === validSrc;

  if (!validSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={alt?.trim() || fallbackAlt}
        className={cn(
          "flex h-full w-full items-center justify-center bg-brand-surface/70 text-brand-muted",
          className,
        )}
      >
        <ImageOff className="h-8 w-8 opacity-60" aria-hidden="true" />
      </div>
    );
  }

  const isFallbackLogo = validSrc === "/favicon.png";

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden",
        isFallbackLogo &&
          "bg-gradient-to-br from-brand-surface/70 via-brand-ink to-brand-surface/40",
        className,
      )}
    >
      {!isFallbackLogo ? (
        <Image
          src={validSrc}
          alt=""
          aria-hidden="true"
          fill
          sizes={sizes}
          className="pointer-events-none scale-110 object-cover opacity-25 blur-2xl saturate-150"
        />
      ) : null}
      <Image
        src={validSrc}
        alt={alt?.trim() || fallbackAlt}
        fill
        priority={priority}
        sizes={sizes}
        onError={() => setFailedSrc(validSrc)}
        className={cn(
          "relative z-[1] object-contain object-center",
          isFallbackLogo && "p-8 opacity-90 sm:p-10",
          imageClassName,
        )}
      />
    </div>
  );
}
