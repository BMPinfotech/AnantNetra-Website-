import type { Metadata } from "next";

import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

import { FounderBuildingCompany } from "./components/FounderBuildingCompany";
import { FounderCoreFocus } from "./components/FounderCoreFocus";
import { FounderCredibility } from "./components/FounderCredibility";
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
  keywords: [
    "Parth Vyas",
    "Parth Vyas Founder",
    "Parth Vyas AnantNetra",
    "Founder and CTO of AnantNetra Technologies",
    "AnantNetra Technologies Founder",
    "AI Technology Founder India",
    "Cybersecurity Product Development",
    "Security Decision Infrastructure",
    "QUANTIQEN Founder",
    "AI and Cybersecurity",
  ],
});

const founderUrl = `${site.url}/founder`;
const orgId = `${site.url}/#organization`;
const personId = `${founderUrl}#parth-vyas`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.legalName,
      legalName: site.legalName,
      url: `${site.url}/`,
      logo: `${site.url}/images/brand/logo.webp`,
      foundingDate: "2026-03",
      description:
        "AnantNetra Technologies Private Limited is an India-based technology company focused on artificial intelligence, cybersecurity and product engineering.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      email: site.email,
      founder: {
        "@id": personId,
      },
      sameAs: [
        site.social.linkedin,
        site.social.instagram,
        site.social.x,
        site.social.youtube,
      ],
    },
    {
      "@type": "Person",
      "@id": personId,
      name: founderProfile.name,
      url: founderUrl,
      image: `${site.url}${founderProfile.photoUrl}`,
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
        "@id": `${site.url}/#website`,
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
          item: `${site.url}/`,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <FounderHero />
      <FounderVisionOrigin />
      <FounderCoreFocus />
      <FounderProducts />
      <FounderPrinciples />
      <FounderBuildingCompany />
      <FounderCredibility />
      <FounderFaqSection />
      <FounderCtaBanner />
    </div>
  );
}
