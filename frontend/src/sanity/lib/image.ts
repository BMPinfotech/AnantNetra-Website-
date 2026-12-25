import {createImageUrlBuilder, type SanityImageSource} from '@sanity/image-url'

import {client} from './client'

const builder = createImageUrlBuilder(client)

export function urlForImage(source: SanityImageSource) {
  return builder.image(source).auto('format').fit('max')
}

export function resolveImageUrl(
  source: SanityImageSource | null | undefined,
  fallback = '/favicon.png',
) {
  if (!source || typeof source !== 'object') {
    return fallback
  }

  if (
    'asset' in source &&
    source.asset &&
    typeof source.asset === 'object' &&
    (('_ref' in source.asset && typeof source.asset._ref === 'string') ||
      ('_id' in source.asset && typeof source.asset._id === 'string') ||
      ('url' in source.asset && typeof source.asset.url === 'string'))
  ) {
    return urlForImage(source).url()
  }

  return fallback
}
