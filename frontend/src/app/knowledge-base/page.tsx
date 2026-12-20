
import type { Metadata } from "next";
import Link from "next/link";

import { createBreadcrumbList, JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { getKnowledgeBaseData } from "./kb";
import { site } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: "Knowledge Base | AI, Security & Data Protection Guides | AnantNetra",
  description:
    "Practical guides and documentation on cybersecurity, artificial intelligence, Security Decision Infrastructure, DPDP Act data protection, and digital safety from AnantNetra Technologies.",
  path: "/knowledge-base",
  keywords: [
    "AnantNetra knowledge base",
    "Cybersecurity guides India",
    "AI engineering resources",
    "Security Decision Infrastructure documentation",
    "DPDP Act data protection guides",
    "Digital safety tutorials",
    "AnantNetra Technologies",
  ],
});

export default async function KnowledgeBasePage() {
  const { eyebrow, title, description, articles } = await getKnowledgeBaseData();
  const siteBase = site.url.replace(/\/+$/, "");
  const kbUrl = `${siteBase}/knowledge-base`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${kbUrl}#webpage`,
        url: kbUrl,
        name: "AnantNetra Knowledge Base",
        description,
        isPartOf: { "@id": `${siteBase}/#website` },
      },
      createBreadcrumbList([
        { name: "Home", url: `${siteBase}/` },
        {
          name: "Knowledge Base",
          url: kbUrl,
        },
      ]),
    ],
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-brand-ink pt-20 text-brand-text">
      <JsonLd data={structuredData} />
      <div className="brand-glow pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 blur-3xl" />

      {/* Full-width Hero */}
      <section className="relative w-full border-b border-line-dark py-16 sm:py-24">
        <div className="brand-container text-center">
          <p className="brand-eyebrow mx-auto text-brand-accent">
            {eyebrow}
          </p>

          <h1 className="brand-display brand-text-gradient mx-auto mt-4 max-w-4xl">
            {title}
          </h1>

          <p className="brand-prose mx-auto mt-5 max-w-3xl text-base sm:text-lg">
            {description}
          </p>
        </div>
      </section>

      {/* Full-width Row-wise Articles List */}
      <section className="relative w-full py-12 sm:py-16">
        <div className="brand-container">
          <div className="flex w-full flex-col gap-4">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/knowledge-base/${article.slug}`}
                className="brand-surface brand-focus group flex w-full flex-col justify-between gap-6 rounded-xl p-6 transition-all duration-200 hover:border-brand-accent/50 hover:bg-brand-surface sm:p-8 lg:flex-row lg:items-center lg:gap-10"
              >
                <div className="min-w-0 flex-1">
                  <span className="brand-eyebrow inline-flex rounded-full border border-brand-lavender/30 bg-brand-lavender/10 px-3 py-1 text-xs text-brand-lavender">
                    {article.category}
                  </span>

                  <h2 className="brand-heading mt-3.5 text-xl leading-snug text-brand-text transition-colors group-hover:text-brand-accent sm:text-2xl">
                    {article.heading}
                  </h2>

                  <p className="brand-prose mt-2 max-w-4xl text-sm sm:text-base">
                    {article.description}
                  </p>
                </div>

                {/* Read Guide CTA */}
                <div className="flex shrink-0 items-center justify-end border-t border-line-dark pt-4 text-xs font-medium lg:border-t-0 lg:pt-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-accent/40 bg-brand-accent/10 px-4 py-2 text-brand-accent transition-all duration-200 group-hover:translate-x-0.5 group-hover:bg-brand-accent group-hover:text-brand-ink">
                    Read guide
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
