import type { Metadata } from "next";
import { site } from "./site";

type BuildMetadataOptions = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  noIndex?: boolean;
};

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  image = "/favicon.png",
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const siteBase = site.url.replace(/\/+$/, "");
  const url = path.startsWith("http")
    ? path
    : new URL(path, `${siteBase}/`).toString();
  const isDefaultLogo = image === "/favicon.png";
  const resolvedImage = image.startsWith("http")
    ? image
    : new URL(image, `${siteBase}/`).toString();

  return {
    title,
    description,
    keywords,
    authors: authors?.map((name) => ({ name })) ?? [{ name: site.legalName }],
    creator: site.legalName,
    publisher: site.legalName,
    category: "Technology & Cybersecurity",
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      images: [
        {
          url: resolvedImage,
          ...(isDefaultLogo ? { width: 625, height: 625 } : {}),
          alt: imageAlt ?? `${title} — ${site.shortName}`,
        },
      ],
      locale: "en_IN",
      type,
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: "@anantnetra_tech",
      creator: "@anantnetra_tech",
      images: [resolvedImage],
    },
  };
}
