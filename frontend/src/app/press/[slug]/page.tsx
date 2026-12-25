import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail } from "lucide-react";

import { BlogContent } from "@/app/blog/components/BlogContent";
import { createBreadcrumbList, JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { getPressReleaseBySlug, getPressReleaseSlugs } from "@/lib/press";
import { site } from "@/lib/site";

export const revalidate = 300;
export const dynamicParams = true;

const COMPANY_BOILERPLATE =
  "AnantNetra Technologies Private Limited builds AI-powered products, Security Decision Infrastructure (QUANTIQEN), and cybersecurity solutions designed to help organizations evaluate risk and act with clarity.";

function formatDate(dateStr?: string | null) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export async function generateStaticParams() {
  const slugs = await getPressReleaseSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const release = await getPressReleaseBySlug(slug);

  if (!release) {
    return {
      title: "Press Release Not Found",
      robots: { index: false, follow: false },
    };
  }

  const description =
    release.summary ||
    `${release.title} — Official press release from ${site.legalName}.`;

  return buildMetadata({
    title: `${release.title} | Press | ${site.shortName}`,
    description,
    path: `/press/${slug}`,
    type: "article",
    publishedTime: release.date || undefined,
    modifiedTime: release.date || undefined,
    imageAlt: release.title,
    keywords: [
      release.category,
      release.title,
      "AnantNetra press release",
      "AnantNetra newsroom",
      site.shortName,
      site.legalName,
    ],
  });
}

export default async function PressReleaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const release = await getPressReleaseBySlug(slug);

  if (!release) {
    notFound();
  }

  const siteBase = site.url.replace(/\/+$/, "");
  const releaseUrl = `${siteBase}/press/${slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        headline: release.title,
        description: release.summary || release.title,
        image: `${siteBase}/favicon.png`,
        datePublished: release.date || undefined,
        dateModified: release.date || undefined,
        articleSection: release.category,
        mainEntityOfPage: releaseUrl,
        author: {
          "@type": "Organization",
          name: site.legalName,
          url: siteBase,
        },
        publisher: {
          "@type": "Organization",
          name: site.legalName,
          url: siteBase,
          logo: {
            "@type": "ImageObject",
            url: `${siteBase}/favicon.png`,
          },
        },
      },
      createBreadcrumbList([
        { name: "Home", url: `${siteBase}/` },
        { name: "Press & Newsroom", url: `${siteBase}/press` },
        { name: release.title, url: releaseUrl },
      ]),
    ],
  };

  return (
    <main className="min-h-screen bg-[#171426] pt-16 text-white print:bg-white print:text-black">
      <JsonLd data={jsonLd} />

      <article className="mx-auto max-w-3xl px-6 py-14 md:py-20 print:max-w-none print:py-4">
        <div className="mb-10 print:hidden">
          <Link
            href="/press"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#9b8bbf] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All press releases
          </Link>
        </div>

        <header className="mb-10 border-b border-white/10 pb-8 print:border-black/20">
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs">
            <span className="font-semibold uppercase tracking-[0.18em] text-[#f47b35] print:text-black">
              Press Release
            </span>
            <span className="text-white/30 print:text-black/40">•</span>
            <span className="uppercase tracking-wider text-[#9b8bbf] print:text-black/70">
              {release.category}
            </span>
          </div>

          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl print:text-black">
            {release.title}
          </h1>

          {release.summary && (
            <p className="mt-4 text-lg leading-relaxed text-[#9b8bbf] print:text-black/70">
              {release.summary}
            </p>
          )}

          <p className="mt-5 text-sm text-white/70 print:text-black/80">
            <span className="font-medium text-white print:text-black">
              {site.location}
            </span>{" "}
            — <time dateTime={release.date}>{formatDate(release.date)}</time>
          </p>
        </header>

        <div className="text-[15px] leading-[1.8] text-white/85 print:text-black">
          <BlogContent value={release.body} title={release.title} />
        </div>

        <footer className="mt-12 space-y-6 border-t border-white/10 pt-8 text-sm text-white/75 print:border-black/20 print:text-black/80">
          <div>
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#9b8bbf] print:text-black">
              About {site.legalName}
            </h2>
            <p className="leading-relaxed">{COMPANY_BOILERPLATE}</p>
          </div>

          <div>
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#9b8bbf] print:text-black">
              Media Contact
            </h2>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-[#f47b35] hover:underline print:text-black"
            >
              <Mail className="h-4 w-4" />
              {site.email}
            </a>
          </div>

          <p className="pt-4 text-center text-sm font-medium tracking-[0.3em] text-white/40 print:text-black/50">
            ###
          </p>
        </footer>
      </article>
    </main>
  );
}
