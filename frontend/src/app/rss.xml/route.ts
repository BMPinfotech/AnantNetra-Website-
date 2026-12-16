import {NextResponse} from 'next/server'

import {site} from '@/lib/site'
import {client} from '@/sanity/lib/client'
import {RSS_QUERY} from '@/sanity/lib/queries'
import type {SanityPostSummaryRaw} from '@/sanity/types'

export const revalidate = 60

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

export async function GET() {
  const posts = await client.fetch<SanityPostSummaryRaw[]>(
    RSS_QUERY,
    {},
    {
      next: {
        revalidate: 60,
        tags: ['post'],
      },
    },
  )

  const items = posts
    .map((post) => {
      const url = `${site.url}/blog/${post.slug}`
      return `
        <item>
          <title>${escapeXml(post.title)}</title>
          <link>${escapeXml(url)}</link>
          <guid isPermaLink="true">${escapeXml(url)}</guid>
          <description>${escapeXml(post.excerpt)}</description>
          <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
          <author>${escapeXml(post.author.name)}</author>
          <category>${escapeXml(post.category.title)}</category>
        </item>`
    })
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0">
      <channel>
        <title>${escapeXml(site.name)} Blog</title>
        <link>${escapeXml(`${site.url}/blog`)}</link>
        <description>${escapeXml(site.description)}</description>
        <language>en-IN</language>
        ${items}
      </channel>
    </rss>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=60, s-maxage=60',
    },
  })
}
