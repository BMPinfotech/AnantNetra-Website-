import type {PortableTextBlock} from '@portabletext/types'
import type {PortableTextComponents} from '@portabletext/react'
import {PortableText} from 'next-sanity'

import {resolveImageUrl} from '@/sanity/lib/image'
import {BlogImage} from './BlogImage'

const createComponents = (fallbackImageAlt: string): PortableTextComponents => ({
  block: {
    normal: ({children}) => (
      <p className="mt-5 text-base leading-8 text-brand-muted">{children}</p>
    ),
    h1: ({children}) => (
      <h1 className="mt-12 font-heading text-4xl font-bold">{children}</h1>
    ),
    h2: ({children}) => (
      <h2 className="mt-10 font-heading text-3xl font-semibold">{children}</h2>
    ),
    h3: ({children}) => (
      <h3 className="mt-8 font-heading text-2xl font-semibold">{children}</h3>
    ),
    h4: ({children}) => (
      <h4 className="mt-7 font-heading text-xl font-semibold">{children}</h4>
    ),
    blockquote: ({children}) => (
      <blockquote className="mt-7 border-l-4 border-brand-accent pl-5 text-lg italic text-brand-text">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({children}) => (
      <ul className="mt-5 list-disc space-y-2 pl-6 text-brand-muted">{children}</ul>
    ),
    number: ({children}) => (
      <ol className="mt-5 list-decimal space-y-2 pl-6 text-brand-muted">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({children}) => <li className="leading-8">{children}</li>,
    number: ({children}) => <li className="leading-8">{children}</li>,
  },
  marks: {
    strong: ({children}) => <strong className="text-brand-text">{children}</strong>,
    em: ({children}) => <em>{children}</em>,
    code: ({children}) => (
      <code className="rounded bg-brand-surface px-1.5 py-1 text-sm text-brand-accent">
        {children}
      </code>
    ),
    link: ({children, value}) => (
      <a
        href={value?.href}
        target={value?.href?.startsWith('http') ? '_blank' : undefined}
        rel={value?.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
        className="text-brand-accent underline decoration-brand-accent/40 underline-offset-4"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({value}) => {
      const imageUrl = resolveImageUrl(value, '')
      if (!imageUrl) return null
      return (
        <figure className="my-9">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line-dark bg-brand-surface/40">
            <BlogImage
              src={imageUrl}
              alt={value.alt || value.caption || fallbackImageAlt}
              fallbackAlt={fallbackImageAlt}
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
          {value.caption ? (
            <figcaption className="mt-3 text-center text-sm text-brand-muted">
              {value.caption}
            </figcaption>
          ) : null}
        </figure>
      )
    },
    code: ({value}) => (
      <figure className="my-8 overflow-hidden rounded-2xl border border-line-dark bg-brand-surface">
        {value.filename ? (
          <figcaption className="border-b border-line-dark px-4 py-2 text-xs text-brand-muted">
            {value.filename}
          </figcaption>
        ) : null}
        <pre className="overflow-x-auto p-5 text-sm leading-7 text-brand-text">
          <code>{value.code}</code>
        </pre>
      </figure>
    ),
  },
})

export function BlogContent({
  value,
  title,
}: {
  value: PortableTextBlock[];
  title: string;
}) {
  return <PortableText value={value} components={createComponents(title)} />
}
