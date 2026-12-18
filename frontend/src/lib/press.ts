import {sanityFetch} from '@/sanity/lib/live'
import {
  PRESS_RELEASE_QUERY,
  PRESS_RELEASES_QUERY,
  PRESS_RELEASE_SLUGS_QUERY,
} from '@/sanity/lib/queries'
import type {PortableTextBlock} from '@portabletext/types'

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
  body: PortableTextBlock[];
}

type PressReleaseDocument = PressReleaseEntry & {
  slug: string
}

export async function getAllPressReleases(): Promise<PressRelease[]> {
  const {data} = await sanityFetch({
    query: PRESS_RELEASES_QUERY,
    perspective: 'published',
    stega: false,
  })

  return (data as PressReleaseDocument[]).map(({slug, ...entry}) => ({
    slug,
    entry: {...entry, published: true},
  }))
}

export async function getPressReleaseSlugs() {
  const {data} = await sanityFetch({
    query: PRESS_RELEASE_SLUGS_QUERY,
    perspective: 'published',
    stega: false,
  })

  return (data as {slug: string}[]).map(({slug}) => slug)
}

export async function getPressReleaseBySlug(
  slug: string,
): Promise<PressReleaseWithBody | undefined> {
  const {data} = await sanityFetch({
    query: PRESS_RELEASE_QUERY,
    params: {slug},
    perspective: 'published',
    stega: false,
  })

  if (!data) return undefined

  return {...data, published: true} as PressReleaseWithBody
}
