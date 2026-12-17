import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";
import { keystaticRepoRoot } from "@/lib/keystatic-repo";

export const reader = createReader(keystaticRepoRoot, keystaticConfig);

export async function getAllPressReleases() {
  const releases = await reader.collections.pressReleases.all();
  const publishedReleases = await Promise.all(
    releases
      .filter(({ entry }) => entry.published)
      .map(async ({ slug, entry }) => ({
        slug,
        entry: {
          ...entry,
          body: await entry.body(),
        },
      })),
  );

  return publishedReleases.sort(
    (a, b) => new Date(b.entry.date).getTime() - new Date(a.entry.date).getTime(),
  );
}

export async function getPressReleaseBySlug(slug: string) {
  const entry = await reader.collections.pressReleases.read(slug);
  if (!entry || !entry.published) return undefined;

  return {
    ...entry,
    body: await entry.body(),
  };
}