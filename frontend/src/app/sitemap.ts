import type { MetadataRoute } from "next";

import { client } from "@/sanity/lib/client";
import { POST_SLUGS_QUERY } from "@/sanity/lib/queries";

const siteUrl = "https://anantnetra.com";

const routes = [
  "",
  "/about-us",
  "/founder",
  "/quantiqen",
  "/netrasecure-ai",
  "/events",
  "/incident-response",
  "/services",
  "/services/cyber-security",
  "/services/it-consulting",
  "/services/business-consulting",
  "/privacy-policy",
  "/terms",
  "/blog",
] as const;

type PostSitemapEntry = {
  slug: string;
  publishedAt: string;
  updatedAt: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const posts = await client.fetch<PostSitemapEntry[]>(
    POST_SLUGS_QUERY,
    {},
    {
      next: {
        revalidate: 60,
        tags: ["post"],
      },
    },
  );

  return [
    ...routes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified,
      changeFrequency:
        route === "" || route === "/blog"
          ? ("weekly" as const)
          : ("monthly" as const),
      priority:
        route === ""
          ? 1
          : route === "/quantiqen" ||
              route === "/netrasecure-ai" ||
              route === "/blog"
            ? 0.9
            : 0.7,
    })),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
