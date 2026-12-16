import type { Metadata } from "next";

import {
  LegalDocumentLayout,
  type LegalSectionItem,
} from "@/components/brand/LegalDocumentLayout";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | AnantNetra Technologies",
  description:
    "Learn how AnantNetra Technologies collects, uses, stores, and protects your personal information across our website and global technology consulting services.",
  path: "/privacy-policy",
  keywords: [
    "Privacy Policy",
    "Data Protection",
    "GDPR",
    "AnantNetra Technologies",
  ],
});

const listClass = "space-y-2 pl-5 list-disc marker:text-brand-accent";

const privacySections: LegalSectionItem[] = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    content: (
      <>
        <p>
          Welcome to <strong className="text-brand-text">AnantNetra Technologies</strong> (“AnantNetra”, “we”, “our”, “us”).
          We are a global IT and business consultancy company founded in 2023,
          dedicated to providing innovative technology solutions, AI-driven business consulting,
          full-stack development, and digital transformation services to clients worldwide.
        </p>
        <p>
          Your privacy is very important to us. This Privacy Policy explains how we collect,
          use, disclose, and safeguard your information when you visit our website{" "}
          <a
            href="https://www.anantnetra.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-accent underline-offset-4 hover:underline"
          >
            www.anantnetra.com
          </a>
          , communicate with us, or use our services.
        </p>
        <p>
          By using our Website or services, you agree to the terms of this Privacy Policy.
          If you do not agree, please do not use our Website or share any personal information with us.
        </p>
      </>
    ),
  },
  {
    id: "information-collected",
    number: "02",
    title: "What Information We Collect",
    content: (
      <div className="space-y-4">
        <div>
          <h3 className="font-heading font-semibold text-brand-text mb-2">
            A. Information You Provide Voluntarily
          </h3>
          <ul className={listClass}>
            <li>Name, email address, phone number, business name, and designation</li>
            <li>Billing or payment details (when applicable)</li>
            <li>Information shared through forms, chat, or email communication</li>
            <li>Any files, project briefs, or documentation you provide for service delivery</li>
            <li>Job or internship applications submitted to us</li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-brand-text mb-2">
            B. Information Collected Automatically
          </h3>
          <ul className={listClass}>
            <li>IP address, browser type, operating system, and device information</li>
            <li>Pages viewed, time spent, and referring website or source</li>
            <li>Log data, cookies, and analytics information</li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-brand-text mb-2">
            C. Information from Third Parties
          </h3>
          <p>
            We may receive information from trusted business partners, affiliates, or publicly available sources,
            always ensuring compliance with applicable data protection laws.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "how-we-use-information",
    number: "03",
    title: "How We Use Your Information",
    content: (
      <>
        <ul className={listClass}>
          <li>To provide and maintain our services</li>
          <li>To personalize your experience and improve service quality</li>
          <li>To process requests, inquiries, or transactions</li>
          <li>To send updates, promotional offers, or newsletters (only if opted in)</li>
          <li>To comply with legal obligations and prevent fraudulent activities</li>
          <li>To manage recruitment, internship, or partnership processes</li>
          <li>To deliver region-specific services according to your country or local regulations</li>
        </ul>
        <p className="pt-1 font-medium text-brand-text">
          We will never sell, rent, or trade your personal data with any third party.
        </p>
      </>
    ),
  },
  {
    id: "global-data-transfers",
    number: "04",
    title: "Global Data Handling & Cross-Border Transfers",
    content: (
      <p>
        As a company serving clients globally, we may process and store your information in countries outside your own.
        We ensure that any such data transfer complies with applicable international data protection laws,
        using safeguards like Standard Contractual Clauses (SCCs) to ensure your data remains protected.
      </p>
    ),
  },
  {
    id: "data-retention",
    number: "05",
    title: "Data Retention",
    content: (
      <p>
        We retain your personal data only as long as necessary to fulfill the purposes outlined in this policy or as required by law.
        Once no longer needed, we securely delete or anonymize your information.
      </p>
    ),
  },
  {
    id: "data-protection",
    number: "06",
    title: "How We Protect Your Information",
    content: (
      <>
        <ul className={listClass}>
          <li>Data encryption in transit and at rest</li>
          <li>Regular security audits and access control measures</li>
          <li>Employee training on data privacy best practices</li>
        </ul>
        <p>
          While we strive to protect your information, no system is completely immune to risks.
        </p>
      </>
    ),
  },
  {
    id: "sharing-disclosure",
    number: "07",
    title: "Sharing & Disclosure of Information",
    content: (
      <ul className={listClass}>
        <li>With trusted employees, contractors, and partners (under confidentiality)</li>
        <li>With third-party service providers (e.g., hosting, analytics, payment gateways)</li>
        <li>When required by law or to protect our rights and safety</li>
        <li>During mergers, acquisitions, or restructuring</li>
      </ul>
    ),
  },
  {
    id: "data-rights",
    number: "08",
    title: "Your Data Rights",
    content: (
      <p>
        Depending on your location, you may have rights to access, rectify, delete, or restrict the use of your personal data.
        You can contact us at{" "}
        <a
          href={`mailto:${site.email}`}
          className="font-semibold text-brand-accent underline-offset-4 hover:underline"
        >
          {site.email}
        </a>{" "}
        to exercise these rights.
      </p>
    ),
  },
  {
    id: "cookies",
    number: "09",
    title: "Cookies & Similar Technologies",
    content: (
      <p>
        We use cookies and tracking tools to improve your experience. You can manage preferences in your browser settings.
      </p>
    ),
  },
  {
    id: "external-links",
    number: "10",
    title: "Links to Other Websites",
    content: (
      <p>
        Our website may contain external links. We are not responsible for the content or privacy practices of other sites.
      </p>
    ),
  },
  {
    id: "childrens-privacy",
    number: "11",
    title: "Children’s Privacy",
    content: (
      <p>
        We do not knowingly collect personal data from individuals under 16. If we become aware, we will delete it promptly.
      </p>
    ),
  },
  {
    id: "updates",
    number: "12",
    title: "Updates to This Privacy Policy",
    content: (
      <p>
        This policy may be updated periodically. Please review this page to stay informed.
      </p>
    ),
  },
  {
    id: "legal-basis",
    number: "13",
    title: "Legal Basis for Processing",
    content: (
      <p>
        Depending on your region, our legal bases include consent, contractual necessity, legal obligations,
        legitimate interests, and public interest.
      </p>
    ),
  },
  {
    id: "contact-us",
    number: "14",
    title: "Contact Us",
    content: (
      <p>
        If you have questions or concerns, contact us via our website{" "}
        <a
          href="https://www.anantnetra.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-brand-accent underline-offset-4 hover:underline"
        >
          www.anantnetra.com
        </a>{" "}
        or email{" "}
        <a
          href={`mailto:${site.email}`}
          className="font-medium text-brand-accent underline-offset-4 hover:underline"
        >
          {site.email}
        </a>
        .
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal · Privacy & Data Protection"
      title={
        <>
          Privacy{" "}
          <span className="brand-text-gradient">Policy</span>
        </>
      }
      description="How AnantNetra Technologies collects, safeguards, processes, and respects your personal data globally."
      summaryTitle="Commitment to Data Privacy"
      summaryText="We process personal information transparently, apply encryption in transit and at rest, and never sell, rent, or trade your personal data with any third party."
      companionLabel="Read Terms & Conditions"
      companionHref="/terms"
      highlights={[
        { label: "Data Sale", value: "Never Sold or Traded" },
        { label: "Transfers", value: "SCC Safeguards" },
        { label: "Privacy Contact", value: site.email },
      ]}
      sections={privacySections}
    />
  );
}
