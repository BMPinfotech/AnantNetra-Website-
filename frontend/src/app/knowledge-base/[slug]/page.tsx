
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getArticleBySlug,
  getKnowledgeBaseArticleSlugs,
  formatKbDate,
} from "../kb";
import { createBreadcrumbList, JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const revalidate = 300;
export const dynamicParams = true;

interface KbDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getKnowledgeBaseArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: KbDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    title: `${article.heading} | AnantNetra Knowledge Base`,
    description: article.description,
    path: `/knowledge-base/${slug}`,
    type: "article",
    modifiedTime: article.updatedAt,
    imageAlt: article.heading,
    keywords: [
      article.category,
      article.heading,
      "AnantNetra Knowledge Base",
      "Cybersecurity guide",
      "AI guide",
      site.shortName,
      site.legalName,
    ],
  });
}

export default async function KbDetailPage({
  params,
}: KbDetailPageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const articleUrl = new URL(`/knowledge-base/${slug}`, site.url).toString();
  const breadcrumbs = createBreadcrumbList([
    { name: "Home", url: new URL("/", site.url).toString() },
    {
      name: "Knowledge Base",
      url: new URL("/knowledge-base", site.url).toString(),
    },
    { name: article.heading, url: articleUrl },
  ]);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: article.heading,
        description: article.description,
        articleSection: article.category,
        keywords: [article.category, "Cybersecurity", "AI", site.shortName],
        dateModified: article.updatedAt,
        mainEntityOfPage: articleUrl,
        author: { "@type": "Organization", name: site.legalName },
        publisher: {
          "@type": "Organization",
          name: site.legalName,
          url: site.url,
          logo: {
            "@type": "ImageObject",
            url: `${site.url.replace(/\/+$/, "")}/favicon.png`,
          },
        },
      },
      breadcrumbs,
    ],
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-brand-ink pt-20 text-brand-text">
      <JsonLd data={structuredData} />
      <div className="pointer-events-none absolute inset-0 opacity-55" />
      <div className="brand-glow pointer-events-none absolute -top-36 left-1/2 h-[380px] w-[860px] -translate-x-1/2 blur-3xl" />

      {/* Article Header */}
      <header className="relative w-full border-b border-line-dark py-12 sm:py-20">
        <div className="brand-container">
          <Link
            href="/knowledge-base"
            className="brand-focus inline-flex items-center gap-2 rounded-md text-sm font-medium text-brand-muted transition-colors hover:text-brand-accent"
          >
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
              <path d="m12 19-7-7 7-7" />
              <path d="M19 12H5" />
            </svg>
            Back to Knowledge Base
          </Link>

          <div className="mt-8 flex justify-center">
            <span className="brand-eyebrow rounded-full border border-brand-accent/40 bg-brand-accent/15 px-3 py-1 text-brand-accent">
              {article.category}
            </span>
          </div>

          <h1 className="brand-display mx-auto mt-5 max-w-5xl text-center text-brand-text">
            {article.heading}
          </h1>

          <p className="brand-prose mx-auto mt-5 max-w-4xl text-center text-lg sm:text-xl">
            {article.description}
          </p>
          <p className="mt-4 text-center text-sm text-brand-muted">
            Updated{" "}
            <time dateTime={article.updatedAt}>
              {formatKbDate(article.updatedAt)}
            </time>
          </p>
        </div>
      </header>

      {/* Article Content & Key Takeaways */}
      <article className="relative w-full py-12 sm:py-16">
        <div className="brand-container grid w-full grid-cols-1 gap-10 lg:grid-cols-12">

          {/* Key Takeaways Sidebar */}
          {article.keyTakeaways.length > 0 && (
            <aside className="lg:col-span-4">
              <div className="brand-surface sticky top-24 rounded-xl p-6">
                <p className="brand-eyebrow text-brand-accent">
                  Key Takeaways
                </p>

                <ul className="mt-4 space-y-3 text-sm text-brand-muted">
                  {article.keyTakeaways.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}

          {/* Main Article Sections */}
          <div
            className={
              article.keyTakeaways.length > 0
                ? "lg:col-span-8"
                : "lg:col-span-12"
            }
          >
            <div className="brand-surface space-y-10 rounded-xl p-6 sm:p-10">
              {article.sections.map((section, index) => (
                <section key={section._key ?? index} className="space-y-4">
                  <h2 className="brand-heading text-xl text-brand-text sm:text-2xl">
                    {section.title}
                  </h2>

                  {section.body && (
                    <p className="brand-prose whitespace-pre-line text-base sm:text-lg">
                      {section.body}
                    </p>
                  )}

                  {section.table && (
                    <div className="mt-4 overflow-x-auto rounded-xl border border-line-dark bg-brand-ink/70">
                      <table className="w-full border-collapse text-left text-sm sm:text-base">
                        <thead>
                          <tr className="border-b border-line-dark bg-brand-surface/70">
                            {section.table.headers.map(
                              (header, hIdx) => (
                                <th
                                  key={hIdx}
                                  scope="col"
                                  className="px-4 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-brand-accent sm:px-5 sm:py-3.5"
                                >
                                  {header}
                                </th>
                              )
                            )}
                          </tr>
                        </thead>

                        <tbody className="divide-y divide-line-dark/70">
                          {section.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="transition-colors hover:bg-brand-surface/30"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={
                                    cIdx === 0
                                      ? "px-4 py-3 font-medium text-brand-text sm:px-5 sm:py-3.5"
                                      : "px-4 py-3 text-brand-muted sm:px-5 sm:py-3.5"
                                  }
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
