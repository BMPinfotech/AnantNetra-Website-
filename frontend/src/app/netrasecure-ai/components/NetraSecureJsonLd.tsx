import {
  createBreadcrumbList,
  createOrganizationSchema,
  JsonLd,
} from "@/components/seo/JsonLd";
import { site } from "@/lib/site";
import { netraSecureFaqs, netraSecureSeo } from "../netrasecure.data";

export function NetraSecureJsonLd() {
  const siteBase = site.url.replace(/\/+$/, "");
  const fullPageUrl = `${siteBase}${netraSecureSeo.path}`;
  const orgId = `${siteBase}/#organization`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createOrganizationSchema(),
      {
        "@type": "WebPage",
        "@id": `${fullPageUrl}#webpage`,
        url: fullPageUrl,
        name: netraSecureSeo.title,
        description: netraSecureSeo.description,
        isPartOf: { "@id": `${siteBase}/#website` },
        about: { "@id": `${fullPageUrl}#software` },
        publisher: { "@id": orgId },
      },
      createBreadcrumbList([
        { name: "Home", url: `${siteBase}/` },
        { name: "NetraSecure AI", url: fullPageUrl },
      ]),
      {
        "@type": "SoftwareApplication",
        "@id": `${fullPageUrl}#software`,
        name: "NetraSecure AI",
        applicationCategory: "SecurityApplication",
        operatingSystem: "In Development (Availability To Be Announced)",
        softwareVersion: "In Development",
        description:
          "An upcoming AI-powered cybersecurity assistant being developed by AnantNetra Technologies to make everyday digital safety guidance, suspicious link awareness and cybersecurity learning more accessible. Not yet publicly available for download.",
        url: fullPageUrl,
        creator: { "@id": orgId },
        publisher: { "@id": orgId },
      },
      {
        "@type": "FAQPage",
        "@id": `${fullPageUrl}#faq`,
        mainEntity: netraSecureFaqs.map((faq) => ({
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
