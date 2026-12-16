import type { FaqItem } from "../components/ServiceJsonLd";

export const businessServiceOptions = [
  "Business Strategy & Planning",
  "Market Research & Competitor Analysis",
  "Startup & Business Model Advisory",
  "Go-to-Market & Growth Planning",
  "Business Process & Operations Improvement",
  "Business Research & Opportunity Assessment",
  "General Business Consultancy",
];

export const businessProblems = [
  {
    title: "Unclear Business Direction",
    description:
      "When goals, priorities and plans are not clearly connected, it becomes harder to decide where time and resources should go.",
  },
  {
    title: "Limited Market Understanding",
    description:
      "Business decisions are stronger when they are informed by customer needs, competitor activity and market conditions.",
  },
  {
    title: "Processes That Hold Back Progress",
    description:
      "Inefficient workflows and unclear responsibilities can slow down teams and make everyday work more difficult.",
  },
] as const;

export type BusinessServiceCardItem = {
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

export const businessServices: BusinessServiceCardItem[] = [
  {
    code: "SERVICE 01",
    title: "Business Strategy & Planning",
    intro:
      "A business needs more than a long-term ambition. It needs a practical direction that connects goals with the work required to achieve them.",
    approach:
      "We help businesses review their current position and organise their priorities into a structured plan.",
    listTitle: "Potential areas:",
    items: [
      "Business goal clarification.",
      "Business model review.",
      "Strategic planning.",
      "Competitive positioning.",
      "Growth opportunity assessment.",
      "Business roadmap development.",
    ],
    deliverable:
      "A structured business strategy or planning document based on the agreed scope.",
    buttonLabel: "Discuss Business Strategy",
    serviceOption: "Business Strategy & Planning",
  },
  {
    code: "SERVICE 02",
    title: "Market Research & Competitor Analysis",
    intro:
      "Understanding your market can help you make better decisions about products, customers and positioning.",
    approach:
      "We help organise market research to explore customer needs, competitor approaches and relevant market opportunities.",
    listTitle: "Potential areas:",
    items: [
      "Market landscape research.",
      "Competitor analysis.",
      "Customer segment research.",
      "Industry trend review.",
      "Opportunity identification.",
      "Positioning research.",
    ],
    deliverable:
      "A market research or competitor analysis report with key observations and practical recommendations.",
    buttonLabel: "Request Market Research",
    serviceOption: "Market Research & Competitor Analysis",
  },
  {
    code: "SERVICE 03",
    title: "Startup & Business Model Advisory",
    intro:
      "Starting or growing a business often involves testing assumptions and making decisions with limited information.",
    approach:
      "We help founders and business teams examine their business model, understand their priorities and plan the next stage of development.",
    listTitle: "Potential areas:",
    items: [
      "Business model review.",
      "Value proposition development.",
      "Customer segment identification.",
      "Product and service positioning.",
      "Early-stage business planning.",
      "Go-to-market planning.",
    ],
    deliverable:
      "A structured business model review or startup planning document.",
    buttonLabel: "Discuss Your Business Idea",
    serviceOption: "Startup & Business Model Advisory",
  },
  {
    code: "SERVICE 04",
    title: "Go-to-Market & Growth Planning",
    intro:
      "Having a product or service is only part of the journey. Businesses also need to understand who they want to reach and how they plan to reach them.",
    approach:
      "We help organise market-entry and growth strategies around the target audience, value proposition and available resources.",
    listTitle: "Potential areas:",
    items: [
      "Target customer identification.",
      "Market positioning.",
      "Go-to-market planning.",
      "Channel strategy.",
      "Sales process review.",
      "Growth opportunity assessment.",
    ],
    deliverable:
      "A go-to-market or growth planning document with suggested priorities and next steps.",
    buttonLabel: "Plan Your Market Entry",
    serviceOption: "Go-to-Market & Growth Planning",
  },
  {
    code: "SERVICE 05",
    title: "Business Process & Operations Improvement",
    intro:
      "As a business grows, the way work gets done becomes increasingly important.",
    approach:
      "We help review selected business processes, identify inefficiencies and recommend practical improvements.",
    listTitle: "Potential areas:",
    items: [
      "Workflow assessment.",
      "Process documentation.",
      "Operational bottleneck identification.",
      "Role and responsibility review.",
      "Process improvement recommendations.",
      "Workflow standardisation.",
    ],
    deliverable:
      "A process review and improvement roadmap for the agreed business area.",
    buttonLabel: "Improve Your Operations",
    serviceOption: "Business Process & Operations Improvement",
  },
  {
    code: "SERVICE 06",
    title: "Business Research & Opportunity Assessment",
    intro:
      "Before investing time in a new idea, market or business direction, it is useful to examine the opportunity carefully.",
    approach:
      "We help businesses organise research and evaluate available information to support more informed decisions.",
    listTitle: "Potential areas:",
    items: [
      "Business opportunity research.",
      "Industry and sector analysis.",
      "Partnership opportunity research.",
      "Product and service research.",
      "Business feasibility considerations.",
      "Competitive landscape review.",
    ],
    deliverable:
      "A research summary or opportunity assessment based on the agreed objectives and available information.",
    buttonLabel: "Discuss a Research Project",
    serviceOption: "Business Research & Opportunity Assessment",
  },
];

export const businessApproachSteps = [
  {
    step: "Step 01",
    title: "Listen",
    description:
      "We understand your business, current challenges and objectives.",
  },
  {
    step: "Step 02",
    title: "Research",
    description:
      "We review the relevant market, processes, information and business context.",
  },
  {
    step: "Step 03",
    title: "Analyse",
    description:
      "We organise the findings and identify important observations and opportunities.",
  },
  {
    step: "Step 04",
    title: "Recommend",
    description:
      "We present practical recommendations and possible ways forward.",
  },
  {
    step: "Step 05",
    title: "Plan",
    description:
      "We help structure the priorities and next steps within the agreed engagement.",
  },
] as const;

export const businessAudiences = [
  {
    title: "Startups & Founders",
    description:
      "Bring more structure to your business model, market research and early growth planning.",
  },
  {
    title: "Small & Medium Businesses",
    description:
      "Review business processes, explore opportunities and make clearer strategic decisions.",
  },
  {
    title: "Growing Companies",
    description:
      "Evaluate new markets, improve operations and organise the next stage of business development.",
  },
  {
    title: "Entrepreneurs & New Ventures",
    description:
      "Examine business ideas, understand the market and develop a more structured starting plan.",
  },
] as const;

export const businessWhyPoints = [
  {
    title: "Clear Thinking",
    description: "We help bring structure to complex business questions.",
  },
  {
    title: "Research-Led Approach",
    description:
      "We use relevant information and research to support recommendations.",
  },
  {
    title: "Practical Planning",
    description:
      "We focus on actions that can be evaluated and prioritised.",
  },
  {
    title: "Technology-Aware Perspective",
    description:
      "We understand how technology, products and digital operations can influence business decisions.",
  },
] as const;

export const businessFaqs: FaqItem[] = [
  {
    question: "What does a business consultant help with?",
    answer:
      "A business consultant helps organisations evaluate challenges, understand opportunities and develop plans for areas such as strategy, market research, business models and operations.",
  },
  {
    question: "Do you work with startups?",
    answer:
      "Yes. Startups can approach us for business model reviews, market research, positioning and early-stage planning.",
  },
  {
    question: "Can you help with a business plan?",
    answer:
      "We can help organise business objectives, market information, business model considerations and strategic priorities into a structured planning document.",
  },
  {
    question: "Do you provide market research?",
    answer:
      "We can undertake agreed research projects covering relevant market conditions, competitors, customer segments and business opportunities.",
  },
  {
    question: "Can you help us enter a new market?",
    answer:
      "We can discuss market research, positioning, target customers and go-to-market planning based on the business and the market being considered.",
  },
  {
    question: "Do you provide financial or investment advice?",
    answer:
      "Our business consultancy focuses on strategy, research, planning and operational improvement. It should not be presented as regulated investment, legal, tax or professional financial advice.",
  },
  {
    question: "Can you review our current business processes?",
    answer:
      "Yes. We can discuss a review of selected workflows and processes to identify areas where improvements may be useful.",
  },
  {
    question: "How do we start?",
    answer:
      "Share a brief overview of your business and the challenge you want to address. Our team can discuss the scope and a suitable way forward.",
  },
];
