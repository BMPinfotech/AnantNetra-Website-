import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionTone = "dark" | "transparent";

type SectionProps = {
  id?: string;
  tone?: SectionTone;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
};

const toneClasses: Record<SectionTone, string> = {
  dark: "bg-brand-ink text-brand-text",
  transparent: "bg-transparent",
};

export function Section({
  id,
  tone = "transparent",
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full scroll-mt-24 py-11 sm:py-16 md:py-24",
        toneClasses[tone],
        className,
      )}
    >
      <div className={cn("brand-container", containerClassName)}>{children}</div>
    </section>
  );
}
