import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, FileText } from "lucide-react";

import { createBreadcrumbList, JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { getAllWhitepapers } from "@/lib/whitepapers";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title:
    "Whitepapers | Cybersecurity, AI & Data Protection Research | AnantNetra",
  description:
    "Download research and in-depth whitepapers on cybersecurity, artificial intelligence, Security Decision Infrastructure, and data protection from AnantNetra Technologies.",
  path: "/whitepapers",
  keywords: [
    "AnantNetra whitepapers",
    "Cybersecurity research papers India",
    "AI security whitepapers",
    "Security Decision Infrastructure research",
    "Data protection whitepapers",
    "AnantNetra Technologies",
  ],
});

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function WhitepapersPage() {
  const whitepapers = await getAllWhitepapers();
  const siteBase = site.url.replace(/\/+$/, "");
  const whitepapersUrl = `${siteBase}/whitepapers`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${whitepapersUrl}#webpage`,
        url: whitepapersUrl,
        name: "Whitepapers | AnantNetra Technologies",
        description:
          "Research and whitepapers on cybersecurity, AI, and data protection.",
        isPartOf: { "@id": `${siteBase}/#website` },
      },
      createBreadcrumbList([
        { name: "Home", url: `${siteBase}/` },
        {
          name: "Whitepapers",
          url: whitepapersUrl,
        },
      ]),
    ],
  };

  return (
    <main className="min-h-screen bg-[#171426] text-white">
      <JsonLd data={structuredData} />
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="mb-12 max-w-3xl">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#f47b35]">
            Research & Resources
          </p>
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
            Whitepapers
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#9b8bbf] md:text-lg">
            In-depth research and practical guidance from AnantNetra
            Technologies on the challenges shaping modern businesses.
          </p>
        </div>

        {whitepapers.length > 0 ? (
          <div className="grid gap-5 border-t border-white/10 pt-8 md:grid-cols-2">
            {whitepapers.map(({ slug, entry }) => (
              <article
                key={slug}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#f47b35]/50 sm:p-8"
              >
                {entry.coverImage ? (
                  <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-xl border border-white/10">
                    <Image
                      src={entry.coverImage}
                      alt={`${entry.title} cover`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-medium uppercase tracking-wider text-[#f47b35]">
                    {entry.category}
                  </span>
                  <FileText
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-[#9b8bbf]"
                  />
                </div>

                <h2 className="mt-5 text-xl font-medium tracking-tight sm:text-2xl">
                  <Link
                    href={`/whitepapers/${slug}`}
                    className="transition-colors hover:text-[#f47b35]"
                  >
                    {entry.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">
                  {entry.summary}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <time
                    dateTime={entry.publishedAt}
                    className="text-xs text-[#9b8bbf]"
                  >
                    {formatDate(entry.publishedAt)}
                  </time>
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/whitepapers/${slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#9b8bbf] transition-colors hover:text-white"
                    >
                      Details
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={entry.pdf}
                      download
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#f47b35] px-4 py-2 text-xs font-semibold text-[#171426] transition hover:brightness-110"
                    >
                      Download PDF
                      <ArrowDownToLine
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                      />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}
