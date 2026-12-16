"use client";

import { FloatingFaqModal } from "@/components/common/FloatingFaqModal";
import { useContactModal } from "@/components/common/ContactModal";
import { scrollToTarget } from "@/components/motion/SmoothScrollProvider";
import { netraSecureFaqs } from "../netrasecure.data";

export function NetraSecureFaqSection() {
  const { openContactModal } = useContactModal();

  return (
    <FloatingFaqModal
      subjectName="NetraSecure AI"
      faqs={netraSecureFaqs}
      ctaHeadingPrefix="Have questions about"
      ctaDescription="Explore our planned capabilities or reach out to the AnantNetra team as we continue developing NetraSecure AI."
      primaryCtaLabel="Contact AnantNetra"
      onPrimaryCtaClick={() => openContactModal()}
      secondaryCtaLabel="Explore Features"
      onSecondaryCtaClick={() => scrollToTarget("planned-features")}
    />
  );
}
