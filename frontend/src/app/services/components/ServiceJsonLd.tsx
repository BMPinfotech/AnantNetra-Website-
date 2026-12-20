import {
  createOrganizationSchema,
  JsonLd,
} from "@/components/seo/JsonLd";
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
  const siteBase = site.url.replace(/\/+$/, "");
  const fullPageUrl = `${siteBase}${pageUrl}`;
  const orgId = `${siteBase}/#organization`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createOrganizationSchema(),
      {
        "@type": "WebPage",
        "@id": `${fullPageUrl}#webpage`,
        url: fullPageUrl,
        name: pageName,
        description: pageDescription,
        isPartOf: { "@id": `${siteBase}/#website` },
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
            item: `${siteBase}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteBase}/services`,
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

  return <JsonLd data={structuredData} />;
}
