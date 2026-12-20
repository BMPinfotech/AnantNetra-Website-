import type { Metadata } from "next";

import {
  createBreadcrumbList,
  createOrganizationSchema,
  createWebSiteSchema,
  JsonLd,
} from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { founderProfile } from "../founder/founder.data";

import { AboutClosingCtaSection } from "./components/AboutClosingCtaSection";
import { AboutFounderSection } from "./components/AboutFounderSection";
import { AboutHeroSection } from "./components/AboutHeroSection";
import { OurProductsSection } from "./components/OurProductsSection";
import { OurStorySection } from "./components/OurStorySection";
import { WhatWeDoSection } from "./components/WhatWeDoSection";

export const metadata: Metadata = buildMetadata({
  title:
    "About AnantNetra Technologies | AI & Cybersecurity Company in India",
  description:
    "Learn about AnantNetra Technologies Private Limited, an India-based AI and cybersecurity company founded in 2026 in Jaipur, building QUANTIQEN Security Decision Infrastructure and NetraSecure AI.",
  path: "/about-us",
  keywords: [
    "AnantNetra Technologies",
    "AnantNetra Technologies Private Limited",
    "AI and cybersecurity company in India",
    "Cybersecurity technology company",
    "Security Decision Infrastructure",
    "QUANTIQEN",
    "NetraSecure AI",
    "AI product development company",
    "Cybersecurity solutions for businesses",
    "Technology company in Jaipur",
    "Startup India technology company",
    "Parth Vyas AnantNetra",
  ],
});

const siteBase = site.url.replace(/\/+$/, "");
const aboutUrl = `${siteBase}/about-us`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...createOrganizationSchema(),
      founder: {
        "@id": `${siteBase}/founder#parth-vyas`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteBase}/founder#parth-vyas`,
      name: founderProfile.name,
      jobTitle: "Founder & CTO",
      url: `${siteBase}/founder`,
      image: `${siteBase}${founderProfile.photoUrl}`,
      worksFor: {
        "@id": `${siteBase}/#organization`,
      },
      sameAs: [founderProfile.linkedinUrl],
    },
    {
      "@type": "AboutPage",
      "@id": `${aboutUrl}#about`,
      url: aboutUrl,
      name: "About AnantNetra Technologies",
      isPartOf: {
        "@id": `${siteBase}/#website`,
      },
      about: {
        "@id": `${siteBase}/#organization`,
      },
    },
    createBreadcrumbList([
      { name: "Home", url: `${siteBase}/` },
      { name: "About Us", url: aboutUrl },
    ]),
    createWebSiteSchema(),
  ],
};

export default function AboutUsPage() {
  return (
    <div className="relative overflow-x-clip bg-brand-ink text-brand-text">
      <JsonLd data={structuredData} />

      <div
        aria-hidden="true"
        className="brand-grid-pattern pointer-events-none absolute inset-0 z-0 opacity-[0.14]"
      />

      <div className="relative z-10">
        <AboutHeroSection />
        <OurStorySection />
        <WhatWeDoSection />
        <OurProductsSection />
        <AboutFounderSection />
        <AboutClosingCtaSection />
      </div>
    </div>
  );
}
