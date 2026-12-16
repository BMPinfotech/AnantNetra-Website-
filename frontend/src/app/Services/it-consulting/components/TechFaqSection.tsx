import { ServiceFloatingFaq } from "../../components/ServiceFloatingFaq";
import { techFaqs } from "../it-consulting.data";

export function TechFaqSection() {
  return (
    <ServiceFloatingFaq
      serviceName="Technology Consulting"
      ctaDescription="Discuss your software architecture, AI use case, or cloud consulting requirements with our engineering team."
      primaryCtaLabel="Discuss a Project"
      defaultService="Technology Strategy & Planning"
      sourcePage="it-consulting"
      faqs={techFaqs}
    />
  );
}
