import type { Metadata } from "next";
import QuantiqenHero from "./components/QuantiqenHero";
import ProblemAndSDI from "./components/ProblemAndSDI";
import PricingSection from "./components/PricingSection";
import QuantiqenFaqSection from "./components/QuantiqenFaqSection";
import CoreLayer from "./components/CoreLayer";
import BuiltDifferent from "./components/BuiltDifferent";
import IndiaMoat from "./components/IndiaMoat";
import Integrations from "./components/Integrations";
import QuantiqenFooter from "./components/QuantiqenFooter";

export const metadata: Metadata = {
  title: "QUANTIQEN — Security Decision Infrastructure | AnantNetra",
  description:
    "QUANTIQEN helps organizations connect security signals with business context, evaluate risks, and make more informed security decisions. Security Decision Infrastructure by AnantNetra Technologies.",
  openGraph: {
    title: "QUANTIQEN — Security Decision Infrastructure | AnantNetra",
    description:
      "Turn security intelligence into decisions your organization can act on. QUANTIQEN is Security Decision Infrastructure by AnantNetra Technologies.",
    url: "https://anantnetra.com/quantiqen",
    siteName: "AnantNetra",
    images: [{ url: "/images/brand/logo.webp", width: 1200, height: 630, alt: "AnantNetra Technologies logo" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "QUANTIQEN — Security Decision Infrastructure | AnantNetra",
    description:
      "Security Decision Infrastructure to help teams prioritize and decide with confidence.",
    images: ["/images/brand/logo.webp"],
  },
  alternates: {
    canonical: "https://anantnetra.com/quantiqen",
  },
  keywords: [
    "QUANTIQEN",
    "Security Decision Infrastructure",
    "SDI",
    "security risk scoring",
    "AnantNetra",
    "security API",
  ],
  robots: { index: true, follow: true },
};

export default function QuantiqenPage() {
  return (
    <div className="pt-14 bg-[#171426]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "QUANTIQEN",
            applicationCategory: "SecurityApplication",
            operatingSystem: "Web",
            description:
              "Security Decision Infrastructure platform helping organizations connect security signals with business context and make informed decisions.",
            url: "https://anantnetra.com/quantiqen",
            author: {
              "@type": "Organization",
              name: "AnantNetra Technologies",
            },
          }),
        }}
      />
      <QuantiqenHero />
      <ProblemAndSDI />
      <CoreLayer />
      {/* <CapabilitiesAndWho /> */}
      <PricingSection />
      <QuantiqenFaqSection />
      {/* Existing sections (preserved) */}
      {/* <SignalIntakeEngine /> */}
      <BuiltDifferent />
      <IndiaMoat />
      <Integrations />
      {/* <QuantiqenFaq /> */}
      <QuantiqenFooter />
      {/* <Footer /> */}
    </div>
  );
}
