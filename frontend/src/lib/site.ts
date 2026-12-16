export const site = {
  name: "AnantNetra Technologies Private Limited",
  shortName: "AnantNetra",
  legalName: "AnantNetra Technologies Private Limited",
  cin: "U62099RJ2026PTC112881",
  positioning: "AI, Cybersecurity & Product Engineering",
  tagline: "Beyond Technology. Towards Tomorrow.",
  description:
    "Beyond Technology. Towards Tomorrow.",
  email: "contact@anantnetra.com",
  phone: "+91 87695 12003",
  phoneHref: "tel:+918769512003",
  whatsappHref: "https://wa.me/918769512003",
  location: "Jaipur, Rajasthan, India",
  copyright:
    "© 2026 ANANTNETRA TECHNOLOGIES PVT LTD. All rights reserved.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://anantnetra.com",
  social: {
    instagram: "https://www.instagram.com/anantnetra.tech/",
    linkedin: "https://www.linkedin.com/company/anantnetra-technologies/",
    facebook: "https://www.facebook.com/anantnetratechnologies/",
    x: "https://x.com/anantnetra_tech",
    threads: "https://www.threads.com/@anantnetra.tech?hl=en",
    youtube: "https://www.youtube.com/@anantnetra-technologies",
    quora: "https://www.quora.com/profile/Anantnetra-Technologies-Private-Limited",
    medium: "https://medium.com/@anantnetra",
    reddit: "https://www.reddit.com/user/Anantnetra_tech/",
  },
} as const;

export const mainNavigation = [
  {
    label: "Products",
    items: [
      {
        label: "QUANTIQEN",
        href: "/quantiqen",
        description: "Security Decision Infrastructure platform.",
        status: "Available" as const,
      },
      {
        label: "NetraSecure AI",
        href: "/netrasecure-ai",
        description: "AI-powered cybersecurity assistant.",
        status: "Coming Soon" as const,
      },
    ],
  },
  {
    label: "Services",
    items: [
      {
        label: "Cybersecurity",
        href: "/services/cyber-security",
        description: "Assessments, audits and practical security advisory.",
      },
      {
        label: "Technology Consulting",
        href: "/services/it-consulting",
        description: "Strategy, engineering and cloud architecture.",
      },
      {
        label: "Business Consultancy",
        href: "/services/business-consulting",
        description: "Strategy, market research and growth planning.",
      },
      {
        label: "Incident Response",
        href: "/incident-response",
        description: "Report a security concern to our team.",
      },
    ],
  },
  {
    label: "Company",
    items: [
      {
        label: "About Us",
        href: "/about-us",
        description: "Who we are and what we are building.",
      },
      {
        label: "Events",
        href: "/events",
        description: "Upcoming activities and company updates.",
      },
      {
        label: "Contact Us",
        href: "/contact",
        description: "Talk to the AnantNetra team.",
      },
    ],
  },
] as const;
