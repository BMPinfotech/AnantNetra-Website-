import type { Metadata } from "next";

import {
  createBreadcrumbList,
  createOrganizationSchema,
  JsonLd,
} from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title:
    "Incident Response & Security Reporting | AnantNetra Technologies",
  description:
    "Report a cybersecurity incident, ransomware, data breach, phishing, or unauthorized access concern to AnantNetra Technologies for rapid incident response support.",
  path: "/incident-response",
  keywords: [
    "Incident Response",
    "Cybersecurity incident response India",
    "Cybersecurity incident reporting",
    "Report cyber attack India",
    "Ransomware response support",
    "Data breach response",
    "Security assistance",
    "AnantNetra Technologies",
  ],
});

const siteBase = site.url.replace(/\/+$/, "");
const irUrl = `${siteBase}/incident-response`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    createOrganizationSchema(),
    {
      "@type": "WebPage",
      "@id": `${irUrl}#webpage`,
      url: irUrl,
      name: "Incident Response | AnantNetra Technologies",
      description:
        "Report a security concern to AnantNetra Technologies for timely cybersecurity incident assistance.",
      isPartOf: { "@id": `${siteBase}/#website` },
    },
    createBreadcrumbList([
      { name: "Home", url: `${siteBase}/` },
      { name: "Incident Response", url: irUrl },
    ]),
  ],
};

export default function IncidentResponseLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <JsonLd data={structuredData} />
      {children}
    </>
  );
}
