import type { MetadataRoute } from "next";

import { client } from "@/sanity/lib/client";
import { POST_SLUGS_QUERY } from "@/sanity/lib/queries";
import { getAllPressReleases } from "@/lib/press";
import { getKnowledgeBaseData } from "@/app/knowledge-base/kb";
import { getAllWhitepapers } from "@/lib/whitepapers";
import { site } from "@/lib/site";

const siteUrl = site.url.replace(/\/+$/, "");

export const revalidate = 300;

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
  "/quantiqen-privacy",
  "/employee-rules",
  "/privacy-policy",
  "/terms",
  "/blog",
  "/press",
  "/knowledge-base",
  "/whitepapers",
] as const;

type PostSitemapEntry = {
  slug: string;
  publishedAt: string;
  updatedAt: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, pressReleases, knowledgeBase, whitepapers] = await Promise.all([
    client.fetch<PostSitemapEntry[]>(
      POST_SLUGS_QUERY,
      {},
      {
        next: {
          revalidate: 60,
          tags: ["post"],
        },
      },
    ),
    getAllPressReleases(),
    getKnowledgeBaseData(),
    getAllWhitepapers(),
  ]);

  return [
    ...routes.map((route) => ({
      url: `${siteUrl}${route}`,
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
    ...pressReleases.map(({ slug, entry }) => ({
      url: `${siteUrl}/press/${slug}`,
      lastModified: new Date(entry.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...knowledgeBase.articles.map((article) => ({
      url: `${siteUrl}/knowledge-base/${article.slug}`,
      lastModified: new Date(article.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...whitepapers.map(({ slug, entry }) => ({
      url: `${siteUrl}/whitepapers/${slug}`,
      lastModified: new Date(entry.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
