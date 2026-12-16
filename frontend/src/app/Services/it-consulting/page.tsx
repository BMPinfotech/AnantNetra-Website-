import type { Metadata } from "next";

import { buildMetadata } from "@/lib/metadata";
import { ServiceEnquirySection } from "../components/ServiceEnquirySection";
import { ServiceJsonLd } from "../components/ServiceJsonLd";
import { TechApproachSection } from "./components/TechApproachSection";
import { TechAudienceSection } from "./components/TechAudienceSection";
import { TechChallengeSection } from "./components/TechChallengeSection";
import { TechFaqSection } from "./components/TechFaqSection";
import { TechFinalCtaSection } from "./components/TechFinalCtaSection";
import { TechHeroSection } from "./components/TechHeroSection";
import { TechProductExpSection } from "./components/TechProductExpSection";
import { TechServicesSection } from "./components/TechServicesSection";
import { TechWhyAnantNetraSection } from "./components/TechWhyAnantNetraSection";
import { techFaqs, techServiceOptions } from "./it-consulting.data";

export const metadata: Metadata = buildMetadata({
  title:
    "Technology Consulting in India | AI, Software & Cloud Advisory | AnantNetra",
  description:
    "Make better technology decisions with AnantNetra. Get practical guidance on AI, software architecture, product development, cloud and digital transformation.",
  path: "/services/it-consulting",
  keywords: [
    "Technology Consulting Services in India",
    "IT Consulting Services",
    "AI Consulting",
    "Software Development Consulting",
    "Technology Strategy",
    "Software Architecture Consulting",
    "Cloud Consulting",
    "Digital Transformation Consulting",
    "Product Development Consulting",
  ],
});

export default function TechnologyConsultingPage() {
  return (
    <div className="min-h-screen bg-brand-ink text-brand-text">
      <ServiceJsonLd
        pageUrl="/services/it-consulting"
        pageName="Technology Consulting in India | AnantNetra Technologies"
        pageDescription="Make better technology decisions with AnantNetra. Get practical guidance on AI, software architecture, product development, cloud and digital transformation."
        serviceName="Technology Consulting"
        serviceType="AI, Software Architecture & Cloud Advisory"
        serviceDescription="Technology strategy and planning, practical AI and machine learning solutions, custom software and product engineering, software architecture and API consulting, cloud and DevOps consulting, and data intelligence."
        breadcrumbName="Technology Consulting"
        faqs={techFaqs}
      />
      <TechHeroSection />
      <TechChallengeSection />
      <TechServicesSection />
      <TechApproachSection />
      <TechAudienceSection />
      <TechWhyAnantNetraSection />
      <TechProductExpSection />
      <TechFaqSection />
      <TechFinalCtaSection />
      <ServiceEnquirySection
        sourcePage="Technology Consulting"
        defaultService="Technology Strategy & Planning"
        serviceOptions={techServiceOptions}
        heading="Discuss Your Technology Needs."
        subheading="Share a brief overview of your project, architecture question or AI use case. Our team will review your requirements and suggest next steps."
      />
    </div>
  );
}
