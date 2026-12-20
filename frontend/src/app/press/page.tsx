import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { createBreadcrumbList, JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { getAllPressReleases } from "@/lib/press";
import { site } from "@/lib/site";

export const revalidate = 300;

export const metadata: Metadata = buildMetadata({
  title: "Press & Newsroom | Official Announcements | AnantNetra Technologies",
  description:
    "Official press releases, QUANTIQEN & NetraSecure AI product announcements, and media statements from AnantNetra Technologies.",
  path: "/press",
  keywords: [
    "AnantNetra press releases",
    "AnantNetra newsroom",
    "AnantNetra announcements",
    "QUANTIQEN news",
    "NetraSecure AI news",
    "Cybersecurity startup news India",
    "AnantNetra Technologies",
  ],
});

function formatDate(dateStr?: string | null) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function PressPage() {
  const releases = await getAllPressReleases();
  const siteBase = site.url.replace(/\/+$/, "");
  const pressUrl = `${siteBase}/press`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pressUrl}#webpage`,
        url: pressUrl,
        name: "Press & Newsroom | AnantNetra Technologies",
        description:
          "Official press releases, product announcements, and media updates from AnantNetra Technologies.",
        isPartOf: { "@id": `${siteBase}/#website` },
      },
      createBreadcrumbList([
        { name: "Home", url: `${siteBase}/` },
        {
          name: "Press & Newsroom",
          url: pressUrl,
        },
      ]),
    ],
  };

  return (
    <main className="min-h-screen bg-[#171426] text-white">
      <JsonLd data={structuredData} />
      <section className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#f47b35]">
              Newsroom
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Press Releases
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9b8bbf]">
              Official announcements, product launches, and media updates from
              AnantNetra Technologies.
            </p>
          </div>

          <a
            href={`mailto:${site.email}`}
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[#f47b35] transition-opacity hover:opacity-80"
          >
            <Mail className="h-4 w-4" />
            {site.email}
          </a>
        </div>

        {/* Open, borderless release list */}
        {releases.length > 0 ? (
          <div className="divide-y divide-white/10 border-t border-white/10">
            {releases.map(({ slug, entry }) => (
              <article key={slug} className="group py-7">
                <Link
                  href={`/press/${slug}`}
                  className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-8"
                >
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#f47b35]">
                        {entry.category}
                      </span>
                      <span className="text-[#9b8bbf]">
                        {formatDate(entry.date)}
                      </span>
                    </div>

                    <h2 className="text-xl font-medium tracking-tight text-white transition-colors group-hover:text-[#f47b35]">
                      {entry.title}
                    </h2>

                    {entry.summary && (
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
                        {entry.summary}
                      </p>
                    )}
                  </div>

                  <span className="mt-2 inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#9b8bbf] transition-colors group-hover:text-white md:mt-0">
                    Read release
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}