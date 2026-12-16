import type { Metadata } from "next";

import { buildMetadata } from "@/lib/metadata";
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

  return (
    <BlogPage
      posts={posts}
      categories={categories.map((category) => category.title)}
    />
  );
}
