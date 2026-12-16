import {createImageUrlBuilder, type SanityImageSource} from '@sanity/image-url'

import {client} from './client'

const builder = createImageUrlBuilder(client)

export function urlForImage(source: SanityImageSource) {
  return builder.image(source).auto('format').fit('max')
}

export function resolveImageUrl(
  source: SanityImageSource | null | undefined,
  fallback = '/images/brand/logo.webp',
) {
  if (
    !source ||
    typeof source !== 'object' ||
    !('asset' in source) ||
    !source.asset ||
    typeof source.asset !== 'object' ||
    !('_ref' in source.asset) ||
    typeof source.asset._ref !== 'string'
  ) {
    return fallback
  }

  return urlForImage(source).url()
}
