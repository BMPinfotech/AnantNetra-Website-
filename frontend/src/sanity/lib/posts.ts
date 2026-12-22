import type {
  BlogPostSummary,
  SanityPost,
  SanityPostSummaryRaw,
  SanityCategory,
} from '../types'
import {resolveImageUrl} from './image'
import {sanityFetch} from './live'
import {
  BLOGS_QUERY,
  CATEGORIES_QUERY,
  POST_QUERY,
  POST_SLUGS_QUERY,
  RELATED_POSTS_QUERY,
} from './queries'

function toSummary(post: SanityPostSummaryRaw): BlogPostSummary {
  return {
    _id: post._id,
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
    category: post.category,
    author: post.author,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    readTime: post.readTime,
    imageUrl: resolveImageUrl(post.mainImage),
    imageAlt: post.mainImage?.alt || post.title,
    featured: post.featured,
    tags: post.tags ?? [],
  }
}

export async function getPublishedPosts() {
  const {data} = await sanityFetch({
    query: BLOGS_QUERY,
    perspective: 'published',
    stega: false,
  })
  return (data as SanityPostSummaryRaw[]).map(toSummary)
}

export async function getPostBySlug(slug: string) {
  const {data} = await sanityFetch({
    query: POST_QUERY,
    params: {slug},
    stega: false,
  })
  return data as SanityPost | null
}

export async function getPostSlugs() {
  const {data} = await sanityFetch({
    query: POST_SLUGS_QUERY,
    perspective: 'published',
    stega: false,
  })
  return data as {slug: string}[]
}

export async function getCategories() {
  const {data} = await sanityFetch({
    query: CATEGORIES_QUERY,
    perspective: 'published',
    stega: false,
  })
  return data as SanityCategory[]
}

export async function getRelatedPosts({
  slug,
  categoryId,
  tags,
}: {
  slug: string
  categoryId: string
  tags: string[]
}) {
  const {data} = await sanityFetch({
    query: RELATED_POSTS_QUERY,
    params: {slug, categoryId, tags},
    perspective: 'published',
    stega: false,
  })
  return (data as SanityPostSummaryRaw[]).map(toSummary)
}
