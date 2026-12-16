
import kbData from "./knowledge-base.json";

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

const data = kbData as KnowledgeBaseData;

export function getKnowledgeBaseData(): KnowledgeBaseData {
  return data;
}

export function getArticleBySlug(
  slug: string
): KbArticle | undefined {
  return data.articles.find((item) => item.slug === slug);
}

export function formatKbDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
