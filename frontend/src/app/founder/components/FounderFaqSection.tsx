"use client";

import { FloatingFaqModal } from "@/components/common/FloatingFaqModal";
import { useContactModal } from "@/components/common/ContactModal";
import { scrollToTarget } from "@/components/motion/SmoothScrollProvider";
import { founderProfile } from "../founder.data";

export function FounderFaqSection() {
  const { openContactModal } = useContactModal();

  return (
    <FloatingFaqModal
      subjectName="Parth Vyas & AnantNetra"
      faqs={founderProfile.faqs}
      ctaHeadingPrefix="Want to connect with"
      ctaDescription="Explore what AnantNetra is building or reach out directly to discuss AI, cybersecurity, or product engineering."
      primaryCtaLabel="Contact AnantNetra"
      onPrimaryCtaClick={() => openContactModal()}
      secondaryCtaLabel="Explore Our Products"
      onSecondaryCtaClick={() => scrollToTarget("products")}
    />
  );
}
