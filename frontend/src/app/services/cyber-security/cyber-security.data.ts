import type { FaqItem } from "../components/ServiceJsonLd";

export const cyberServiceOptions = [
  "Website Security Assessment",
  "Vulnerability Assessment",
  "Penetration Testing",
  "Security Audit & Risk Review",
  "Cloud & Infrastructure Security Review",
  "Cybersecurity Advisory",
  "General Security Assessment",
];

export const cyberProblems = [
  {
    number: "01",
    title: "Hidden Security Weaknesses",
    description:
      "A website or application may contain configuration issues, outdated components or other weaknesses that deserve attention.",
  },
  {
    number: "02",
    title: "Unclear Risk Priorities",
    description:
      "A list of technical findings is not enough. Businesses need to understand which issues require attention first.",
  },
  {
    number: "03",
    title: "No Clear Next Step",
    description:
      "Security reports should do more than describe problems. They should help teams understand what to fix and how to move forward.",
  },
] as const;

export type CyberServiceCardItem = {
  code: string;
  title: string;
  intro: string;
  scopeNote: string;
  listTitle: string;
  items: string[];
  deliverable: string;
  importantNote?: string;
  buttonLabel: string;
  serviceOption: string;
};

export const cyberServices: CyberServiceCardItem[] = [
  {
    code: "SERVICE 01",
    title: "Website Security Assessment",
    intro:
      "Your website is often the first interaction customers have with your business. Its security deserves more than a quick visual check.",
    scopeNote:
      "We review the publicly accessible website and relevant security configurations within the agreed assessment scope to identify potential weaknesses and areas that may need attention.",
    listTitle: "What the assessment can cover:",
    items: [
      "Security headers and configuration review.",
      "HTTPS and TLS configuration checks.",
      "Publicly exposed information.",
      "Common website security weaknesses.",
      "Relevant technology and exposure observations.",
      "Risk-based recommendations.",
    ],
    deliverable:
      "A structured website security assessment report with observations, risk ratings and recommended next steps.",
    buttonLabel: "Request Website Assessment",
    serviceOption: "Website Security Assessment",
  },
  {
    code: "SERVICE 02",
    title: "Vulnerability Assessment",
    intro:
      "Understanding your security weaknesses is an important step towards reducing risk.",
    scopeNote:
      "We assess agreed systems, applications or assets to identify potential vulnerabilities and help your team understand their relevance.",
    listTitle: "What the engagement can cover:",
    items: [
      "Agreed asset and scope identification.",
      "Vulnerability discovery.",
      "Finding validation, where included in scope.",
      "Risk classification and prioritisation.",
      "Remediation recommendations.",
      "Assessment summary and reporting.",
    ],
    deliverable:
      "A vulnerability assessment report explaining identified findings, their priority and suggested remediation actions.",
    buttonLabel: "Discuss an Assessment",
    serviceOption: "Vulnerability Assessment",
  },
  {
    code: "SERVICE 03",
    title: "Penetration Testing",
    intro:
      "A system may appear secure while still containing weaknesses that could be exploited.",
    scopeNote:
      "Where the engagement scope, authorisation and testing capabilities allow, penetration testing provides a controlled way to evaluate the security of an application or system.",
    listTitle: "Potential engagement areas:",
    items: [
      "Web application security testing.",
      "API security testing.",
      "Network security testing.",
      "Authentication and access-control review.",
      "Selected configuration and security-control testing.",
    ],
    deliverable:
      "A scoped testing report containing validated findings, supporting evidence where appropriate, risk ratings and remediation guidance.",
    importantNote:
      "Only testing categories that the company is equipped and authorised to deliver are advertised. Testing is never performed without written permission and an agreed scope.",
    buttonLabel: "Discuss Penetration Testing",
    serviceOption: "Penetration Testing",
  },
  {
    code: "SERVICE 04",
    title: "Security Audit & Risk Review",
    intro:
      "Security is not only about technical vulnerabilities. Policies, processes, access management and internal practices also matter.",
    scopeNote:
      "We help organisations review relevant security controls, identify gaps and understand where improvements may be required.",
    listTitle: "Potential engagement areas:",
    items: [
      "Security control review.",
      "Access-management review.",
      "Security policy review.",
      "Risk identification.",
      "Documentation and process review.",
      "Gap assessment against an agreed framework.",
    ],
    deliverable:
      "A security review document outlining observations, gaps and practical improvement recommendations.",
    importantNote:
      "Certification, formal compliance assurance or auditor accreditation is not claimed unless the appropriate qualifications and scope are in place.",
    buttonLabel: "Request a Security Review",
    serviceOption: "Security Audit & Risk Review",
  },
  {
    code: "SERVICE 05",
    title: "Cloud & Infrastructure Security Review",
    intro:
      "Cloud environments need careful configuration and access management.",
    scopeNote:
      "We can review agreed cloud or infrastructure components to identify security-related configuration and operational concerns.",
    listTitle: "Potential engagement areas:",
    items: [
      "Cloud configuration review.",
      "Identity and access management.",
      "Public exposure review.",
      "Storage permissions.",
      "Network security configurations.",
      "Backup and security-control observations.",
    ],
    deliverable:
      "A scoped infrastructure security review with findings and recommended improvements.",
    buttonLabel: "Discuss Cloud Security",
    serviceOption: "Cloud & Infrastructure Security Review",
  },
  {
    code: "SERVICE 06",
    title: "Cybersecurity Advisory",
    intro:
      "Sometimes a business needs direction before investing in more tools or security services.",
    scopeNote:
      "We help teams understand their current concerns, evaluate possible approaches and identify practical security improvement priorities.",
    listTitle: "Support areas:",
    items: [
      "Security improvement planning.",
      "Risk-priority discussions.",
      "Security architecture guidance.",
      "Security tool evaluation.",
      "Basic security awareness planning.",
      "Security roadmap recommendations.",
    ],
    deliverable:
      "A practical advisory summary with recommended actions and suggested priorities.",
    buttonLabel: "Talk to a Security Advisor",
    serviceOption: "Cybersecurity Advisory",
  },
];

