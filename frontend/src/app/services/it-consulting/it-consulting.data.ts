import type { FaqItem } from "../components/ServiceJsonLd";

export const techServiceOptions = [
  "Technology Strategy & Planning",
  "AI & Machine Learning Solutions",
  "Custom Software & Product Engineering",
  "Software Architecture & API Consulting",
  "Cloud & DevOps Consulting",
  "Data & Business Intelligence Solutions",
  "General Technology Consulting",
];

export const techProblems = [
  {
    title: "Unclear Technology Direction",
    description:
      "Without a clear plan, teams can spend time evaluating tools and technologies without knowing which approach fits the business.",
  },
  {
    title: "Systems That Do Not Work Together",
    description:
      "Disconnected applications, outdated processes and poorly planned architecture can make everyday operations harder.",
  },
  {
    title: "Ideas That Never Reach Implementation",
    description:
      "A promising idea needs more than a technology stack. It needs a clear scope, practical architecture and an achievable development plan.",
  },
] as const;

export type TechServiceCardItem = {
  code: string;
  title: string;
  intro: string;
  approach: string;
  listTitle: string;
  items: string[];
  deliverable: string;
  buttonLabel: string;
  serviceOption: string;
};

export const techServices: TechServiceCardItem[] = [
  {
    code: "SERVICE 01",
    title: "Technology Strategy & Planning",
    intro:
      "Before investing in new technology, it helps to understand what your business actually needs.",
    approach:
      "We help evaluate your current technology environment, identify improvement opportunities and develop a practical direction for future work.",
    listTitle: "What we can help with:",
    items: [
      "Technology requirement assessment.",
      "Existing system review.",
      "Technology selection.",
      "Technical roadmap planning.",
      "Project scope definition.",
      "Technology investment priorities.",
    ],
    deliverable:
      "A technology roadmap or recommendation document based on the agreed requirements.",
    buttonLabel: "Discuss Technology Planning",
    serviceOption: "Technology Strategy & Planning",
  },
  {
    code: "SERVICE 02",
    title: "AI & Machine Learning Solutions",
    intro:
      "AI can create real value when it addresses a specific business problem. The important part is choosing the right use case and building a solution that fits the available data and workflow.",
    approach:
      "We help organisations explore, plan and develop practical AI-powered applications.",
    listTitle: "Potential areas:",
    items: [
      "AI-powered application development.",
      "Machine learning use-case planning.",
      "Intelligent workflow automation.",
      "Retrieval-augmented generation (RAG) solutions.",
      "Data-driven application features.",
      "AI product prototyping.",
    ],
    deliverable:
      "An agreed AI solution plan, prototype or implementation, depending on the project scope.",
    buttonLabel: "Explore AI Solutions",
    serviceOption: "AI & Machine Learning Solutions",
  },
  {
    code: "SERVICE 03",
    title: "Custom Software & Product Engineering",
    intro:
      "Sometimes existing software cannot support the way a business operates. A custom application or product may be the better approach.",
    approach:
      "We help turn requirements into software solutions with a clear focus on usability, maintainability and practical functionality.",
    listTitle: "Potential areas:",
    items: [
      "Web application development.",
      "Backend and API development.",
      "Custom business software.",
      "Product prototyping.",
      "Application architecture.",
      "Feature development and improvement.",
    ],
    deliverable:
      "A scoped software solution, technical prototype or development engagement.",
    buttonLabel: "Discuss Your Software Project",
    serviceOption: "Custom Software & Product Engineering",
  },
  {
    code: "SERVICE 04",
    title: "Software Architecture & API Consulting",
    intro: "A good application needs a strong technical foundation.",
    approach:
      "We help review or plan software architecture, API structures and system components so that development decisions support the project's actual requirements.",
    listTitle: "Potential areas:",
    items: [
      "Application architecture planning.",
      "Backend architecture.",
      "REST API design.",
      "System integration planning.",
      "Database design guidance.",
      "Scalability and maintainability review.",
    ],
    deliverable:
      "Architecture recommendations, technical documentation or an agreed implementation plan.",
    buttonLabel: "Discuss Your Architecture",
    serviceOption: "Software Architecture & API Consulting",
  },
  {
    code: "SERVICE 05",
    title: "Cloud & DevOps Consulting",
    intro:
      "Cloud infrastructure and deployment processes should support the product rather than create unnecessary complexity.",
    approach:
      "We help evaluate suitable cloud approaches and plan infrastructure and development workflows based on the project's needs.",
    listTitle: "Potential areas:",
    items: [
      "Cloud architecture planning.",
      "Infrastructure assessment.",
      "Deployment workflow planning.",
      "CI/CD strategy.",
      "Infrastructure automation planning.",
      "Cloud cost review.",
    ],
    deliverable:
      "A cloud or DevOps improvement plan, configuration review or scoped implementation.",
    buttonLabel: "Discuss Cloud & DevOps",
    serviceOption: "Cloud & DevOps Consulting",
  },
  {
    code: "SERVICE 06",
    title: "Data & Business Intelligence Solutions",
    intro:
      "Businesses generate information every day. The challenge is turning that information into something useful.",
    approach:
      "We help plan and develop data-driven solutions that make relevant information easier to understand and use.",
    listTitle: "Potential areas:",
    items: [
      "Data strategy.",
      "Data processing workflows.",
      "Business dashboards.",
      "Reporting automation.",
      "Data visualisation.",
      "Predictive analytics planning.",
    ],
    deliverable:
      "A data solution plan, reporting dashboard or agreed implementation.",
    buttonLabel: "Discuss Data Solutions",
    serviceOption: "Data & Business Intelligence Solutions",
  },
];

