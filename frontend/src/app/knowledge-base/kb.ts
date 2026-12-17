import { createReader } from "@keystatic/core/reader";

import keystaticConfig from "../../../keystatic.config";
import { keystaticRepoRoot } from "@/lib/keystatic-repo";

export interface KbTable {
  headers: string[];
  rows: string[][];
}

export interface KbSection {
  title: string;
  body?: string;
  table?: KbTable;
}

export interface KbArticle {
  slug: string;
  category: string;
  updatedAt: string;
  readTime: string;
  heading: string;
  description: string;
  keyTakeaways: string[];
  sections: KbSection[];
}

export interface KnowledgeBaseData {
  eyebrow: string;
  title: string;
  description: string;
  articles: KbArticle[];
}

const reader = createReader(keystaticRepoRoot, keystaticConfig);
type KnowledgeBaseEntry = NonNullable<
  Awaited<ReturnType<typeof reader.collections.knowledgeBase.read>>
>;

function toKbArticle(slug: string, entry: KnowledgeBaseEntry): KbArticle {
  return {
    slug,
    category: entry.category,
    updatedAt: entry.updatedAt,
    readTime: entry.readTime,
    heading: entry.heading,
    description: entry.description,
    keyTakeaways: [...entry.keyTakeaways],
    sections: entry.sections.map((section) => ({
      title: section.title,
      body: section.body ?? undefined,
      table: section.tableHeaders.length
        ? {
            headers: [...section.tableHeaders],
            rows: section.tableRows.map((row) => [...row]),
          }
        : undefined,
    })),
  };
}

export async function getKnowledgeBaseData(): Promise<KnowledgeBaseData> {
  const [settings, entries] = await Promise.all([
    reader.singletons.knowledgeBaseSettings.readOrThrow(),
    reader.collections.knowledgeBase.all(),
  ]);
  const articles = entries
    .filter(({ entry }) => entry.published)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0))
    .map(({ slug, entry }) => toKbArticle(slug, entry));

  return { ...settings, articles };
}

export async function getArticleBySlug(
  slug: string,
): Promise<KbArticle | undefined> {
  const entry = await reader.collections.knowledgeBase.read(slug);
  if (!entry || !entry.published) return undefined;
  return toKbArticle(slug, entry);
}

export async function getKnowledgeBaseArticleSlugs() {
  const entries = await reader.collections.knowledgeBase.all();
  return entries.filter(({ entry }) => entry.published).map(({ slug }) => slug);
}

export function formatKbDate(dateString: string): string {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