export const cyberApproachSteps = [
  {
    step: "Step 01",
    title: "Understand",
    description:
      "We discuss your business, systems, concerns and the reason you need an assessment.",
  },
  {
    step: "Step 02",
    title: "Define the Scope",
    description:
      "We agree on the assets, systems, testing boundaries, permissions and expected deliverables.",
  },
  {
    step: "Step 03",
    title: "Assess",
    description:
      "We carry out the agreed security review using appropriate assessment methods.",
  },
  {
    step: "Step 04",
    title: "Explain",
    description:
      "We organise the findings, explain their relevance and highlight the areas that need attention.",
  },
  {
    step: "Step 05",
    title: "Recommend",
    description:
      "We provide practical recommendations to help your team plan the next steps.",
  },
] as const;

export const cyberDeliverables = [
  {
    title: "Assessment Summary",
    description:
      "A clear overview of the work performed and the key observations.",
  },
  {
    title: "Identified Findings",
    description:
      "Relevant findings organised with supporting information.",
  },
  {
    title: "Risk Prioritisation",
    description:
      "A structured view of which issues deserve attention first.",
  },
  {
    title: "Recommended Actions",
    description:
      "Practical guidance for addressing identified concerns.",
  },
] as const;

export const cyberAudiences = [
  {
    title: "Startups",
    description:
      "Build stronger security practices as your product, team and customer base grow.",
  },
  {
    title: "Small & Medium Businesses",
    description:
      "Understand your digital exposure without needing to build a large internal security team.",
  },
  {
    title: "Technology Companies",
    description:
      "Review websites, applications, APIs and agreed infrastructure components.",
  },
  {
    title: "Growing Organisations",
    description:
      "Bring greater structure and visibility to security assessments and improvement planning.",
  },
] as const;

export const cyberWhyPoints = [
  {
    title: "Business-Aware Thinking",
    description:
      "We consider why a security issue matters to the organisation.",
  },
  {
    title: "Clear Communication",
    description:
      "We explain technical observations in language teams can understand.",
  },
  {
    title: "Practical Recommendations",
    description:
      "We focus on improvements that can be evaluated and acted upon.",
  },
  {
    title: "Defined Engagements",
    description:
      "We establish scope and expectations before work begins.",
  },
] as const;

export const cyberFaqs: FaqItem[] = [
  {
    question: "What is a cybersecurity assessment?",
    answer:
      "A cybersecurity assessment is a structured review of agreed systems, applications or digital assets to identify potential weaknesses and understand security risks.",
  },
  {
    question:
      "What is the difference between a vulnerability assessment and penetration testing?",
    answer:
      "A vulnerability assessment focuses on identifying and prioritising potential security weaknesses. Penetration testing goes further by attempting controlled validation of selected weaknesses within an authorised scope.",
  },
  {
    question: "Can you assess our business website?",
    answer:
      "Yes, subject to an agreed scope and permission. The assessment can review relevant publicly accessible security aspects of the website.",
  },
  {
    question: "Will we receive a security report?",
    answer:
      "Yes. The deliverables are agreed before the engagement and may include findings, risk ratings, observations and recommended actions.",
  },
  {
    question: "Do you provide cybersecurity services to startups?",
    answer:
      "We work with organisations at different stages, including startups and growing businesses. The scope can be discussed according to your requirements.",
  },
  {
    question: "Can you help us understand the findings after the assessment?",
    answer:
      "Yes. The engagement can include a discussion of findings and recommendations, depending on the agreed deliverables.",
  },
  {
    question: "Do you provide compliance certification?",
    answer:
      "An assessment or advisory engagement should not be confused with certification. Any formal certification or compliance engagement depends on the applicable requirements, authorised scope and relevant qualifications.",
  },
  {
    question: "How can we get started?",
    answer:
      "Contact our team with a brief description of your website, application or security concern. We can discuss the requirements and the appropriate engagement scope.",
  },
];
