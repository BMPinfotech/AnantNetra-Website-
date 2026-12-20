import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Cpu, ShieldCheck } from "lucide-react";

import { Section } from "@/components/brand/Section";
import {
  createBreadcrumbList,
  createOrganizationSchema,
  JsonLd,
} from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title:
    "Services | Cybersecurity, Technology & Business Consulting | AnantNetra",
  description:
    "Explore AnantNetra Technologies services across Cybersecurity Assessments & VAPT, AI & Technology Consulting, Cloud Architecture, and Business Consultancy in India.",
  path: "/services",
  keywords: [
    "AnantNetra Technologies services",
    "Cybersecurity Services in India",
    "VAPT Services India",
    "Technology Consulting Services in India",
    "AI Consulting India",
    "Cloud and DevOps Consulting",
    "Business Consulting Services in India",
    "IT Consulting Jaipur",
    "Startup Advisory India",
  ],
});

const siteBase = site.url.replace(/\/+$/, "");
const servicesUrl = `${siteBase}/services`;

const servicesStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    createOrganizationSchema(),
    {
      "@type": "CollectionPage",
      "@id": `${servicesUrl}#webpage`,
      url: servicesUrl,
      name: "Services | AnantNetra Technologies",
      description:
        "Cybersecurity Services, Technology Consulting, and Business Consultancy from AnantNetra Technologies.",
      isPartOf: { "@id": `${siteBase}/#website` },
      about: { "@id": `${siteBase}/#organization` },
    },
    createBreadcrumbList([
      { name: "Home", url: `${siteBase}/` },
      { name: "Services", url: servicesUrl },
    ]),
    {
      "@type": "ItemList",
      name: "AnantNetra Services",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Service",
            name: "Cybersecurity Services",
            url: `${siteBase}/services/cyber-security`,
            provider: { "@id": `${siteBase}/#organization` },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Service",
            name: "Technology Consulting",
            url: `${siteBase}/services/it-consulting`,
            provider: { "@id": `${siteBase}/#organization` },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Service",
            name: "Business Consultancy",
            url: `${siteBase}/services/business-consulting`,
            provider: { "@id": `${siteBase}/#organization` },
          },
        },
      ],
    },
  ],
};

const servicePillars = [
  {
    title: "Cybersecurity Services",
    positioning: "Identify weaknesses. Understand risk. Strengthen security.",
    description:
      "Website security assessments, vulnerability assessments, scoped penetration testing, security reviews, cloud infrastructure security reviews and cybersecurity advisory.",
    href: "/services/cyber-security",
    cta: "Explore Cybersecurity Services",
    icon: ShieldCheck,
    accent: "orange" as const,
  },
  {
    title: "Technology Consulting",
    positioning:
      "Make better technology decisions. Plan smarter systems. Build practical solutions.",
    description:
      "Technology strategy and planning, practical AI & ML solutions, custom software engineering, software architecture & APIs, cloud & DevOps, and data intelligence.",
    href: "/services/it-consulting",
    cta: "Explore Technology Consulting",
    icon: Cpu,
    accent: "lavender" as const,
  },
  {
    title: "Business Consultancy",
    positioning:
      "Understand your market. Organise your strategy. Move forward with clarity.",
    description:
      "Business strategy and planning, market research and competitor analysis, startup & business model advisory, go-to-market planning and process improvement.",
    href: "/services/business-consulting",
    cta: "Explore Business Consultancy",
    icon: Briefcase,
    accent: "orange" as const,
  },
] as const;

export default function ServicesOverviewPage() {
  return (
    <div className="min-h-screen bg-brand-ink text-brand-text">
      <JsonLd data={servicesStructuredData} />
      <Section tone="dark" className="pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="max-w-3xl">
          <span className="brand-eyebrow text-brand-accent">SERVICES</span>
          <h1 className="mt-3 font-heading text-3xl font-bold leading-[1.12] tracking-tight text-brand-text sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem]">
            AI, Cybersecurity and Technology Solutions{" "}
            <span className="brand-text-gradient">
              Built Around Real Business Needs.
            </span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
            AnantNetra understands technology, understands business challenges
            and focuses on solutions that have a practical purpose.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {servicePillars.map((pillar) => {
            const Icon = pillar.icon;
            const isLavender = pillar.accent === "lavender";

            return (
              <div
                key={pillar.href}
                className="flex flex-col justify-between rounded-2xl border border-line-dark bg-brand-surface/65 p-6 transition-colors hover:border-brand-accent/45 sm:p-7"
              >
                <div>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                      isLavender
                        ? "border-brand-lavender/40 bg-brand-lavender/15 text-brand-lavender"
                        : "border-brand-accent/40 bg-brand-accent/15 text-brand-accent"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <h2 className="mt-4 font-heading text-xl font-bold text-brand-text">
                    {pillar.title}
                  </h2>
                  <p
                    className={`mt-1.5 text-xs font-medium ${
                      isLavender ? "text-brand-lavender" : "text-brand-accent"
                    }`}
                  >
                    {pillar.positioning}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    href={pillar.href}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-text transition-colors hover:text-brand-accent"
                  >
                    <span>{pillar.cta}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
