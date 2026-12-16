import type { Metadata } from "next";

import {
  LegalDocumentLayout,
  type LegalSectionItem,
} from "@/components/brand/LegalDocumentLayout";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Terms & Conditions | AnantNetra Technologies",
  description:
    "Read the Terms of Use and Terms & Conditions governing your access to AnantNetra Technologies websites, software products, and consulting services.",
  path: "/terms",
  keywords: [
    "Terms and Conditions",
    "Terms of Use",
    "AnantNetra Technologies",
    "Service Agreement",
  ],
});

const listClass = "space-y-2 pl-5 list-disc marker:text-brand-accent";

const termsSections: LegalSectionItem[] = [
  {
    id: "definitions",
    number: "01",
    title: "Definitions",
    content: (
      <ul className={listClass}>
        <li>
          <strong className="text-brand-text">Confidential Information:</strong> All proprietary or technical information not publicly known.
        </li>
        <li>
          <strong className="text-brand-text">Content:</strong> Data, images, code, or documentation accessed through our services.
        </li>
        <li>
          <strong className="text-brand-text">Cookies:</strong> Small data files stored by a browser to enhance user experience.
        </li>
        <li>
          <strong className="text-brand-text">Service Agreement:</strong> Any formal contract or statement of work between you and AnantNetra.
        </li>
        <li>
          <strong className="text-brand-text">Applicable Laws:</strong> Includes the IT Act 2000 (India), GDPR, CCPA, and other global regulations.
        </li>
      </ul>
    ),
  },
  {
    id: "registration",
    number: "02",
    title: "Registration",
    content: (
      <p>
        By registering or accessing our services, you agree to provide accurate information
        and be bound by these Terms from your first use.
      </p>
    ),
  },
  {
    id: "license-usage",
    number: "03",
    title: "License & Usage",
    content: (
      <p>
        We grant you a limited, non-transferable, revocable, and non-exclusive license to use
        our services during the agreed period. You may not reverse-engineer, resell, or use
        them for unlawful purposes.
      </p>
    ),
  },
  {
    id: "user-obligations",
    number: "04",
    title: "User Obligations",
    content: (
      <ul className={listClass}>
        <li>Use the services responsibly and lawfully.</li>
        <li>Provide accurate and updated information.</li>
        <li>Do not attempt unauthorized access or disrupt systems.</li>
        <li>Comply with all local and international laws.</li>
        <li>Maintain confidentiality of credentials and data.</li>
      </ul>
    ),
  },
  {
    id: "payments-invoicing",
    number: "05",
    title: "Payments and Invoicing",
    content: (
      <ul className={listClass}>
        <li>Payments must be made as per contract or invoice timelines.</li>
        <li>Prices exclude applicable taxes or transaction fees.</li>
        <li>Once services are rendered, payments are non-refundable unless otherwise agreed.</li>
        <li>Late payments may incur interest as per agreed terms.</li>
      </ul>
    ),
  },
  {
    id: "intellectual-property",
    number: "06",
    title: "Intellectual Property",
    content: (
      <p>
        All intellectual property created by AnantNetra Technologies remains its property unless
        otherwise stated in writing. Users may only use deliverables for internal or authorized purposes.
      </p>
    ),
  },
  {
    id: "confidentiality",
    number: "07",
    title: "Confidentiality",
    content: (
      <p>
        Both parties agree not to disclose any confidential information obtained during engagement,
        except when required by law. These obligations survive termination of the agreement.
      </p>
    ),
  },
  {
    id: "warranties-disclaimers",
    number: "08",
    title: "Warranties & Disclaimers",
    content: (
      <ul className={listClass}>
        <li>Services are provided using reasonable care and skill.</li>
        <li>However, they are offered &ldquo;as is&rdquo; without warranty of uninterrupted operation.</li>
        <li>The user assumes all risks related to usage.</li>
      </ul>
    ),
  },
  {
    id: "limitation-of-liability",
    number: "09",
    title: "Limitation of Liability",
    content: (
      <p>
        AnantNetra Technologies shall not be liable for indirect or consequential damages.
        Total liability shall not exceed the amount paid by the user in the preceding 12 months.
      </p>
    ),
  },
  {
    id: "indemnification",
    number: "10",
    title: "Indemnification",
    content: (
      <p>
        You agree to indemnify and hold AnantNetra Technologies harmless from any claims arising from
        misuse, legal violations, or breaches of these Terms.
      </p>
    ),
  },
  {
    id: "security",
    number: "11",
    title: "Security",
    content: (
      <p>
        We follow industry-standard cybersecurity practices under ISO/IEC 27001 and GDPR.
        However, no system is completely secure, and we are not liable for breaches beyond reasonable control.
      </p>
    ),
  },
  {
    id: "termination",
    number: "12",
    title: "Termination",
    content: (
      <p>
        We reserve the right to suspend or terminate access for violations, misconduct, or non-payment.
        Upon termination, all confidential materials must be destroyed or returned.
      </p>
    ),
  },
  {
    id: "force-majeure",
    number: "13",
    title: "Force Majeure",
    content: (
      <p>
        Neither party shall be liable for delays or failures caused by events beyond their control,
        including natural disasters, cyberattacks, or government restrictions.
      </p>
    ),
  },
  {
    id: "governing-law",
    number: "14",
    title: "Governing Law & Jurisdiction",
    content: (
      <p>
        These Terms are governed by the laws of India, with disputes subject to the exclusive
        jurisdiction of the courts in Rajasthan, India.
      </p>
    ),
  },
  {
    id: "dispute-resolution",
    number: "15",
    title: "Dispute Resolution",
    content: (
      <p>
        Disputes shall first be resolved amicably. If unresolved, they will be referred to
        arbitration in Jaipur, Rajasthan under the Arbitration and Conciliation Act, 1996.
      </p>
    ),
  },
  {
    id: "modifications",
    number: "16",
    title: "Modifications",
    content: (
      <p>
        AnantNetra Technologies may update these Terms from time to time. Continued use of
        services constitutes acceptance of the updated Terms.
      </p>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal · Terms of Use"
      title={
        <>
          Terms &amp;{" "}
          <span className="brand-text-gradient">Conditions</span>
        </>
      }
      description="Clear terms governing access to AnantNetra Technologies websites, software platforms, and consulting engagements."
      summaryTitle="TERMS OF USE (ToU)"
      summaryText="This Terms of Use (“ToU”) governs your use of services provided by AnantNetra Technologies (“Service Provider”), an IT and Business Consultancy Company founded in 2023, headquartered in Rajasthan, India. By using our website or services, you agree to these Terms."
      companionLabel="Read Privacy Policy"
      companionHref="/privacy-policy"
      highlights={[
        { label: "Jurisdiction", value: "Rajasthan, India" },
        { label: "Arbitration", value: "Jaipur (Act, 1996)" },
        { label: "Security Alignment", value: "ISO/IEC 27001 & GDPR" },
      ]}
      sections={termsSections}
    />
  );
}
