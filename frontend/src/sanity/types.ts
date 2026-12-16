import type {PortableTextBlock} from '@portabletext/types'

export type SanityImage = {
  asset?: {
    _ref?: string
    _type?: 'reference'
  }
  alt?: string
  caption?: string
}

export type SanityAuthor = {
  name: string
  designation?: string
  image?: SanityImage
  bio?: string
}

export type SanityCategory = {
  _id: string
  title: string
  slug: string
}

export type SanityPostSummaryRaw = {
  _id: string
  title: string
  slug: string
  excerpt: string
  category: SanityCategory
  author: SanityAuthor
  publishedAt: string
  updatedAt: string
  readTime?: string
  mainImage: SanityImage
  keywords?: string[]
  tags?: string[]
  featured?: boolean
}

export type SanityPost = SanityPostSummaryRaw & {
  body: PortableTextBlock[]
  seoTitle: string
  seoDescription: string
  canonicalUrl?: string
  socialSharingImage?: SanityImage
}

export type BlogPostSummary = {
  _id: string
  title: string
  slug: string
  excerpt: string
  category: SanityCategory
  author: SanityAuthor
  publishedAt: string
  updatedAt: string
  readTime?: string
  imageUrl: string
  imageAlt: string
  featured?: boolean
  tags: string[]
}