export const techApproachSteps = [
  {
    step: "Step 01",
    title: "Understand the Requirement",
    description:
      "We discuss your business goals, existing systems and technical challenges.",
  },
  {
    step: "Step 02",
    title: "Evaluate the Options",
    description:
      "We review possible approaches, technologies and implementation requirements.",
  },
  {
    step: "Step 03",
    title: "Define the Roadmap",
    description:
      "We establish the scope, priorities, technical direction and expected deliverables.",
  },
  {
    step: "Step 04",
    title: "Build or Guide",
    description:
      "Depending on the engagement, we provide technical guidance, develop a prototype or work on the agreed solution.",
  },
  {
    step: "Step 05",
    title: "Review and Improve",
    description:
      "We review the outcome against the agreed requirements and identify sensible next steps.",
  },
] as const;

export const techAudiences = [
  {
    title: "Startups & Founders",
    description:
      "Get clarity on your product architecture, technology choices and development priorities.",
  },
  {
    title: "Small & Medium Businesses",
    description:
      "Identify opportunities to improve business processes through suitable software and technology.",
  },
  {
    title: "Growing Technology Teams",
    description:
      "Get additional technical guidance on architecture, APIs, AI and development planning.",
  },
  {
    title: "Businesses Exploring AI",
    description:
      "Identify practical AI use cases rather than adopting technology simply because it is trending.",
  },
] as const;

export const techWhyPoints = [
  {
    title: "Engineering Perspective",
    description:
      "Recommendations consider how technology is actually designed and built.",
  },
  {
    title: "Practical AI Thinking",
    description:
      "We focus on useful AI applications and realistic implementation requirements.",
  },
  {
    title: "Security-Aware Approach",
    description:
      "Security considerations should be part of technology decisions from the beginning.",
  },
  {
    title: "Business Alignment",
    description:
      "Technical choices should support the organisation's actual goals.",
  },
] as const;

export const techFaqs: FaqItem[] = [
  {
    question: "What does a technology consultant do?",
    answer:
      "A technology consultant helps businesses understand their technical requirements, evaluate possible solutions and plan or improve their technology systems.",
  },
  {
    question: "Do you provide AI consulting?",
    answer:
      "We help organisations explore practical AI use cases and discuss the architecture, development requirements and implementation approach for suitable solutions.",
  },
  {
    question: "Can you help us build a custom application?",
    answer:
      "Yes. We can discuss the requirements, technical scope and development approach for a custom software project.",
  },
  {
    question: "Do you work with startups?",
    answer:
      "Yes. Startups can approach us for product planning, architecture guidance, AI solutions and software development discussions.",
  },
  {
    question: "Can you review our existing application?",
    answer:
      "We can discuss an assessment of the application's architecture, APIs, technology choices and agreed technical concerns.",
  },
  {
    question: "Do you provide cloud consulting?",
    answer:
      "We can discuss cloud architecture, deployment planning, infrastructure reviews and relevant improvement opportunities based on the project requirements.",
  },
  {
    question: "Can you help us decide whether to build or buy software?",
    answer:
      "Yes. We can help evaluate requirements, available options, implementation considerations and the suitability of different approaches.",
  },
  {
    question: "How do we get started?",
    answer:
      "Share a brief description of your project or technology challenge. Our team can discuss the requirements and suggest a suitable next step.",
  },
];
