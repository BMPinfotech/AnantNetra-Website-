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
    "Learn how AnantNetra Technologies handles personal information across its website, products, services, and communications.",
  path: "/privacy-policy",
  keywords: [
    "Privacy Policy",
    "Data Protection",
    "DPDP Act",
    "AnantNetra Technologies",
  ],
});

const listClass = "space-y-2 pl-5 list-disc marker:text-brand-accent";
const emailLinkClass =
  "font-medium text-brand-accent underline-offset-4 hover:underline";

const privacySections: LegalSectionItem[] = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction",
    content: (
      <>
        <p>
          At <strong className="text-brand-text">AnantNetra Technologies Private Limited</strong>{" "}
          (“AnantNetra”, “Company”, “we”, “our” or “us”), we believe privacy is
          an important part of responsible technology.
        </p>
        <p>
          This Privacy Policy explains how we collect, use, process, store and
          protect personal information when you visit our website, contact us,
          apply for an opportunity or use our products and services. We aim to
          handle personal information responsibly, use it for legitimate
          purposes and be clear about how it is processed.
        </p>
        <p>
          This Policy has been prepared with reference to applicable Indian
          laws, including the Digital Personal Data Protection Act, 2023
          (“DPDP Act”) and the Digital Personal Data Protection Rules, 2025
          (“DPDP Rules”), as and when their respective provisions become
          applicable and come into force.
        </p>
      </>
    ),
  },
  {
    id: "about-anantnetra",
    number: "02",
    title: "About AnantNetra",
    content: (
      <>
        <p>
          AnantNetra Technologies Private Limited is an Indian technology
          company incorporated in March 2026, with its business location in
          Jaipur, Rajasthan, India. The Company works across artificial
          intelligence, cybersecurity, software development and technology
          product engineering.
        </p>
        <p>
          Our website:{" "}
          <a
            href="https://anantnetra.com"
            target="_blank"
            rel="noopener noreferrer"
            className={emailLinkClass}
          >
            https://anantnetra.com
          </a>
        </p>
        <p>
          For privacy-related enquiries:{" "}
          <a href={`mailto:${site.email}`} className={emailLinkClass}>
            {site.email}
          </a>
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    number: "03",
    title: "Information We Collect",
    content: (
      <>
        <p>
          The information we collect depends on how you interact with
          AnantNetra, our website and our products.
        </p>
        <div>
          <h3 className="mb-2 font-heading font-semibold text-brand-text">
            3.1 Website Visitors
          </h3>
          <p>
            When you visit our website, certain technical and usage-related
            information may be collected, such as:
          </p>
          <ul className={listClass}>
            <li>IP address and general network information.</li>
            <li>Browser type and device information.</li>
            <li>Pages visited and time spent on pages.</li>
            <li>Referring website or source.</li>
            <li>Website interaction and navigation information.</li>
            <li>Technical logs and diagnostic information.</li>
          </ul>
          <p>
            We use website analytics technologies to understand visitor
            behaviour, measure website performance and improve the user
            experience.
          </p>
        </div>
        <div>
          <h3 className="mb-2 font-heading font-semibold text-brand-text">
            3.2 Contact and Business Enquiries
          </h3>
          <p>
            When you contact us through our website or other communication
            channels, we may collect:
          </p>
          <ul className={listClass}>
            <li>Name.</li>
            <li>Email address.</li>
            <li>Phone number, if provided.</li>
            <li>Organisation or company name.</li>
            <li>Enquiry subject and message.</li>
            <li>Other information you voluntarily share.</li>
          </ul>
          <p>
            We use this information to respond to enquiries, understand
            requirements and communicate about our products or services.
          </p>
        </div>
        <div>
          <h3 className="mb-2 font-heading font-semibold text-brand-text">
            3.3 Newsletter and Communications
          </h3>
          <p>
            If you subscribe to our newsletter or updates, we may collect your
            name, email address and subscription preferences. We use this
            information to send relevant company updates, announcements,
            articles and other communications you have requested or are
            otherwise permitted to receive. You may request to stop receiving
            promotional communications at any time.
          </p>
        </div>
        <div>
          <h3 className="mb-2 font-heading font-semibold text-brand-text">
            3.4 Recruitment and Career Applications
          </h3>
          <p>
            When you apply for an employment, internship or other professional
            opportunity, we may collect:
          </p>
          <ul className={listClass}>
            <li>Name and contact information.</li>
            <li>Resume or CV.</li>
            <li>Educational qualifications.</li>
            <li>Skills and professional experience.</li>
            <li>Portfolio and professional profile links.</li>
            <li>Information shared during interviews or recruitment discussions.</li>
          </ul>
          <p>
            We use this information to review applications, assess suitability,
            communicate with applicants and manage recruitment activities.
            Please share only information relevant to your application.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "product-information",
    number: "04",
    title: "Information Processed Through Our Products",
    content: (
      <>
        <p>
          AnantNetra develops technology products for different users and use
          cases. The information processed depends on the product, its
          functionality and how it is used.
        </p>
        <div>
          <h3 className="mb-2 font-heading font-semibold text-brand-text">
            4.1 QUANTIQEN — Security Decision Infrastructure
          </h3>
          <p>
            QUANTIQEN is AnantNetra’s in-house Software-as-a-Service (SaaS)
            product in the category of Security Decision Infrastructure (SDI).
            It is designed to help organisations structure security
            information, assess risks, understand potential business impact
            and prioritise security-related decisions.
          </p>
          <p>
            When organisations and authorised users use QUANTIQEN, information
            may include:
          </p>
          <ul className={listClass}>
            <li>User and organisation account information.</li>
            <li>Login and account-related information.</li>
            <li>API keys and access credentials.</li>
            <li>Asset-related information submitted by customers.</li>
            <li>Security assessment inputs and findings.</li>
            <li>Risk-related information and assessment outputs.</li>
            <li>Reports, recommendations and related technical information.</li>
            <li>Application activity and operational records.</li>
          </ul>
          <p>
            This information is processed to provide product functionality,
            manage accounts, support security assessments, generate relevant
            outputs, maintain product operations and protect the service
            against misuse.
          </p>
          <p>
            API credentials and security assessment information may be
            sensitive. Users should only submit information they are
            authorised to share and should protect their access credentials.
          </p>
        </div>
        <div>
          <h3 className="mb-2 font-heading font-semibold text-brand-text">
            4.2 NetraSecure AI — Cybersecurity Product
          </h3>
          <p>
            NetraSecure AI is AnantNetra’s consumer-facing cybersecurity
            product initiative, intended to make cybersecurity information and
            assistance more accessible to individuals.
          </p>
          <p>
            Depending on the features and services made available, the product
            may process information such as:
          </p>
          <ul className={listClass}>
            <li>Account or registration information, where applicable.</li>
            <li>Contact information provided by users.</li>
            <li>User-submitted questions or requests.</li>
            <li>URLs or other information submitted for security analysis.</li>
            <li>Technical information required to operate the service.</li>
            <li>Feedback and support communications.</li>
          </ul>
          <p>
            Such information may be used to provide requested functionality,
            respond to users, improve the product, maintain service operations
            and address security-related issues.
          </p>
          <p>
            Users should avoid submitting passwords, financial credentials,
            confidential documents or other sensitive information unless a
            specific feature expressly requires it and provides appropriate
            instructions. The information processed by NetraSecure AI will
            depend on the features a user actually accesses.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    number: "05",
    title: "How We Use Information",
    content: (
      <>
        <p>We may use information for the following purposes:</p>
        <ol className="space-y-2 pl-5 list-decimal marker:text-brand-accent">
          <li>Responding to enquiries and communication requests.</li>
          <li>Managing business relationships and customer interactions.</li>
          <li>Providing and maintaining our products and services.</li>
          <li>Creating and managing user accounts where applicable.</li>
          <li>Processing information submitted through QUANTIQEN and NetraSecure AI.</li>
          <li>Reviewing recruitment and internship applications.</li>
          <li>Sending requested newsletters and company updates.</li>
          <li>Understanding website and product usage.</li>
          <li>Improving functionality, performance and user experience.</li>
          <li>Identifying misuse, suspicious activity and technical issues.</li>
          <li>Maintaining appropriate business and operational records.</li>
          <li>Meeting applicable legal and regulatory requirements.</li>
        </ol>
        <p>
          We aim to use personal information only for relevant and legitimate
          purposes, with an appropriate legal basis.
        </p>
      </>
    ),
  },
  {
    id: "cookies-and-analytics",
    number: "06",
    title: "Cookies and Website Analytics",
    content: (
      <>
        <p>
          Our website may use cookies and similar technologies to support
          functionality, understand visitor activity and improve website
          performance. These technologies may collect information about:
        </p>
        <ul className={listClass}>
          <li>Website visits and navigation.</li>
          <li>Browser and device characteristics.</li>
          <li>Visitor interactions.</li>
          <li>Traffic sources.</li>
          <li>Website performance and usage patterns.</li>
        </ul>
        <p>
          You can manage or restrict cookies through your browser settings.
          Some website features may not function as intended if certain cookies
          are disabled. Where consent is required under applicable law, we will
          provide an appropriate mechanism for obtaining and managing it.
        </p>
      </>
    ),
  },
  {
    id: "service-providers",
    number: "07",
    title: "Service Providers and External Processing",
    content: (
      <>
        <p>
          We may use trusted external service providers and technology
          partners to support our website, products, communications, hosting,
          infrastructure, analytics, database operations and other business
          activities. These service providers may process information on our
          behalf or as part of providing their services.
        </p>
        <p>
          We seek to limit such processing to what is reasonably necessary for
          the relevant business or product purpose and to apply appropriate
          contractual, operational and access arrangements.
        </p>
        <p>
          We do not publish internal infrastructure configurations, system
          architecture, access arrangements or technical security details in
          this Policy. Such information is maintained separately as part of
          our internal operational and security documentation.
        </p>
      </>
    ),
  },
  {
    id: "sharing-information",
    number: "08",
    title: "Sharing of Information",
    content: (
      <>
        <p>We may disclose information where reasonably necessary:</p>
        <ul className={listClass}>
          <li>To service providers supporting our business, website or products.</li>
          <li>To authorised personnel responsible for relevant business or operational activities.</li>
          <li>To professional advisers where necessary.</li>
          <li>To government authorities, regulators or law enforcement agencies where legally required.</li>
          <li>To protect our rights, users, products or business operations.</li>
          <li>In connection with a merger, restructuring or transfer of business, subject to applicable law.</li>
        </ul>
        <p>
          We do not permit access to personal information merely for unrelated
          purposes.
        </p>
      </>
    ),
  },
  {
    id: "storage-retention-deletion",
    number: "09",
    title: "Data Storage, Retention and Deletion",
    content: (
      <>
        <p>
          We retain information for as long as reasonably necessary to fulfil
          the purpose for which it was collected, provide our services,
          maintain appropriate records or meet applicable legal requirements.
          Retention periods may vary depending on the nature of the
          information.
        </p>
        <p>For example:</p>
        <ul className={listClass}>
          <li>Contact information may be retained while an enquiry is being handled and for appropriate business records.</li>
          <li>Newsletter information may be retained while a subscription remains active and as needed to manage subscription preferences.</li>
          <li>Recruitment information may be retained during the recruitment process and for an appropriate period afterwards.</li>
          <li>Product account and security assessment information may be retained for product functionality, customer support, security and applicable contractual or legal purposes.</li>
          <li>Technical records may be retained for operational, troubleshooting and security purposes.</li>
        </ul>
        <p>
          When information is no longer required, we will take appropriate
          steps to delete or otherwise dispose of it, subject to applicable
          legal obligations and legitimate retention requirements.
        </p>
      </>
    ),
  },
  {
    id: "data-security",
    number: "10",
    title: "Data Security",
    content: (
      <>
        <p>
          We understand that personal information, account details and
          security-related information require responsible handling. We take
          reasonable technical and organisational measures intended to
          protect information against unauthorised access, misuse, loss,
          alteration or disclosure.
        </p>
        <p>
          Access to information is intended to be limited to authorised
          purposes and relevant operational requirements. However, no website,
          application, network or digital storage environment can be
          guaranteed to be completely secure. Users should also take
          reasonable steps to protect their accounts, devices and credentials.
        </p>
        <p>
          We do not claim any certification or independent security
          assessment through this Policy unless separately and expressly
          verified.
        </p>
      </>
    ),
  },
  {
    id: "data-protection-rights",
    number: "11",
    title: "Data Protection and Your Rights",
    content: (
      <>
        <p>
          AnantNetra intends to handle personal information in accordance with
          applicable Indian data protection requirements, including the DPDP
          Act and DPDP Rules.
        </p>
        <p>
          Subject to the applicability and commencement of the relevant
          provisions, individuals may have rights relating to their personal
          data, including:
        </p>
        <ul className={listClass}>
          <li>Accessing information about personal data processing.</li>
          <li>Requesting correction or updating of inaccurate information.</li>
          <li>Requesting erasure where legally applicable.</li>
          <li>Withdrawing consent where processing is based on consent.</li>
          <li>Raising grievances concerning personal data processing.</li>
          <li>Exercising other rights available under applicable law.</li>
        </ul>
        <p>
          Requests can be sent to{" "}
          <a href={`mailto:${site.email}`} className={emailLinkClass}>
            {site.email}
          </a>
          . We may request reasonable information to verify the identity and
          authority of the person making a request.
        </p>
        <p>
          Where an organisation uses QUANTIQEN or another AnantNetra product
          to process information about its own users, employees or customers,
          that organisation may also have responsibilities under applicable
          data protection law.
        </p>
      </>
    ),
  },
  {
    id: "personal-data-breaches",
    number: "12",
    title: "Personal Data Breaches",
    content: (
      <p>
        If we become aware of a personal data breach involving information
        under our responsibility, we will assess the incident and take
        appropriate steps in accordance with applicable legal requirements.
        Where notification is required by law, we will follow the relevant
        notification process and timelines.
      </p>
    ),
  },
  {
    id: "childrens-privacy",
    number: "13",
    title: "Children’s Privacy",
    content: (
      <>
        <p>
          Our website and business services are not specifically designed to
          collect children’s personal data.
        </p>
        <p>
          Where a product or service is made available to children, the
          applicable legal requirements and safeguards will be considered
          before processing their personal data. We do not knowingly seek to
          collect children’s personal information in circumstances where
          legally required authorisation or safeguards have not been
          addressed.
        </p>
      </>
    ),
  },
  {
    id: "third-party-websites",
    number: "14",
    title: "Third-Party Websites",
    content: (
      <p>
        Our website or products may contain links to external websites,
        services or platforms. We do not control the independent privacy
        practices or content of those external services. Users should review
        the applicable privacy notices before sharing personal information
        with them.
      </p>
    ),
  },
  {
    id: "policy-changes",
    number: "15",
    title: "Changes to This Privacy Policy",
    content: (
      <p>
        We may update this Policy to reflect changes in our products,
        services, business practices, technology or applicable legal
        requirements. The latest version will be published on our website
        with an updated date.
      </p>
    ),
  },
  {
    id: "contact-us",
    number: "16",
    title: "Contact Us",
    content: (
      <>
        <p>
          For privacy-related questions, requests or grievances, contact:
        </p>
        <address className="not-italic">
          <p>{site.legalName}</p>
          <p>Jaipur, Rajasthan, India</p>
          <p>
            Website:{" "}
            <a
              href="https://anantnetra.com"
              target="_blank"
              rel="noopener noreferrer"
              className={emailLinkClass}
            >
              https://anantnetra.com
            </a>
          </p>
          <p>
            Email:{" "}
            <a href={`mailto:${site.email}`} className={emailLinkClass}>
              {site.email}
            </a>
          </p>
        </address>
        <p>
          Please describe your request clearly so that we can direct it to the
          appropriate person or team.
        </p>
        <p>
          We believe privacy should be explained clearly and practised
          responsibly. This Policy describes our general approach to handling
          information and should be read alongside any additional
          product-specific notices or agreements that may apply.
        </p>
      </>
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
      description="How AnantNetra handles personal information across its website, products, services and communications."
      summaryTitle="Privacy at AnantNetra"
      summaryText="We aim to handle personal information responsibly, use it for relevant purposes and explain how it is processed. This Policy reflects applicable Indian data protection requirements as their provisions come into force."
      companionLabel="Read Terms & Conditions"
      companionHref="/terms"
      highlights={[
        { label: "Effective date", value: "17 December 2026" },
        { label: "Last updated", value: "17 December 2026" },
        { label: "Privacy contact", value: site.email },
      ]}
      sections={privacySections}
    />
  );
}
