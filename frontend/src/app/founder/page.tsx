import type { Metadata } from "next";

import { createOrganizationSchema, JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

import { FounderBuildingCompany } from "./components/FounderBuildingCompany";
import { FounderCoreFocus } from "./components/FounderCoreFocus";
import { FounderCtaBanner } from "./components/FounderCtaBanner";
import { FounderFaqSection } from "./components/FounderFaqSection";
import { FounderHero } from "./components/FounderHero";
import { FounderPrinciples } from "./components/FounderPrinciples";
import { FounderProducts } from "./components/FounderProducts";
import { FounderVisionOrigin } from "./components/FounderVisionOrigin";
import { founderProfile } from "./founder.data";

export const metadata: Metadata = buildMetadata({
  title:
    "Parth Vyas – Founder & CTO of AnantNetra Technologies | AI & Cybersecurity",
  description:
    "Meet Parth Vyas, Founder & CTO of AnantNetra Technologies. Explore his journey, work in AI, cybersecurity and product engineering, and the development of QUANTIQEN and NetraSecure AI.",
  path: "/founder",
  image: founderProfile.photoUrl,
  imageAlt: founderProfile.photoAlt,
  keywords: [
    "Parth Vyas",
    "Parth Vyas Founder",
    "Parth Vyas CTO",
    "Parth Vyas AnantNetra",
    "Parth Vyas Jaipur",
    "Founder and CTO of AnantNetra Technologies",
    "AnantNetra Technologies Founder",
    "AI Technology Founder India",
    "Cybersecurity Product Development",
    "Security Decision Infrastructure",
    "QUANTIQEN Founder",
    "NetraSecure AI Founder",
    "AI and Cybersecurity",
  ],
});

const siteBase = site.url.replace(/\/+$/, "");
const founderUrl = `${siteBase}/founder`;
const orgId = `${siteBase}/#organization`;
const personId = `${founderUrl}#parth-vyas`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...createOrganizationSchema(),
      founder: {
        "@id": personId,
      },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: founderProfile.name,
      url: founderUrl,
      image: `${siteBase}${founderProfile.photoUrl}`,
      jobTitle: "Founder & CTO",
      description:
        "Parth Vyas is the Founder & CTO of AnantNetra Technologies Private Limited, working across artificial intelligence, cybersecurity, software engineering and product development.",
      worksFor: {
        "@id": orgId,
      },
      knowsAbout: [
        "Artificial Intelligence",
        "Machine Learning",
        "Cybersecurity",
        "Security Decision Infrastructure",
        "Product Engineering",
        "System Architecture",
        "Software Engineering",
      ],
      sameAs: [founderProfile.linkedinUrl],
    },
    {
      "@type": "WebPage",
      "@id": `${founderUrl}#webpage`,
      url: founderUrl,
      name: "Parth Vyas – Founder & CTO of AnantNetra Technologies | AI & Cybersecurity",
      about: {
        "@id": personId,
      },
      isPartOf: {
        "@id": `${siteBase}/#website`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${founderUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${siteBase}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Founder",
          item: founderUrl,
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${founderUrl}#faq`,
      mainEntity: founderProfile.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function FounderPage() {
  return (
    <div className="bg-brand-ink text-brand-text">
      <JsonLd data={structuredData} />
      <FounderHero />
      <FounderVisionOrigin />
      <FounderCoreFocus />
      <FounderProducts />
      <FounderPrinciples />
      <FounderBuildingCompany />
      <FounderFaqSection />
      <FounderCtaBanner />
    </div>
  );
}
