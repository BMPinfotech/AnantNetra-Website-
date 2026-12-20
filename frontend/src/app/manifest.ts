import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description:
      "AI-powered products, Security Decision Infrastructure (QUANTIQEN), cybersecurity solutions, and software engineering by AnantNetra Technologies.",
    start_url: "/",
    display: "standalone",
    background_color: "#171426",
    theme_color: "#171426",
    icons: [
      {
        src: "/favicon.png",
        sizes: "any",
        type: "image/png",
      },
      {
        src: "/logo.WebP",
        sizes: "1024x1024",
        type: "image/webp",
      },
    ],
  };
}
