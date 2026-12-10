import type { Metadata } from "next";

import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

import { CapabilitiesRoadmapSection } from "./components/CapabilitiesRoadmapSection";
import { InteractivePreviewSection } from "./components/InteractivePreviewSection";
import { LimitationsBanner } from "./components/LimitationsBanner";
import { NetraSecureHero } from "./components/NetraSecureHero";
import { WaitlistAndFaqSection } from "./components/WaitlistAndFaqSection";
import { WhyNetraSecureSection } from "./components/WhyNetraSecureSection";

export const metadata: Metadata = buildMetadata({
  title: "NetraSecure AI — Coming Soon | AnantNetra",
  description:
    "NetraSecure AI is an upcoming AI-powered cybersecurity assistant from AnantNetra Technologies, designed to help users understand digital risks, check suspicious links, and build stronger cybersecurity awareness.",
  path: "/netrasecure-ai",
  keywords: [
    "NetraSecure AI",
    "AI cybersecurity assistant",
    "cybersecurity awareness",
    "suspicious URL checking",
    "AnantNetra Technologies",
  ],
});

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NetraSecure AI",
  applicationCategory: "SecurityApplication",
  operatingSystem: "Cross-platform (In Development)",
  description:
    "An upcoming AI-powered cybersecurity assistant designed to help users understand digital risks, review suspicious URLs, and access practical security guidance.",
  url: `${site.url}/netrasecure-ai`,
  author: {
    "@type": "Organization",
    name: site.name,
  },
};

export default function NetraSecureAIPage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-brand-ink text-brand-text">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div
        aria-hidden="true"
        className="brand-grid-pattern pointer-events-none absolute inset-0 z-0 opacity-[0.18]"
      />

      <div className="relative z-10">
        <NetraSecureHero />
        <WhyNetraSecureSection />
        <InteractivePreviewSection />
        <CapabilitiesRoadmapSection />
        <LimitationsBanner />
        <WaitlistAndFaqSection />
      </div>
    </div>
  );
}
