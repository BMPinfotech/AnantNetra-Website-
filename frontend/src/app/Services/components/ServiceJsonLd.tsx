import { site } from "@/lib/site";

export type FaqItem = {
  question: string;
  answer: string;
};

type ServiceJsonLdProps = {
  pageUrl: string;
  pageName: string;
  pageDescription: string;
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
  breadcrumbName: string;
  faqs: FaqItem[];
};

export function ServiceJsonLd({
  pageUrl,
  pageName,
  pageDescription,
  serviceName,
  serviceType,
  serviceDescription,
  breadcrumbName,
  faqs,
}: ServiceJsonLdProps) {
  const fullPageUrl = `${site.url}${pageUrl}`;
  const orgId = `${site.url}/#organization`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.legalName,
        url: `${site.url}/`,
        logo: `${site.url}/images/brand/logo.webp`,
        description:
          "AnantNetra Technologies Private Limited is an AI and cybersecurity-focused technology company building intelligent products, cybersecurity solutions, and consulting services.",
        email: site.email,
        telephone: site.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jaipur",
          addressRegion: "Rajasthan",
          addressCountry: "IN",
        },
        sameAs: [
          site.social.linkedin,
          site.social.instagram,
          site.social.x,
          site.social.youtube,
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${fullPageUrl}#webpage`,
        url: fullPageUrl,
        name: pageName,
        description: pageDescription,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${fullPageUrl}#service` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${fullPageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${site.url}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${site.url}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: breadcrumbName,
            item: fullPageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${fullPageUrl}#service`,
        name: serviceName,
        serviceType,
        description: serviceDescription,
        provider: { "@id": orgId },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        url: fullPageUrl,
      },
      {
        "@type": "FAQPage",
        "@id": `${fullPageUrl}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
