import type { MetadataRoute } from "next";

import { site } from "@/lib/site";
import { client } from "@/sanity/lib/client";
import {
  KNOWLEDGE_BASE_ARTICLE_SLUGS_QUERY,
  POST_SLUGS_QUERY,
  PRESS_RELEASE_SLUGS_QUERY,
  WHITEPAPER_SLUGS_QUERY,
} from "@/sanity/lib/queries";

const siteUrl = site.url.replace(/\/+$/, "");

const routes = [
  "",
  "/quantiqen",
  "/netrasecure-ai",
  "/services",
  "/services/cyber-security",
  "/services/it-consulting",
  "/services/business-consulting",
  "/about-us",
  "/founder",
  "/events",
  "/incident-response",
  "/blog",
  "/knowledge-base",
  "/press",
  "/whitepapers",
  "/privacy-policy",
  "/terms",
  "/quantiqen-privacy",
  "/employee-rules",
] as const;

type PostSitemapEntry = {
  slug: string;
  publishedAt: string;
  updatedAt: string;
};

type SlugEntry = {
  slug: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const fetchOptions = {
    next: {
      revalidate: 300,
    },
  };

  const [postsResult, kbResult, pressResult, whitepapersResult] =
    await Promise.allSettled([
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
      client.fetch<SlugEntry[]>(
        KNOWLEDGE_BASE_ARTICLE_SLUGS_QUERY,
        {},
        fetchOptions,
      ),
      client.fetch<SlugEntry[]>(PRESS_RELEASE_SLUGS_QUERY, {}, fetchOptions),
      client.fetch<SlugEntry[]>(WHITEPAPER_SLUGS_QUERY, {}, fetchOptions),
    ]);

  const posts = postsResult.status === "fulfilled" ? postsResult.value : [];
  const kbSlugs = kbResult.status === "fulfilled" ? kbResult.value : [];
  const pressSlugs =
    pressResult.status === "fulfilled" ? pressResult.value : [];
  const whitepaperSlugs =
    whitepapersResult.status === "fulfilled" ? whitepapersResult.value : [];

  const getPriority = (route: (typeof routes)[number]) => {
    if (route === "") return 1.0;
    if (
      route === "/quantiqen" ||
      route === "/netrasecure-ai" ||
      route === "/services" ||
      route === "/services/cyber-security" ||
      route === "/services/it-consulting" ||
      route === "/services/business-consulting" ||
      route === "/blog"
    ) {
      return 0.9;
    }
    if (
      route === "/about-us" ||
      route === "/founder" ||
      route === "/knowledge-base" ||
      route === "/press" ||
      route === "/whitepapers" ||
      route === "/events" ||
      route === "/incident-response"
    ) {
      return 0.8;
    }
    return 0.4;
  };

  return [
    ...routes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified,
      changeFrequency:
        route === "" || route === "/blog"
          ? ("weekly" as const)
          : ("monthly" as const),
      priority: getPriority(route),
    })),
    ...posts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...kbSlugs.map(({ slug }) => ({
      url: `${siteUrl}/knowledge-base/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...pressSlugs.map(({ slug }) => ({
      url: `${siteUrl}/press/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...whitepaperSlugs.map(({ slug }) => ({
      url: `${siteUrl}/whitepapers/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
