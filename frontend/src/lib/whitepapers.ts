import {resolveImageUrl} from '@/sanity/lib/image'
import {sanityFetch} from '@/sanity/lib/live'
import {
  WHITEPAPER_QUERY,
  WHITEPAPER_SLUGS_QUERY,
  WHITEPAPERS_QUERY,
} from '@/sanity/lib/queries'
import type {SanityImage} from '@/sanity/types'

type WhitepaperDocument = {
  title: string
  slug: string
  category: string
  summary: string
  publishedAt: string
  coverImage?: SanityImage
  pdf?: string
}

function toWhitepaperEntry(whitepaper: WhitepaperDocument) {
  return {
    title: whitepaper.title,
    category: whitepaper.category,
    summary: whitepaper.summary,
    publishedAt: whitepaper.publishedAt,
    coverImage: whitepaper.coverImage
      ? resolveImageUrl(whitepaper.coverImage)
      : '',
    pdf: whitepaper.pdf ?? '',
  }
}

export async function getAllWhitepapers() {
  const {data} = await sanityFetch({
    query: WHITEPAPERS_QUERY,
    perspective: 'published',
    stega: false,
  })

  return (data as WhitepaperDocument[])
    .filter(({pdf}) => pdf)
    .map((whitepaper) => ({
      slug: whitepaper.slug,
      entry: toWhitepaperEntry(whitepaper),
    }))
}

export async function getWhitepaperBySlug(slug: string) {
  const {data} = await sanityFetch({
    query: WHITEPAPER_QUERY,
    params: {slug},
    perspective: 'published',
    stega: false,
  })

  const whitepaper = data as WhitepaperDocument | undefined
  if (!whitepaper?.pdf) {
    return undefined
  }

  return {
    slug: whitepaper.slug,
    ...toWhitepaperEntry(whitepaper),
  }
}

export async function getWhitepaperSlugs() {
  const {data} = await sanityFetch({
    query: WHITEPAPER_SLUGS_QUERY,
    perspective: 'published',
    stega: false,
  })

  return (data as {slug: string}[]).map(({slug}) => slug)
}
