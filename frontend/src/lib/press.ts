import type { DocumentElement } from "@keystatic/core";

import keystaticConfig from "../../keystatic.config";
import {
  isJsonRecord,
  listGitHubDirectory,
  readGitHubFile,
  readGitHubJson,
} from "@/lib/github-content";

const pressContentPath = "frontend/content/press";
const bodyField = keystaticConfig.collections.pressReleases.schema.body;

interface PressReleaseEntry {
  title: string;
  summary?: string;
  category: string;
  date: string;
  published: boolean;
}

export interface PressRelease {
  slug: string;
  entry: PressReleaseEntry;
}

export interface PressReleaseWithBody extends PressReleaseEntry {
  slug: string;
  body: DocumentElement[];
}

function isValidSlug(slug: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

function parsePressRelease(value: unknown, slug: string): PressRelease {
  if (!isJsonRecord(value)) {
    throw new Error(`Press release "${slug}" must contain a JSON object.`);
  }

  const summary = value.summary;
  if (
    typeof value.title !== "string" ||
    typeof value.category !== "string" ||
    typeof value.date !== "string" ||
    typeof value.published !== "boolean" ||
    (summary !== undefined && typeof summary !== "string")
  ) {
    throw new Error(`Press release "${slug}" has invalid fields.`);
  }

  return {
    slug,
    entry: {
      title: value.title,
      summary: typeof summary === "string" ? summary : undefined,
      category: value.category,
      date: value.date,
      published: value.published,
    },
  };
}

async function getRelease(slug: string) {
  if (!isValidSlug(slug)) return undefined;

  const value = await readGitHubJson(
    `${pressContentPath}/${slug}.json`,
    { optional: true },
  );
  if (value === undefined) return undefined;

  return parsePressRelease(value, slug);
}

export async function getAllPressReleases(): Promise<PressRelease[]> {
  const entries = await listGitHubDirectory(pressContentPath);
  const slugs = entries
    .filter(({ type, name }) => type === "file" && name.endsWith(".json"))
    .map(({ name }) => name.slice(0, -".json".length));

  for (const slug of slugs) {
    if (!isValidSlug(slug)) {
      throw new Error(`Press release filename "${slug}" is not a valid slug.`);
    }
  }

  const releases = await Promise.all(slugs.map((slug) => getRelease(slug)));

  return releases
    .filter(
      (release): release is PressRelease =>
        release !== undefined && release.entry.published,
    )
    .sort(
      (a, b) =>
        new Date(b.entry.date).getTime() - new Date(a.entry.date).getTime(),
    );
}

export async function getPressReleaseSlugs() {
  const releases = await getAllPressReleases();
  return releases.map(({ slug }) => slug);
}

export async function getPressReleaseBySlug(
  slug: string,
): Promise<PressReleaseWithBody | undefined> {
  const release = await getRelease(slug);
  if (!release || !release.entry.published) return undefined;

  const bodyPath = `${pressContentPath}/${slug}/body.mdoc`;
  const bodyContent = await readGitHubFile(bodyPath, { optional: true });
  const body = bodyField.reader.parse(undefined, {
    content: new TextEncoder().encode(bodyContent ?? ""),
  });

  return {
    ...release.entry,
    slug: release.slug,
    body,
  };
}
