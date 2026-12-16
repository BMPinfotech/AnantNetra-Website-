import { site } from "@/lib/site";
import { netraSecureFaqs, netraSecureSeo } from "../netrasecure.data";

export function NetraSecureJsonLd() {
  const fullPageUrl = `${site.url}${netraSecureSeo.path}`;
  const orgId = `${site.url}/#organization`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.legalName,
        legalName: site.legalName,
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
        name: netraSecureSeo.title,
        description: netraSecureSeo.description,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${fullPageUrl}#software` },
        publisher: { "@id": orgId },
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
            name: "NetraSecure AI",
            item: fullPageUrl,
          },
        ],
      },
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

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
