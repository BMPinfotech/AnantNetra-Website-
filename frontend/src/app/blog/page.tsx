import type { Metadata } from "next";

import { createBreadcrumbList, JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { getCategories, getPublishedPosts } from "@/sanity/lib/posts";
import { BlogPage } from "./components/BlogPage";

export const metadata: Metadata = buildMetadata({
  title: "Blog | AI, Cybersecurity & Technology Insights",
  description:
    "Explore practical insights on artificial intelligence, cybersecurity, cloud engineering and technology strategy from AnantNetra Technologies.",
  path: "/blog",
  keywords: [
    "AnantNetra blog",
    "AI insights",
    "Cybersecurity insights",
    "Technology trends",
    "Engineering articles",
  ],
});

export const revalidate = 60;

export default async function BlogRoute() {
  const [posts, categories] = await Promise.all([
    getPublishedPosts(),
    getCategories(),
  ]);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      createBreadcrumbList([
        { name: "Home", url: new URL("/", site.url).toString() },
        { name: "Blog", url: new URL("/blog", site.url).toString() },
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
