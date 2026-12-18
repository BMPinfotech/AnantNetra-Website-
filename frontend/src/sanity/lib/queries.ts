export const BLOGS_QUERY = `
  *[_type == "post" && !(_id in path("drafts.**"))] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    "category": category->{_id, title, "slug": slug.current},
    "author": author->{name, designation, image, bio},
    publishedAt,
    "updatedAt": _updatedAt,
    readTime,
    mainImage,
    featured,
    "tags": coalesce(tags, keywords, [])
  }
`

export const POST_QUERY = `
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    "category": category->{_id, title, "slug": slug.current},
    "author": author->{name, designation, image, bio},
    publishedAt,
    "updatedAt": _updatedAt,
    readTime,
    mainImage,
    body,
    featured,
    "tags": coalesce(tags, keywords, []),
    seoTitle,
    seoDescription,
    canonicalUrl,
    socialSharingImage
  }
`

export const POST_SLUGS_QUERY = `
  *[_type == "post" && !(_id in path("drafts.**")) && defined(slug.current)] {
    "slug": slug.current,
    publishedAt,
    "updatedAt": _updatedAt
  }
`

export const CATEGORIES_QUERY = `
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    "slug": slug.current
  }
`

export const RELATED_POSTS_QUERY = `
  *[
    _type == "post"
    && !(_id in path("drafts.**"))
    && slug.current != $slug
    && (
      category._ref == $categoryId
      || count(tags[@ in $tags]) > 0
    )
  ] | order(publishedAt desc)[0...3] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    "category": category->{_id, title, "slug": slug.current},
    "author": author->{name, designation, image, bio},
    publishedAt,
    "updatedAt": _updatedAt,
    readTime,
    mainImage,
    featured,
    "tags": coalesce(tags, keywords, [])
  }
`

export const RSS_QUERY = `
  *[_type == "post" && !(_id in path("drafts.**"))] | order(publishedAt desc)[0...50] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    "category": category->{_id, title, "slug": slug.current},
    "author": author->{name, designation, image, bio},
    publishedAt,
    "updatedAt": _updatedAt,
    readTime,
    mainImage,
    featured,
    "tags": coalesce(tags, keywords, [])
  }
`

export const PRESS_RELEASES_QUERY = `
  *[_type == "pressRelease" && published == true && defined(slug.current)]
    | order(date desc) {
      _id,
      title,
      "slug": slug.current,
      summary,
      category,
      date
    }
`

export const PRESS_RELEASE_QUERY = `
  *[_type == "pressRelease" && published == true && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    summary,
    category,
    date,
    body
  }
`

export const PRESS_RELEASE_SLUGS_QUERY = `
  *[_type == "pressRelease" && published == true && defined(slug.current)] {
    "slug": slug.current
  }
`

export const KNOWLEDGE_BASE_ARTICLES_QUERY = `
  *[
    _type == "knowledgeBaseArticle"
    && published == true
    && defined(slug.current)
  ] | order(order asc, heading asc) {
    _id,
    heading,
    "slug": slug.current,
    category,
    updatedAt,
    readTime,
    description,
    keyTakeaways,
    sections[] {
      _key,
      title,
      body,
      tableHeaders,
      tableRows[]{_key, cells}
    }
  }
`

export const KNOWLEDGE_BASE_ARTICLE_QUERY = `
  *[
    _type == "knowledgeBaseArticle"
    && published == true
    && slug.current == $slug
  ][0] {
    _id,
    heading,
    "slug": slug.current,
    category,
    updatedAt,
    readTime,
    description,
    keyTakeaways,
    sections[] {
      _key,
      title,
      body,
      tableHeaders,
      tableRows[]{_key, cells}
    }
  }
`

export const KNOWLEDGE_BASE_ARTICLE_SLUGS_QUERY = `
  *[
    _type == "knowledgeBaseArticle"
    && published == true
    && defined(slug.current)
  ] {
    "slug": slug.current
  }
`

export const WHITEPAPERS_QUERY = `
  *[_type == "whitepaper" && published == true && defined(slug.current)]
    | order(publishedAt desc) {
      _id,
      title,
      "slug": slug.current,
      category,
      summary,
      publishedAt,
      coverImage,
      "pdf": pdf.asset->url
    }
`

export const WHITEPAPER_QUERY = `
  *[_type == "whitepaper" && published == true && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    category,
    summary,
    publishedAt,
    coverImage,
    "pdf": pdf.asset->url
  }
`

export const WHITEPAPER_SLUGS_QUERY = `
  *[_type == "whitepaper" && published == true && defined(slug.current)] {
    "slug": slug.current
  }
`
