import type { Metadata } from "next";

import { buildMetadata } from "@/lib/metadata";
import { netraSecureSeo } from "./netrasecure.data";
import { NetraSecureAudienceSection } from "./components/NetraSecureAudienceSection";
import { NetraSecureFaqSection } from "./components/NetraSecureFaqSection";
import { NetraSecureFeaturesSection } from "./components/NetraSecureFeaturesSection";
import { NetraSecureFinalCtaSection } from "./components/NetraSecureFinalCtaSection";
import { NetraSecureHero } from "./components/NetraSecureHero";
import { NetraSecureIntroSection } from "./components/NetraSecureIntroSection";
import { NetraSecureJsonLd } from "./components/NetraSecureJsonLd";
import { NetraSecureProblemSection } from "./components/NetraSecureProblemSection";
import { NetraSecureStatusSection } from "./components/NetraSecureStatusSection";
import { NetraSecureWhySection } from "./components/NetraSecureWhySection";
import { NetraSecureWorkflowSection } from "./components/NetraSecureWorkflowSection";

export const metadata: Metadata = buildMetadata({
  title: netraSecureSeo.title,
  description: netraSecureSeo.description,
  path: netraSecureSeo.path,
  keywords: [...netraSecureSeo.keywords],
});

export default function NetraSecureAIPage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-brand-ink text-brand-text">
      <NetraSecureJsonLd />

      <div
        aria-hidden="true"
        className="brand-grid-pattern pointer-events-none absolute inset-0 z-0 opacity-[0.14]"
      />

      <div className="relative z-10">
        <NetraSecureHero />
        <NetraSecureIntroSection />
        <NetraSecureProblemSection />
        <NetraSecureFeaturesSection />
        <NetraSecureWorkflowSection />
        <NetraSecureAudienceSection />
        <NetraSecureWhySection />
        <NetraSecureStatusSection />
        <NetraSecureFaqSection />
        <NetraSecureFinalCtaSection />
      </div>
    </div>
  );
}
