import type { Metadata } from "next";

import { buildMetadata } from "@/lib/metadata";
import { ServiceEnquirySection } from "../components/ServiceEnquirySection";
import { ServiceJsonLd } from "../components/ServiceJsonLd";
import { BusinessApproachSection } from "./components/BusinessApproachSection";
import { BusinessAudienceSection } from "./components/BusinessAudienceSection";
import { BusinessChallengeSection } from "./components/BusinessChallengeSection";
import { BusinessFaqSection } from "./components/BusinessFaqSection";
import { BusinessFinalCtaSection } from "./components/BusinessFinalCtaSection";
import { BusinessHeroSection } from "./components/BusinessHeroSection";
import { BusinessServicesSection } from "./components/BusinessServicesSection";
import { BusinessWhyAnantNetraSection } from "./components/BusinessWhyAnantNetraSection";
import {
  businessFaqs,
  businessServiceOptions,
} from "./business-consulting.data";

export const metadata: Metadata = buildMetadata({
  title:
    "Business Consulting Services in India | Strategy & Growth Planning | AnantNetra",
  description:
    "Make clearer business decisions with AnantNetra. Explore business strategy, market research, business planning, process improvement and growth advisory.",
  path: "/services/business-consulting",
  keywords: [
    "Business Consulting Services in India",
    "Business Consultancy",
    "Business Strategy Consulting",
    "Business Consulting Jaipur",
    "Business Planning Services",
    "Market Research Services",
    "Competitor Analysis Services",
    "Business Process Improvement",
    "Startup Business Consulting",
    "Startup Advisory India",
    "Go-to-Market Strategy",
    "Business Growth Strategy",
    "AnantNetra Technologies",
  ],
});

export default function BusinessConsultingPage() {
  return (
    <div className="min-h-screen bg-brand-ink text-brand-text">
      <ServiceJsonLd
        pageUrl="/services/business-consulting"
        pageName="Business Consulting Services in India | AnantNetra Technologies"
        pageDescription="Make clearer business decisions with AnantNetra. Explore business strategy, market research, business planning, process improvement and growth advisory."
        serviceName="Business Consultancy"
        serviceType="Strategy, Market Research & Growth Planning"
        serviceDescription="Business strategy and planning, market research and competitor analysis, startup and business model advisory, go-to-market planning, process improvement and opportunity assessment."
        breadcrumbName="Business Consultancy"
        faqs={businessFaqs}
      />
      <BusinessHeroSection />
      <BusinessChallengeSection />
      <BusinessServicesSection />
      <BusinessApproachSection />
      <BusinessAudienceSection />
      <BusinessWhyAnantNetraSection />
      <BusinessFinalCtaSection />
      <BusinessFaqSection />
      <ServiceEnquirySection
        sourcePage="Business Consultancy"
        defaultService="Business Strategy & Planning"
        serviceOptions={businessServiceOptions}
        heading="Discuss Your Business Goals."
        subheading="Share a brief overview of your business and the challenge you want to address. Our team will review your requirements and suggest next steps."
      />
    </div>
  );
}
