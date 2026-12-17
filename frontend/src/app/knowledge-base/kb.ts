import {
  isJsonRecord,
  listGitHubDirectory,
  readGitHubJson,
} from "@/lib/github-content";

const knowledgeBasePath = "frontend/content/knowledge-base";
const settingsPath = "frontend/content/knowledge-base-settings.json";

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

interface PublishedKbArticle extends KbArticle {
  published: boolean;
  order: number;
}

function isValidSlug(slug: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);
}

function requiredString(value: unknown, field: string) {
  if (typeof value !== "string") {
    throw new Error(`Knowledge Base field "${field}" must be a string.`);
  }
  return value;
}

function optionalString(value: unknown, field: string) {
  if (value === undefined) return "";
  return requiredString(value, field);
}

function stringArray(value: unknown, field: string) {
  if (value === undefined) return [];
  if (!Array.isArray(value)) {
    throw new Error(`Knowledge Base field "${field}" must be an array.`);
  }

  return value.map((item, index) =>
    requiredString(item, `${field}[${index}]`),
  );
}

function parseArticle(value: unknown, slug: string): PublishedKbArticle {
  if (!isJsonRecord(value)) {
    throw new Error(`Knowledge Base article "${slug}" must contain a JSON object.`);
  }

  const rawSections = value.sections;
  if (!Array.isArray(rawSections)) {
    throw new Error(`Knowledge Base article "${slug}" must contain sections.`);
  }

  const sections = rawSections.map((section, index): KbSection => {
    if (!isJsonRecord(section)) {
      throw new Error(
        `Knowledge Base article "${slug}" section ${index} is invalid.`,
      );
    }

    const tableHeaders = stringArray(
      section.tableHeaders,
      `sections[${index}].tableHeaders`,
    );
    const rawRows = section.tableRows;
    if (rawRows !== undefined && !Array.isArray(rawRows)) {
      throw new Error(
        `Knowledge Base article "${slug}" section ${index} has invalid table rows.`,
      );
    }

    const tableRows = (rawRows ?? []).map((row, rowIndex) =>
      stringArray(row, `sections[${index}].tableRows[${rowIndex}]`),
    );

    return {
      title: requiredString(section.title, `sections[${index}].title`),
      body: optionalString(section.body, `sections[${index}].body`) || undefined,
      table: tableHeaders.length
        ? { headers: tableHeaders, rows: tableRows }
        : undefined,
    };
  });

  let published = true;
  if (value.published !== undefined) {
    if (typeof value.published !== "boolean") {
      throw new Error(
        `Knowledge Base article "${slug}" has an invalid publish flag.`,
      );
    }
    published = value.published;
  }

  let order = 0;
  if (value.order !== undefined) {
    if (
      typeof value.order !== "number" ||
      !Number.isSafeInteger(value.order)
    ) {
      throw new Error(
        `Knowledge Base article "${slug}" has an invalid display order.`,
      );
    }
    order = value.order;
  }

  return {
    slug,
    heading: requiredString(value.heading, "heading"),
    category: requiredString(value.category, "category"),
    updatedAt: requiredString(value.updatedAt, "updatedAt"),
    readTime: optionalString(value.readTime, "readTime"),
    description: requiredString(value.description, "description"),
    published,
    order,
    keyTakeaways: stringArray(value.keyTakeaways, "keyTakeaways"),
    sections,
  };
}

async function getArticle(slug: string) {
  if (!isValidSlug(slug)) return undefined;

  const value = await readGitHubJson(
    `${knowledgeBasePath}/${slug}.json`,
    { optional: true },
  );
  if (value === undefined) return undefined;

  return parseArticle(value, slug);
}

async function getPublishedArticles() {
  const entries = await listGitHubDirectory(knowledgeBasePath);
  const slugs = entries
    .filter(({ type, name }) => type === "file" && name.endsWith(".json"))
    .map(({ name }) => name.slice(0, -".json".length));

  for (const slug of slugs) {
    if (!isValidSlug(slug)) {
      throw new Error(`Knowledge Base filename "${slug}" is not a valid slug.`);
    }
  }

  const articles = await Promise.all(slugs.map((slug) => getArticle(slug)));

  return articles
    .filter(
      (article): article is PublishedKbArticle =>
        article !== undefined && article.published,
    )
    .sort((a, b) => a.order - b.order)
    .map(toKbArticle);
}

function toKbArticle(article: PublishedKbArticle): KbArticle {
  return {
    slug: article.slug,
    heading: article.heading,
    category: article.category,
    updatedAt: article.updatedAt,
    readTime: article.readTime,
    description: article.description,
    keyTakeaways: article.keyTakeaways,
    sections: article.sections,
  };
}

export async function getKnowledgeBaseData(): Promise<KnowledgeBaseData> {
  const [settings, articles] = await Promise.all([
    readGitHubJson(settingsPath),
    getPublishedArticles(),
  ]);

  if (!isJsonRecord(settings)) {
    throw new Error("Knowledge Base settings must contain a JSON object.");
  }

  return {
    eyebrow: optionalString(settings.eyebrow, "eyebrow"),
    title: optionalString(settings.title, "title"),
    description: optionalString(settings.description, "description"),
    articles,
  };
}

export async function getArticleBySlug(
  slug: string,
): Promise<KbArticle | undefined> {
  const article = await getArticle(slug);
  if (!article || !article.published) return undefined;

  return toKbArticle(article);
}

export async function getKnowledgeBaseArticleSlugs() {
  const articles = await getPublishedArticles();
  return articles.map(({ slug }) => slug);
}

export function formatKbDate(dateString: string): string {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
