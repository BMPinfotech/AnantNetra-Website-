import {sanityFetch} from '@/sanity/lib/live'
import {
  KNOWLEDGE_BASE_ARTICLE_QUERY,
  KNOWLEDGE_BASE_ARTICLE_SLUGS_QUERY,
  KNOWLEDGE_BASE_ARTICLES_QUERY,
} from '@/sanity/lib/queries'

const landingPageContent = {
  eyebrow: 'Documentation & Guides',
  title: 'Knowledge Base',
  description:
    'Guides on AI engineering, Security Decision Infrastructure, data protection, and everyday digital safety from AnantNetra Technologies.',
}

export interface KbTable {
  headers: string[]
  rows: string[][]
}

export interface KbSection {
  _key?: string
  title: string
  body?: string
  table?: KbTable
  tableHeaders?: string[]
  tableRows?: { _key: string; cells: string[] }[]
}

export interface KbArticle {
  slug: string
  category: string
  updatedAt: string
  readTime: string
  heading: string
  description: string
  keyTakeaways: string[]
  sections: KbSection[]
}

export interface KnowledgeBaseData {
  eyebrow: string
  title: string
  description: string
  articles: KbArticle[]
}

function normalizeArticle(article: KbArticle): KbArticle {
  return {
    ...article,
    sections: article.sections.map((section) => ({
      ...section,
      table:
        section.tableHeaders?.length
          ? {
              headers: section.tableHeaders,
              rows: section.tableRows?.map(({cells}) => cells) ?? [],
            }
          : undefined,
    })),
  }
}

export async function getKnowledgeBaseData(): Promise<KnowledgeBaseData> {
  const {data} = await sanityFetch({
    query: KNOWLEDGE_BASE_ARTICLES_QUERY,
    perspective: 'published',
    stega: false,
  })

  return {
    ...landingPageContent,
    articles: (data as KbArticle[]).map(normalizeArticle),
  };
}

export async function getArticleBySlug(
  slug: string,
): Promise<KbArticle | undefined> {
  const {data} = await sanityFetch({
    query: KNOWLEDGE_BASE_ARTICLE_QUERY,
    params: {slug},
    perspective: 'published',
    stega: false,
  })

  return data ? normalizeArticle(data as KbArticle) : undefined
}

export async function getKnowledgeBaseArticleSlugs() {
  const {data} = await sanityFetch({
    query: KNOWLEDGE_BASE_ARTICLE_SLUGS_QUERY,
    perspective: 'published',
    stega: false,
  })

  return (data as {slug: string}[]).map(({slug}) => slug)
}

export function formatKbDate(dateString: string): string {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
