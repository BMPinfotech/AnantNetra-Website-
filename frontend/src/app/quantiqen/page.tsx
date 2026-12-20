import type { Metadata } from "next";

import {
  createBreadcrumbList,
  createOrganizationSchema,
  JsonLd,
} from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import QuantiqenHero from "./components/QuantiqenHero";
import ProblemAndSDI from "./components/ProblemAndSDI";
import PricingSection from "./components/PricingSection";
import QuantiqenFaqSection from "./components/QuantiqenFaqSection";
import CoreLayer from "./components/CoreLayer";
import BuiltDifferent from "./components/BuiltDifferent";
import IndiaMoat from "./components/IndiaMoat";
import Integrations from "./components/Integrations";
import QuantiqenFooter from "./components/QuantiqenFooter";

const quantiqenTitle =
  "QUANTIQEN — Security Decision Infrastructure (SDI) | AnantNetra";
const quantiqenDescription =
  "QUANTIQEN is a Security Decision Infrastructure (SDI) platform by AnantNetra Technologies that connects security signals with business context, scores business impact, and prioritizes security decisions.";

export const metadata: Metadata = buildMetadata({
  title: quantiqenTitle,
  description: quantiqenDescription,
  path: "/quantiqen",
  keywords: [
    "QUANTIQEN",
    "QUANTIQEN AnantNetra",
    "Security Decision Infrastructure",
    "SDI platform",
    "Business Impact Score",
    "security risk scoring",
    "security risk prioritization",
    "security API",
    "alert fatigue solution",
    "SIEM decision layer",
    "cybersecurity risk intelligence India",
    "attack surface risk intelligence",
    "AnantNetra Technologies",
  ],
});

const siteBase = site.url.replace(/\/+$/, "");
const quantiqenUrl = `${siteBase}/quantiqen`;

const quantiqenFaqs = [
  {
    q: "What is Security Decision Infrastructure (SDI)?",
    a: "Security Decision Infrastructure (SDI) is a decision layer that connects technical security signals with business context. Instead of stopping at raw alerts or severity labels, SDI helps organisations understand what is at risk, evaluate business impact, prioritise what matters most, and decide what action to take next with clear reasoning.",
  },
  {
    q: "How is QUANTIQEN different from a SIEM?",
    a: "A SIEM collects, aggregates, and stores logs and security alerts across your environment. QUANTIQEN sits on top of that signal stream as a decision layer—evaluating findings against business context, calculating consistent risk priorities, and providing explainable recommendations so teams know which issues matter most and why.",
  },
  {
    q: "Does QUANTIQEN replace existing security tools?",
    a: "No. QUANTIQEN is not a replacement for your SIEM, EDR, XDR, firewall, vulnerability scanners, or antivirus. It sits alongside the security and ticketing tools you already run, turning their findings into structured, prioritised decisions without requiring a rip-and-replace.",
  },
  {
    q: "What types of security findings can QUANTIQEN assess?",
    a: "QUANTIQEN can assess security alerts, exposure signals, and findings across your applications, assets, identities, cloud configurations, vulnerability scanners, and log pipelines—enriching them with business context to evaluate overall impact.",
  },
  {
    q: "Does QUANTIQEN provide API access?",
    a: "Yes. QUANTIQEN provides API key access starting with the Signal plan, with expanded monthly API request allowances and full API access available in higher tiers (Command and Decision), as well as custom enterprise access discussed with our team.",
  },
  {
    q: "Is a dashboard available?",
    a: "Yes, dashboard access is available depending on the plan. Command includes limited dashboard access (up to 20) along with overview and security reports, while Decision includes full access to the advanced security dashboard and centralised asset visibility. Entry tiers (Signal and Context) focus on API access, protection logs, and risk scoring without full dashboard access.",
  },
  {
    q: "How does QUANTIQEN prioritise security risks?",
    a: "QUANTIQEN combines technical security findings with live threat intelligence and business context to compute a deterministic Business Impact Score—meaning the same inputs consistently produce the same priority—paired with plain-language reasoning explaining why an issue ranks high and what to address next.",
  },
  {
    q: "Is QUANTIQEN available for pilot access?",
    a: "Yes. Organisations can discuss pilot options, usage requirements, and access tiers directly with our team through the Request Access, Discuss Access & Pricing, or Talk to the team options on this page.",
  },
  {
    q: "How can an organisation request a demonstration?",
    a: "Click Request a Demo in the hero section or Request Access / Talk to the team on this page to open our inquiry form and share your organisation's requirements. Our team will follow up to schedule a walkthrough tailored to your workflow.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    createOrganizationSchema(),
    {
      "@type": "WebPage",
      "@id": `${quantiqenUrl}#webpage`,
      url: quantiqenUrl,
      name: quantiqenTitle,
      description: quantiqenDescription,
      isPartOf: { "@id": `${siteBase}/#website` },
      about: { "@id": `${quantiqenUrl}#software` },
      publisher: { "@id": `${siteBase}/#organization` },
    },
    createBreadcrumbList([
      { name: "Home", url: `${siteBase}/` },
      { name: "QUANTIQEN", url: quantiqenUrl },
    ]),
    {
      "@type": "SoftwareApplication",
      "@id": `${quantiqenUrl}#software`,
      name: "QUANTIQEN",
      applicationCategory: "SecurityApplication",
      operatingSystem: "Web",
      description: quantiqenDescription,
      url: quantiqenUrl,
      featureList: [
        "Deterministic Business Impact Score",
        "Security signal intake and enrichment",
        "Risk prioritization with plain-language reasoning",
        "API-first security decision workflows",
        "Centralized asset visibility and reporting",
      ],
      author: { "@id": `${siteBase}/#organization` },
      publisher: { "@id": `${siteBase}/#organization` },
      offers: [
        {
          "@type": "Offer",
          name: "Signal",
          price: "3999",
          priceCurrency: "INR",
          description: "Yearly plan with API key access and basic surveillance",
        },
        {
          "@type": "Offer",
          name: "Context",
          price: "9999",
          priceCurrency: "INR",
          description: "Yearly plan with advanced risk scoring and prioritization",
        },
        {
          "@type": "Offer",
          name: "Command",
          price: "14499",
          priceCurrency: "INR",
          description: "Monthly plan with full API access and overview reports",
        },
        {
          "@type": "Offer",
          name: "Decision",
          price: "69499",
          priceCurrency: "INR",
          description:
            "Monthly enterprise decision infrastructure with full dashboard",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${quantiqenUrl}#faq`,
      mainEntity: quantiqenFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function QuantiqenPage() {
  return (
    <div className="pt-14 bg-[#171426]">
      <JsonLd data={structuredData} />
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
