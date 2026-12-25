import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDownToLine, ArrowLeft } from "lucide-react";

import { createBreadcrumbList, JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import {
  getWhitepaperBySlug,
  getWhitepaperSlugs,
} from "@/lib/whitepapers";
import { site } from "@/lib/site";

interface WhitepaperPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getWhitepaperSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WhitepaperPageProps): Promise<Metadata> {
  const { slug } = await params;
  const whitepaper = await getWhitepaperBySlug(slug);

  if (!whitepaper) {
    return {
      title: "Whitepaper Not Found",
      robots: { index: false, follow: false },
    };
  }

  return buildMetadata({
    title: `${whitepaper.title} | Whitepapers | ${site.shortName}`,
    description: whitepaper.summary,
    path: `/whitepapers/${slug}`,
    image: whitepaper.coverImage || "/favicon.png",
    imageAlt: whitepaper.title,
    type: "article",
    publishedTime: whitepaper.publishedAt,
    modifiedTime: whitepaper.publishedAt,
    keywords: [
      whitepaper.category,
      whitepaper.title,
      "AnantNetra whitepapers",
      "Cybersecurity research",
      "AI research",
      site.shortName,
      site.legalName,
    ],
  });
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function WhitepaperDetailPage({
  params,
}: WhitepaperPageProps) {
  const { slug } = await params;
  const whitepaper = await getWhitepaperBySlug(slug);

  if (!whitepaper) notFound();

  const whitepaperUrl = new URL(`/whitepapers/${slug}`, site.url).toString();
  const image = whitepaper.coverImage
    ? new URL(whitepaper.coverImage, site.url).toString()
    : new URL("/favicon.png", site.url).toString();
  const breadcrumbs = createBreadcrumbList([
    { name: "Home", url: new URL("/", site.url).toString() },
    { name: "Whitepapers", url: new URL("/whitepapers", site.url).toString() },
    { name: whitepaper.title, url: whitepaperUrl },
  ]);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: whitepaper.title,
        description: whitepaper.summary,
        articleSection: whitepaper.category,
        image,
        datePublished: whitepaper.publishedAt,
        dateModified: whitepaper.publishedAt,
        mainEntityOfPage: whitepaperUrl,
        author: {
          "@type": "Organization",
          name: site.legalName,
        },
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
    <main className="min-h-screen bg-[#171426] text-white">
      <JsonLd data={structuredData} />
      <header className="border-b border-white/10">
        <div className="mx-auto max-w-5xl px-6 py-14 md:py-20">
          <Link
            href="/whitepapers"
            className="mb-10 inline-flex items-center gap-2 text-sm text-[#9b8bbf] transition-colors hover:text-white"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to Whitepapers
          </Link>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#f47b35]">
            {whitepaper.category}
          </p>
          <h1 className="max-w-4xl text-3xl font-semibold tracking-tight md:text-5xl">
            {whitepaper.title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/70 md:text-lg">
            {whitepaper.summary}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <time
              dateTime={whitepaper.publishedAt}
              className="text-sm text-[#9b8bbf]"
            >
              {formatDate(whitepaper.publishedAt)}
            </time>
            <a
              href={whitepaper.pdf}
              download
              className="inline-flex items-center gap-2 rounded-full bg-[#f47b35] px-5 py-2.5 text-sm font-semibold text-[#171426] transition hover:brightness-110"
            >
              Download PDF
              <ArrowDownToLine aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-10 md:py-14">
        <iframe
          src={whitepaper.pdf}
          title={`${whitepaper.title} PDF preview`}
          className="h-[70vh] min-h-[32rem] w-full rounded-xl border border-white/10 bg-white"
        />
      </section>
    </main>
  );
}
