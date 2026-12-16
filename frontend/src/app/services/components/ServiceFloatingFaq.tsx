"use client";

import { FloatingFaqModal } from "@/components/common/FloatingFaqModal";
import { navigateToServiceEnquiry } from "./ServiceEnquirySection";
import type { FaqItem } from "./ServiceJsonLd";

type ServiceFloatingFaqProps = {
  serviceName: string;
  ctaHeadingPrefix?: string;
  ctaDescription: string;
  primaryCtaLabel: string;
  defaultService: string;
  sourcePage: string;
  faqs: FaqItem[];
};

export function ServiceFloatingFaq({
  serviceName,
  ctaHeadingPrefix,
  ctaDescription,
  primaryCtaLabel,
  defaultService,
  sourcePage,
  faqs,
}: ServiceFloatingFaqProps) {
  return (
    <FloatingFaqModal
      subjectName={serviceName}
      faqs={faqs}
      ctaHeadingPrefix={ctaHeadingPrefix}
      ctaDescription={ctaDescription}
      primaryCtaLabel={primaryCtaLabel}
      onPrimaryCtaClick={() =>
        navigateToServiceEnquiry(
          defaultService,
          `FAQ Modal - ${primaryCtaLabel}`,
          sourcePage,
        )
      }
    />
  );
}
