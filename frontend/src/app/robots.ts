import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/studio"],
    },
    sitemap: "https://anantnetra.com/sitemap.xml",
    host: "https://anantnetra.com",
  };
}
