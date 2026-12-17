import { createReader } from "@keystatic/core/reader";

import keystaticConfig from "../../keystatic.config";
import { keystaticRepoRoot } from "@/lib/keystatic-repo";

export const whitepaperReader = createReader(keystaticRepoRoot, keystaticConfig);

export async function getAllWhitepapers() {
  const whitepapers = await whitepaperReader.collections.whitepapers.all();

  return whitepapers
    .filter(({ entry }) => entry.published && entry.pdf)
    .sort(
      (a, b) =>
        new Date(b.entry.publishedAt).getTime() -
        new Date(a.entry.publishedAt).getTime(),
    );
}

export async function getWhitepaperBySlug(slug: string) {
  const whitepaper = await whitepaperReader.collections.whitepapers.read(slug);

  if (!whitepaper || !whitepaper.published || !whitepaper.pdf) {
    return undefined;
  }

  return whitepaper;
}

export async function getWhitepaperSlugs() {
  const whitepapers = await getAllWhitepapers();
  return whitepapers.map(({ slug }) => slug);
}
