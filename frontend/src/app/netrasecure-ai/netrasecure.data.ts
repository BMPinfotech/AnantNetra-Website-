export type ProblemCardItem = {
  number: string;
  title: string;
  description: string;
  signalLabel: string;
};

export type PlannedFeatureItem = {
  id: "assistant" | "url-checking" | "awareness";
  number: string;
  title: string;
  status: "Planned";
  description: string;
  conceptNote: string;
};

export type WorkflowStepItem = {
  step: string;
  title: string;
  description: string;
};

export type AudienceCardItem = {
  number: string;
  title: string;
  description: string;
};

export type WhyCardItem = {
  number: string;
  title: string;
  description: string;
};

export type ProductStatusRow = {
  label: string;
  value: string;
  highlight?: boolean;
};

export type NetraSecureFaqItem = {
  question: string;
  answer: string;
};

export const netraSecureSeo = {
  title:
    "NetraSecure AI | Upcoming AI-Powered Cybersecurity Assistant by AnantNetra",
  description:
    "Discover NetraSecure AI, an upcoming cybersecurity assistant from AnantNetra designed to make digital safety guidance, suspicious link awareness and cybersecurity learning more accessible.",
  path: "/netrasecure-ai",
  primaryKeyword: "AI Cybersecurity Assistant",
  keywords: [
    "NetraSecure AI",
    "AI Cybersecurity Assistant",
    "AI Cybersecurity Assistant India",
    "Cybersecurity App",
    "Suspicious URL Checker",
    "Phishing Link Checker",
    "Online Scam Awareness",
    "Scam Detection App India",
    "Cyber Safety App",
    "Cybersecurity Awareness",
    "Digital Safety Assistant",
    "AnantNetra Technologies",
  ],
} as const;

export const heroData = {
  statusLabel: "Coming Soon | In Development",
  companyTag: "By AnantNetra Technologies",
  headingLead: "Making Cybersecurity",
  headingAccent: "More Accessible.",
  supportingParagraph:
    "Not every suspicious link looks dangerous, and not everyone knows what to do when something feels wrong online. NetraSecure AI is being developed to make everyday cybersecurity guidance simpler, more accessible and easier to act on.",
  primaryCta: {
    label: "Explore Features",
    href: "#planned-features",
  },
  secondaryCta: {
    label: "Contact Us",
    href: "/contact",
  },
  facts: [
    { label: "Current Status", value: "In Development" },
    { label: "Availability", value: "To Be Announced" },
    { label: "Public Download", value: "Not Yet Available" },
  ],
} as const;

export const introData = {
  eyebrow: "Introduction",
  heading: "A Simpler Way to Understand Digital Safety.",
  paragraphs: [
    "Digital risks are part of everyday online activity. From suspicious links and misleading messages to online scams, knowing what to look for is not always easy.",
    "NetraSecure AI is an upcoming cybersecurity assistant from AnantNetra, designed to help people understand common digital risks, access practical cybersecurity guidance and build better online safety habits.",
    "Our goal is simple: make cybersecurity easier to understand and more accessible to everyday users.",
  ],
} as const;

export const problemData = {
  eyebrow: "The Problem We Want to Address",
  heading: "Cybersecurity Shouldn't Be Difficult to Understand.",
  cards: [
    {
      number: "01",
      title: "Suspicious Links",
      description:
        "A link may look legitimate even when it deserves closer inspection. People need accessible guidance to understand potential warning signs before interacting with unfamiliar links.",
      signalLabel: "Lookalike domains & hidden redirects",
    },
    {
      number: "02",
      title: "Everyday Online Scams",
      description:
        "Digital scams continue to create confusion for everyday internet users. Recognising suspicious activity and knowing what steps to take can make a difference.",
      signalLabel: "Urgent prompts & misleading messages",
    },
    {
      number: "03",
      title: "Lack of Cybersecurity Awareness",
      description:
        "Many people are unsure how to respond to common online security concerns. Clear and practical information can help them make more informed decisions.",
      signalLabel: "Practical clarity over jargon",
    },
  ] satisfies ProblemCardItem[],
} as const;

export const plannedFeaturesData = {
  eyebrow: "Planned Features",
  heading: "What We're Building.",
  description:
    "NetraSecure AI is being developed around three key areas of everyday cybersecurity assistance.",
  statusNote:
    "All capabilities below are planned and currently in development. They will be presented as operational only after full implementation and testing.",
  features: [
    {
      id: "assistant",
      number: "01",
      title: "AI Cybersecurity Assistant",
      status: "Planned",
      description:
        "An AI-assisted interface designed to help users understand cybersecurity questions, common digital risks and practical safety recommendations.",
      conceptNote: "Planned conversational guidance interface",
    },
    {
      id: "url-checking",
      number: "02",
      title: "Suspicious URL Checking",
      status: "Planned",
      description:
        "A planned URL assessment feature intended to help users examine suspicious or unfamiliar links and understand potential warning signs.",
      conceptNote: "Planned pre-click risk indicator view",
    },
    {
      id: "awareness",
      number: "03",
      title: "Cybersecurity Awareness",
      status: "Planned",
      description:
        "Accessible cybersecurity information designed to help users recognise common online threats and develop safer digital habits.",
      conceptNote: "Planned everyday digital safety learning",
    },
  ] satisfies PlannedFeatureItem[],
} as const;

