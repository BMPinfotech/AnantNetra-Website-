import { ServiceFloatingFaq } from "../../components/ServiceFloatingFaq";
import { businessFaqs } from "../business-consulting.data";

export function BusinessFaqSection() {
  return (
    <ServiceFloatingFaq
      serviceName="Business Consultancy"
      ctaDescription="Share your business objectives, market research goals, or process challenges and get structured next steps."
      primaryCtaLabel="Discuss Strategy"
      defaultService="Business Strategy & Planning"
      sourcePage="business-consulting"
      faqs={businessFaqs}
    />
  );
}
