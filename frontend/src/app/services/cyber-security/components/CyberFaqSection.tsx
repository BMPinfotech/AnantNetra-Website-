import { ServiceFloatingFaq } from "../../components/ServiceFloatingFaq";
import { cyberFaqs } from "../cyber-security.data";

export function CyberFaqSection() {
  return (
    <ServiceFloatingFaq
      serviceName="Cybersecurity Services"
      ctaDescription="Request a security assessment or speak with our team about your application, website, or infrastructure security posture."
      primaryCtaLabel="Request an Assessment"
      defaultService="Website Security Assessment"
      sourcePage="cyber-security"
      faqs={cyberFaqs}
    />
  );
}
