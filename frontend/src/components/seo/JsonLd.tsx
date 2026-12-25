import { site } from "@/lib/site";

type BreadcrumbItem = {
  name: string;
  url: string;
};

const siteBase = site.url.replace(/\/+$/, "");

export const allSocialProfiles = [
  site.social.linkedin,
  site.social.instagram,
  site.social.facebook,
  site.social.x,
  site.social.threads,
  site.social.youtube,
  site.social.quora,
  site.social.medium,
  site.social.reddit,
];

export function createOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${siteBase}/#organization`,
    name: site.legalName,
    alternateName: [site.shortName, "AnantNetra Technologies"],
    legalName: site.legalName,
    url: `${siteBase}/`,
    logo: {
      "@type": "ImageObject",
      url: `${siteBase}/favicon.png`,
      width: 625,
      height: 625,
    },
    image: `${siteBase}/favicon.png`,
    description:
      "AnantNetra Technologies Private Limited is an India-based technology company building AI-powered products, cybersecurity solutions, Security Decision Infrastructure (QUANTIQEN), NetraSecure AI, and technology & business consulting services.",
    foundingDate: "2026-03",
    email: site.email,
    telephone: site.phone,
    identifier: {
      "@type": "PropertyValue",
      name: "Corporate Identification Number (CIN)",
      value: site.cin,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.phone,
        email: site.email,
        contactType: "customer service",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        telephone: site.phone,
        email: site.email,
        contactType: "technical support",
        url: `${siteBase}/incident-response`,
        availableLanguage: ["English", "Hindi"],
      },
    ],
    knowsAbout: [
      "Artificial Intelligence",
      "Cybersecurity",
      "Security Decision Infrastructure",
      "Vulnerability Assessment and Penetration Testing (VAPT)",
      "Software Engineering",
      "Cloud Architecture & DevOps",
      "Technology Consulting",
      "Business Consultancy",
    ],
    sameAs: allSocialProfiles,
  };
}

export function createWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${siteBase}/#website`,
    url: `${siteBase}/`,
    name: site.name,
    alternateName: site.shortName,
    description:
      "AnantNetra Technologies builds AI-powered products, cybersecurity solutions and scalable digital systems.",
    publisher: {
      "@id": `${siteBase}/#organization`,
    },
    inLanguage: "en-IN",
  };
}

export function createBreadcrumbList(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
