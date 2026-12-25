import type { Metadata } from "next";

import HeroSection from "@/components/home/HeroSection";
import HomeContent from "@/components/home/HomeContent";
import OfferPopup from "@/components/home/OfferPopup";
import {
  createOrganizationSchema,
  createWebSiteSchema,
  JsonLd,
} from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title:
    "AnantNetra Technologies — AI, Cybersecurity & Product Engineering in India",
  description:
    "AnantNetra Technologies builds AI-powered products, Security Decision Infrastructure (QUANTIQEN), cybersecurity assessments, and scalable software & cloud systems for businesses.",
  path: "/",
  keywords: [
    "AnantNetra",
    "AnantNetra Technologies",
    "AnantNetra Technologies Private Limited",
    "QUANTIQEN",
    "NetraSecure AI",
    "Security Decision Infrastructure",
    "AI Solutions India",
    "Cybersecurity Company in India",
    "Cybersecurity Services Jaipur",
    "Website Security Assessment",
    "Vulnerability Assessment and Penetration Testing",
    "VAPT Services India",
    "AI Product Development Company",
    "Security Risk Scoring API",
    "Technology Consulting India",
    "Custom Software Engineering India",
    "Cloud and DevOps Consulting",
    "Business Consultancy India",
  ],
});

const siteBase = site.url.replace(/\/+$/, "");

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    createOrganizationSchema(),
    createWebSiteSchema(),
    {
      "@type": "WebPage",
      "@id": `${siteBase}/#webpage`,
      url: `${siteBase}/`,
      name: "AnantNetra Technologies — AI, Cybersecurity & Product Engineering",
      description:
        "AnantNetra Technologies builds AI-powered products, Security Decision Infrastructure (QUANTIQEN), cybersecurity solutions, and scalable digital systems.",
      isPartOf: { "@id": `${siteBase}/#website` },
      about: { "@id": `${siteBase}/#organization` },
      primaryImageOfPage: `${siteBase}/favicon.png`,
      inLanguage: "en-IN",
    },
    {
      "@type": "ItemList",
      "@id": `${siteBase}/#offerings`,
      name: "AnantNetra Products and Services",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareApplication",
            name: "QUANTIQEN",
            applicationCategory: "SecurityApplication",
            operatingSystem: "Web",
            url: `${siteBase}/quantiqen`,
            description:
              "Security Decision Infrastructure (SDI) platform that connects security signals with business context to score risk and prioritize actions.",
            publisher: { "@id": `${siteBase}/#organization` },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "SoftwareApplication",
            name: "NetraSecure AI",
            applicationCategory: "SecurityApplication",
            url: `${siteBase}/netrasecure-ai`,
            description:
              "Upcoming AI-powered cybersecurity assistant for suspicious URL assessment, scam awareness, and everyday digital safety guidance.",
            publisher: { "@id": `${siteBase}/#organization` },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Service",
            name: "Cybersecurity Services",
            url: `${siteBase}/services/cyber-security`,
            description:
              "Website security assessments, VAPT, cloud security reviews, and practical cybersecurity advisory.",
            provider: { "@id": `${siteBase}/#organization` },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "Service",
            name: "Technology Consulting",
            url: `${siteBase}/services/it-consulting`,
            description:
              "Technology strategy, AI & ML solutions, custom software engineering, API architecture, and cloud & DevOps consulting.",
            provider: { "@id": `${siteBase}/#organization` },
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "Service",
            name: "Business Consultancy",
            url: `${siteBase}/services/business-consulting`,
            description:
              "Business strategy, market research, startup advisory, go-to-market planning, and process optimization.",
            provider: { "@id": `${siteBase}/#organization` },
          },
        },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <div className="relative overflow-x-clip bg-brand-ink text-brand-text">
        <JsonLd data={homeStructuredData} />
        {/* Continuous ambient grid running seamlessly across the entire home page */}
        <div
          aria-hidden="true"
          className="brand-grid-pattern pointer-events-none absolute inset-0 z-0 opacity-[0.14]"
        />
        <div className="relative z-10">
          <HeroSection />
          <HomeContent />
        </div>
      </div>
      <OfferPopup />
    </>
  );
}
