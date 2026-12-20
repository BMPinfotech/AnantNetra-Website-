import type { Metadata } from "next";

import { buildMetadata } from "@/lib/metadata";
import { ServiceEnquirySection } from "../components/ServiceEnquirySection";
import { ServiceJsonLd } from "../components/ServiceJsonLd";
import { CyberApproachSection } from "./components/CyberApproachSection";
import { CyberAudienceSection } from "./components/CyberAudienceSection";
import { CyberChallengeSection } from "./components/CyberChallengeSection";
import { CyberDeliverablesSection } from "./components/CyberDeliverablesSection";
import { CyberFaqSection } from "./components/CyberFaqSection";
import { CyberFinalCtaSection } from "./components/CyberFinalCtaSection";
import { CyberHeroSection } from "./components/CyberHeroSection";
import { CyberQuantiqenSection } from "./components/CyberQuantiqenSection";
import { CyberServicesSection } from "./components/CyberServicesSection";
import { CyberWhyAnantNetraSection } from "./components/CyberWhyAnantNetraSection";
import { cyberFaqs, cyberServiceOptions } from "./cyber-security.data";

export const metadata: Metadata = buildMetadata({
  title:
    "Cybersecurity Services in India | Security Assessment & Risk Advisory | AnantNetra",
  description:
    "Identify security weaknesses, understand digital risks and strengthen your business security with AnantNetra's cybersecurity assessment and advisory services.",
  path: "/services/cyber-security",
  keywords: [
    "Cybersecurity Services in India",
    "Cybersecurity Services Jaipur",
    "Cybersecurity Assessment",
    "Website Security Assessment",
    "Web Application Security Testing",
    "VAPT Services India",
    "Vulnerability Assessment",
    "Penetration Testing",
    "Cloud Security Review",
    "API Security Assessment",
    "Cyber Risk Assessment",
    "Security Audit Services",
    "Cybersecurity Consulting for Businesses",
    "AnantNetra Technologies",
  ],
});

export default function CyberSecurityPage() {
  return (
    <div className="min-h-screen bg-brand-ink text-brand-text">
      <ServiceJsonLd
        pageUrl="/services/cyber-security"
        pageName="Cybersecurity Services in India | AnantNetra Technologies"
        pageDescription="Identify security weaknesses, understand digital risks and strengthen your business security with AnantNetra's cybersecurity assessment and advisory services."
        serviceName="Cybersecurity Services"
        serviceType="Cybersecurity Assessment & Risk Advisory"
        serviceDescription="Structured website security assessments, vulnerability assessments, scoped penetration testing, security reviews, cloud security reviews and cybersecurity advisory."
        breadcrumbName="Cybersecurity Services"
        faqs={cyberFaqs}
      />
      <CyberHeroSection />
      <CyberChallengeSection />
      <CyberServicesSection />
      <CyberApproachSection />
      <CyberDeliverablesSection />
      <CyberAudienceSection />
      <CyberWhyAnantNetraSection />
      <CyberQuantiqenSection />
      <CyberFaqSection />
      <CyberFinalCtaSection />
      <ServiceEnquirySection
        sourcePage="Cybersecurity Services"
        defaultService="Website Security Assessment"
        serviceOptions={cyberServiceOptions}
        heading="Request a Security Assessment or Advisory Call."
        subheading="Share a brief overview of your website, application or security concern. We will review your requirements and suggest an appropriate scope."
      />
    </div>
  );
}
