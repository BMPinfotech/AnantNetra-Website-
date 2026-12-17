import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DocumentRenderer } from "@keystatic/core/renderer";
import { ArrowLeft } from "lucide-react";

import { createBreadcrumbList, JsonLd } from "@/components/seo/JsonLd";
import {
  getPressReleaseBySlug,
  getPressReleaseSlugs,
} from "@/lib/press";
import { site } from "@/lib/site";

export const revalidate = 300;
export const dynamicParams = true;

interface PressReleasePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getPressReleaseSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PressReleasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const release = await getPressReleaseBySlug(slug);

  if (!release) return { title: "Press Release Not Found" };

  const url = new URL(`/press/${slug}`, site.url).toString();
  const description =
    release.summary || `Read the latest announcement from ${site.name}.`;

  return {
    title: `${release.title} | Press & Newsroom`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: release.title,
      description,
      url,
      siteName: site.name,
      images: [
        {
          url: new URL("/logo.WebP", site.url).toString(),
          alt: release.title,
        },
      ],
      locale: "en_US",
      type: "article",
      publishedTime: release.date,
      modifiedTime: release.date,
    },
    twitter: {
      card: "summary_large_image",
      title: release.title,
      description,
      images: [new URL("/logo.WebP", site.url).toString()],
    },
  };
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function PressReleasePage({
  params,
}: PressReleasePageProps) {
  const { slug } = await params;
  const release = await getPressReleaseBySlug(slug);

  if (!release) notFound();

  const releaseUrl = new URL(`/press/${slug}`, site.url).toString();
  const breadcrumbs = createBreadcrumbList([
    { name: "Home", url: new URL("/", site.url).toString() },
    { name: "Press & Newsroom", url: new URL("/press", site.url).toString() },
    { name: release.title, url: releaseUrl },
  ]);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsArticle",
        headline: release.title,
        description:
          release.summary || `Read the latest announcement from ${site.name}.`,
        datePublished: release.date,
        dateModified: release.date,
        mainEntityOfPage: releaseUrl,
        author: { "@type": "Organization", name: site.name },
        publisher: {
          "@type": "Organization",
          name: site.name,
          url: site.url,
        },
      },
      breadcrumbs,
    ],
  };

  return (
    <article className="min-h-screen bg-[#171426] text-white">
      <JsonLd data={structuredData} />
      <header className="border-b border-white/10">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
          <Link
            href="/press"
            className="mb-10 inline-flex items-center gap-2 text-sm text-[#9b8bbf] transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to Press Releases
          </Link>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#f47b35]">
            {release.category}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
            {release.title}
          </h1>
          {release.summary ? (
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/70 md:text-lg">
              {release.summary}
            </p>
          ) : null}
          <time
            dateTime={release.date}
            className="mt-6 block text-sm text-[#9b8bbf]"
          >
            {formatDate(release.date)}
          </time>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
        <div className="space-y-6 leading-relaxed text-white/80">
          <DocumentRenderer document={release.body} />
        </div>
      </div>
    </article>
  );
}