import type {Metadata} from 'next'
import Image from 'next/image'
import Link from 'next/link'
import {notFound} from 'next/navigation'
import {ArrowLeft, CalendarDays, Clock3, Share2} from 'lucide-react'

import {createBreadcrumbList, JsonLd} from '@/components/seo/JsonLd'
import {site} from '@/lib/site'
import {resolveImageUrl} from '@/sanity/lib/image'
import {
  getPostBySlug,
  getPostSlugs,
  getRelatedPosts,
} from '@/sanity/lib/posts'
import {BlogContent} from '../components/BlogContent'
import {BlogImage} from '../components/BlogImage'

type ArticlePageProps = {
  params: Promise<{slug: string}>
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'long',
  }).format(new Date(value))
}

export const revalidate = 60

export async function generateStaticParams() {
  return getPostSlugs()
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const {slug} = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: 'Article Not Found',
      description: 'The requested article could not be found.',
      robots: {index: false, follow: false},
    }
  }

  const siteBase = site.url.replace(/\/+$/, '')
  const url = post.canonicalUrl || `${siteBase}/blog/${post.slug}`
  const title = post.seoTitle || post.title
  const description = post.seoDescription || post.excerpt
  const imageUrl = resolveImageUrl(post.socialSharingImage || post.mainImage)
  const keywords = [
    ...(post.tags ?? []),
    post.category.title,
    site.shortName,
    site.legalName,
  ]

  return {
    title,
    description,
    keywords,
    alternates: {canonical: url},
    authors: [{name: post.author.name}],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      images: [{url: imageUrl, alt: post.mainImage?.alt || post.title}],
      locale: 'en_IN',
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      site: '@anantnetra_tech',
      creator: '@anantnetra_tech',
      images: [imageUrl],
    },
  }
}

export default async function ArticlePage({params}: ArticlePageProps) {
  const {slug} = await params
  const post = await getPostBySlug(slug)

  if (!post) notFound()

  const relatedPosts = await getRelatedPosts({
    slug: post.slug,
    categoryId: post.category._id,
    tags: post.tags ?? [],
  })
  const tags = post.tags ?? []
  const articleUrl = post.canonicalUrl || `${site.url}/blog/${post.slug}`
  const imageUrl = resolveImageUrl(post.mainImage)
  const authorImageUrl = post.author.image
    ? resolveImageUrl(post.author.image)
    : null
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.seoDescription || post.excerpt,
        image: imageUrl,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        articleSection: post.category.title,
        keywords: tags,
        mainEntityOfPage: articleUrl,
        author: {
          '@type': 'Person',
          name: post.author.name,
          description: post.author.bio,
        },
        publisher: {
          '@type': 'Organization',
          name: site.legalName,
          url: site.url,
          logo: {
            '@type': 'ImageObject',
            url: `${site.url.replace(/\/+$/, '')}/favicon.png`,
          },
        },
      },
      createBreadcrumbList([
        {name: 'Home', url: new URL('/', site.url).toString()},
        {name: 'Blog', url: new URL('/blog', site.url).toString()},
        {name: post.title, url: articleUrl},
      ]),
    ],
  }

  return (
    <article className="relative overflow-x-clip bg-brand-ink text-brand-text">
      <JsonLd data={jsonLd} />
      <div
        aria-hidden="true"
        className="brand-grid-pattern pointer-events-none absolute inset-0 opacity-[0.1]"
      />
      <div className="brand-container relative pb-20 pt-28 sm:pt-32">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-muted transition hover:text-brand-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all articles
        </Link>

        <header className="mx-auto mt-10 max-w-4xl text-center">
          <span className="rounded-full border border-brand-accent/35 bg-brand-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
            {post.category.title}
          </span>
          <h1 className="mt-5 font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {post.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
            {post.excerpt}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-brand-muted">
            <span>{post.author.name}</span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              <time dateTime={post.publishedAt}>
                {formatDate(post.publishedAt)}
              </time>
            </span>
            {post.readTime ? (
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-4 w-4" aria-hidden="true" />
                {post.readTime}
              </span>
            ) : null}
          </div>
          {post.updatedAt !== post.publishedAt ? (
            <p className="mt-3 text-xs text-brand-muted">
              Updated {formatDate(post.updatedAt)}
            </p>
          ) : null}
        </header>

        <div className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-[2rem] border border-line-dark bg-brand-surface/40 shadow-2xl shadow-black/30">
          <BlogImage
            src={imageUrl}
            alt={post.mainImage?.alt || post.title}
            fallbackAlt={post.title}
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
          />
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <BlogContent value={post.body} title={post.title} />

          {tags.length ? (
            <div className="mt-10 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line-dark px-3 py-1 text-xs text-brand-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <section className="mt-10 flex gap-5 rounded-3xl border border-line-dark bg-brand-surface/50 p-6">
            {authorImageUrl ? (
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full">
                <Image
                  src={authorImageUrl}
                  alt={post.author.image?.alt || post.author.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
            ) : null}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
                About the author
              </p>
              <h2 className="mt-2 font-heading text-xl font-semibold">
                {post.author.name}
              </h2>
              {post.author.designation ? (
                <p className="mt-1 text-sm text-brand-muted">
                  {post.author.designation}
                </p>
              ) : null}
              {post.author.bio ? (
                <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                  {post.author.bio}
                </p>
              ) : null}
            </div>
          </section>

          <div className="mt-10 flex flex-wrap items-center gap-3 border-y border-line-dark py-5">
            <Share2 className="h-4 w-4 text-brand-accent" aria-hidden="true" />
            <span className="text-sm font-semibold">Share article</span>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-brand-muted hover:text-brand-accent"
            >
              LinkedIn
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-brand-muted hover:text-brand-accent"
            >
              X
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-brand-muted hover:text-brand-accent"
            >
              Facebook
            </a>
          </div>

          {relatedPosts.length ? (
            <section className="mt-14">
              <h2 className="font-heading text-2xl font-semibold">
                Related articles
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {relatedPosts.map((related) => (
                  <Link
                    key={related._id}
                    href={`/blog/${related.slug}`}
                    className="group rounded-2xl border border-line-dark bg-brand-surface/50 p-5 transition hover:border-brand-accent/50"
                  >
                    <span className="text-xs uppercase tracking-wider text-brand-accent">
                      {related.category.title}
                    </span>
                    <h3 className="mt-3 font-heading text-lg font-semibold group-hover:text-brand-accent">
                      {related.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                      {related.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-14 rounded-3xl border border-line-dark bg-brand-surface/70 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-accent">
              Continue exploring
            </p>
            <h2 className="mt-3 font-heading text-2xl font-semibold">
              Build what&apos;s next with AnantNetra.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted">
              Talk to our team about AI, cybersecurity and engineering strategy.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-accent transition hover:gap-3"
            >
              Start a conversation
              <ArrowLeft className="h-4 w-4 rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