export const workflowData = {
  eyebrow: "Intended User Experience",
  badge: "Intended Workflow · In Development",
  heading: "From Questions to Better-Informed Decisions.",
  note: "This four-step flow illustrates the intended user experience currently being built. Complete end-to-end workflow functionality is not yet publicly implemented.",
  steps: [
    {
      step: "Step 01",
      title: "Ask",
      description:
        "Describe a cybersecurity concern or ask a digital safety question.",
    },
    {
      step: "Step 02",
      title: "Understand",
      description:
        "Receive accessible information about the potential risk.",
    },
    {
      step: "Step 03",
      title: "Learn",
      description:
        "Explore relevant cybersecurity guidance and awareness resources.",
    },
    {
      step: "Step 04",
      title: "Act",
      description:
        "Use the information to make a more informed decision.",
    },
  ] satisfies WorkflowStepItem[],
} as const;

export const audienceData = {
  eyebrow: "Who We're Building It For",
  heading: "Designed Around Everyday Digital Users.",
  cards: [
    {
      number: "01",
      title: "Students",
      description:
        "Build awareness of online risks and safer internet habits.",
    },
    {
      number: "02",
      title: "Everyday Internet Users",
      description:
        "Better understand suspicious links and common online threats.",
    },
    {
      number: "03",
      title: "Freelancers & Professionals",
      description:
        "Access practical cybersecurity guidance for everyday digital activity.",
    },
    {
      number: "04",
      title: "Small Businesses",
      description:
        "Improve basic cybersecurity awareness among teams and employees.",
    },
  ] satisfies AudienceCardItem[],
} as const;

export const whyData = {
  eyebrow: "Why NetraSecure AI?",
  heading: "Cybersecurity Guidance Should Be Accessible to Everyone.",
  cards: [
    {
      number: "01",
      title: "Simple to Understand",
      description:
        "Present cybersecurity information in clear language without unnecessary technical complexity.",
    },
    {
      number: "02",
      title: "AI-Assisted Guidance",
      description:
        "Use AI to make cybersecurity information and explanations easier to access.",
    },
    {
      number: "03",
      title: "Awareness First",
      description:
        "Encourage better digital safety habits through practical cybersecurity education.",
    },
  ] satisfies WhyCardItem[],
  disclaimerTitle: "Informational Guidance, Not a Guarantee",
  disclaimerBody:
    "NetraSecure AI is designed to support awareness and informed decisions. It does not guarantee protection, block every threat, or replace professional cybersecurity assessments or incident response services.",
} as const;

export const developmentStatusData = {
  eyebrow: "Product Development Status",
  heading: "We're Building It With Purpose.",
  paragraphs: [
    "NetraSecure AI is currently in development. We are working towards making everyday cybersecurity guidance more accessible through an AI-assisted experience.",
    "The product is not yet publicly available for download. Features and availability may change as development progresses.",
  ],
  details: [
    { label: "Product", value: "NetraSecure AI" },
    { label: "Developer", value: "AnantNetra Technologies Private Limited" },
    { label: "Current Status", value: "In Development", highlight: true },
    { label: "Availability", value: "To Be Announced" },
    { label: "Public Download", value: "Not Yet Available" },
  ] satisfies ProductStatusRow[],
} as const;

export const netraSecureFaqs: NetraSecureFaqItem[] = [
  {
    question: "What is NetraSecure AI?",
    answer:
      "NetraSecure AI is an upcoming AI-powered cybersecurity assistant being developed by AnantNetra to make digital safety guidance and cybersecurity awareness more accessible.",
  },
  {
    question: "Is NetraSecure AI available for download?",
    answer:
      "Not yet. The product is currently in development. Public availability will be announced when it is ready.",
  },
  {
    question: "Will NetraSecure AI check suspicious URLs?",
    answer:
      "Suspicious URL checking is one of the planned features. The functionality and its capabilities will be communicated when implemented and tested.",
  },
  {
    question: "Can NetraSecure AI guarantee that a website or link is safe?",
    answer:
      "No. Cybersecurity assessments and AI-generated guidance cannot guarantee that a website, link or online activity is completely safe. Users should exercise caution and verify important information independently.",
  },
  {
    question: "Who is NetraSecure AI being developed for?",
    answer:
      "It is being developed primarily with everyday internet users, students, professionals and small businesses in mind.",
  },
  {
    question: "Is NetraSecure AI a replacement for professional cybersecurity services?",
    answer:
      "No. It is intended to provide accessible cybersecurity guidance and awareness, not replace professional security assessments or incident response services.",
  },
];

export const finalCtaData = {
  heading: "A Safer Digital Experience Starts With Awareness.",
  description:
    "We're working towards making cybersecurity guidance easier to understand and access. Follow AnantNetra as we continue developing NetraSecure AI.",
  primaryCta: {
    label: "Contact AnantNetra",
    href: "/contact",
  },
  secondaryCta: {
    label: "Explore AnantNetra",
    href: "/",
  },
} as const;
