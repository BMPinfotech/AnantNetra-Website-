import type { Metadata } from "next";

import { createBreadcrumbList, JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { getCategories, getPublishedPosts } from "@/sanity/lib/posts";
import { BlogPage } from "./components/BlogPage";

export const metadata: Metadata = buildMetadata({
  title: "Blog | AI, Cybersecurity & Technology Insights | AnantNetra",
  description:
    "Explore practical insights on artificial intelligence, cybersecurity, Security Decision Infrastructure, cloud engineering and technology strategy from AnantNetra Technologies.",
  path: "/blog",
  keywords: [
    "AnantNetra blog",
    "Cybersecurity blog India",
    "AI engineering blog",
    "Security Decision Infrastructure insights",
    "QUANTIQEN articles",
    "NetraSecure AI updates",
    "Technology trends India",
    "Software engineering articles",
  ],
});

export const revalidate = 60;

export default async function BlogRoute() {
  const [posts, categories] = await Promise.all([
    getPublishedPosts(),
    getCategories(),
  ]);

  const siteBase = site.url.replace(/\/+$/, "");
  const blogUrl = `${siteBase}/blog`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${blogUrl}#blog`,
        url: blogUrl,
        name: "AnantNetra Technologies Blog",
        description:
          "Insights on AI, cybersecurity, Security Decision Infrastructure, and engineering.",
        publisher: {
          "@type": "Organization",
          name: site.legalName,
          url: siteBase,
        },
      },
      createBreadcrumbList([
        { name: "Home", url: `${siteBase}/` },
        { name: "Blog", url: blogUrl },
      ]),
    ],
  };

  return (
    <>
      <JsonLd data={structuredData} />
      <BlogPage
        posts={posts}
        categories={categories.map((category) => category.title)}
      />
    </>
  );
}
