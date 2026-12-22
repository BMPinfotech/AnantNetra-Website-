"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  Search,
  X,
} from "lucide-react";

import { MotionReveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";
import type { BlogPostSummary } from "@/sanity/types";
import { BlogImage } from "./BlogImage";

const ARTICLES_PER_PAGE = 6;

type BlogPageProps = {
  posts: BlogPostSummary[];
  categories: string[];
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
  }).format(new Date(value));
}

export function BlogPage({ posts, categories }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(ARTICLES_PER_PAGE);
  const [email, setEmail] = useState("");
  const [newsletterState, setNewsletterState] = useState<
    "idle" | "success" | "error"
  >("idle");
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const featured = posts.find((article) => article.featured);
  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((article) => {
      const matchesCategory =
        activeCategory === "All" ||
        article.category.title === activeCategory;
      const searchableText = [
        article.title,
        article.excerpt,
        article.category.title,
        article.author.name,
        ...article.tags,
      ]
        .join(" ")
        .toLowerCase();
      return (
        matchesCategory &&
        (!normalizedQuery || searchableText.includes(normalizedQuery))
      );
    });
  }, [activeCategory, posts, query]);

  const visibleArticles = filteredArticles.slice(0, visibleCount);
  const hasMore = visibleCount < filteredArticles.length;

  useEffect(() => {
    if (!hasMore) return;
    const target = loadMoreRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisibleCount((count) =>
            Math.min(count + ARTICLES_PER_PAGE, filteredArticles.length),
          );
        }
      },
      { rootMargin: "320px 0px" },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, visibleCount, filteredArticles.length]);

  function selectCategory(category: string) {
    setActiveCategory(category);
    setVisibleCount(ARTICLES_PER_PAGE);
  }

  function clearSearch() {
    setQuery("");
    setVisibleCount(ARTICLES_PER_PAGE);
  }

  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setNewsletterState(isValid ? "success" : "error");
    if (isValid) setEmail("");
  }

  return (
    <div className="relative overflow-x-clip bg-black text-brand-text">
      <div
        aria-hidden="true"
        className="brand-grid-pattern pointer-events-none absolute inset-0 opacity-[0.12]"
      />

      <section className="relative overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-20">
        <div
          aria-hidden="true"
          className="brand-glow pointer-events-none absolute inset-x-0 top-0 h-[32rem]"
        />
        <div className="brand-container relative">
          <MotionReveal className="mx-auto max-w-4xl text-center">
            <p className="brand-eyebrow text-brand-accent">ANANTNETRA JOURNAL</p>
            <h1 className="mt-4 font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Explore Our Latest{" "}
              <span className="brand-text-gradient">Insights</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
              Practical perspectives on artificial intelligence, cybersecurity,
              engineering and the technology trends shaping modern businesses.
            </p>
          </MotionReveal>

          <MotionReveal delay={0.12} className="mx-auto mt-9 max-w-2xl">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-muted"
              />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setVisibleCount(ARTICLES_PER_PAGE);
                }}
                placeholder="Search articles, topics or keywords..."
                className="h-14 w-full rounded-2xl border border-line-dark bg-brand-surface/80 pl-12 pr-12 text-sm text-brand-text shadow-xl shadow-black/20 outline-none transition focus:border-brand-accent/70 focus:ring-2 focus:ring-brand-accent/20"
              />
              {query ? (
                <button
                  type="button"
                  onClick={clearSearch}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-2 text-brand-muted transition hover:bg-white/10 hover:text-brand-text"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </MotionReveal>
        </div>
      </section>

      {featured ? (
        <section className="brand-container relative pb-16 sm:pb-20">
          <MotionReveal>
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-[2rem] border border-line-dark bg-black p-3 shadow-2xl shadow-black/25 transition duration-300 hover:border-brand-accent/45 hover:shadow-brand-accent/10 sm:p-4 lg:grid-cols-[1.08fr_0.92fr]"
            >
              <div className="relative isolate flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-[1.45rem] bg-brand-surface/40 lg:self-center">
                <BlogImage
                  src={featured.imageUrl}
                  alt={featured.imageAlt}
                  fallbackAlt={featured.title}
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  imageClassName="transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col justify-center px-3 py-7 sm:px-6 sm:py-9 lg:px-10 lg:py-12">
                <span className="w-fit rounded-full border border-brand-accent/35 bg-brand-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-accent">
                  Featured · {featured.category.title}
                </span>
                <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 leading-relaxed text-brand-muted">
                  {featured.excerpt}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-brand-muted">
                  <span>{featured.author.name}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    <time dateTime={featured.publishedAt}>
                      {formatDate(featured.publishedAt)}
                    </time>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                    {featured.readTime}
                  </span>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-accent">
                  Read featured article
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </MotionReveal>
        </section>
      ) : null}

      <section className="brand-container relative pb-20 sm:pb-28">
        <div className="flex flex-col gap-6 border-b border-line-dark pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="brand-eyebrow text-brand-lavender">
              EXPLORE THE JOURNAL
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Latest articles
            </h2>
          </div>
          <p className="text-sm text-brand-muted">
            {filteredArticles.length}{" "}
            {filteredArticles.length === 1 ? "article" : "articles"} found
          </p>
        </div>

        <div
          aria-label="Article categories"
          className="-mx-1 mt-7 flex gap-2 overflow-x-auto px-1 pb-3"
        >
          {["All", ...categories].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => selectCategory(category)}
              aria-pressed={activeCategory === category}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition",
                activeCategory === category
                  ? "border-brand-accent bg-brand-accent text-brand-ink"
                  : "border-line-dark bg-brand-surface/50 text-brand-muted hover:border-brand-lavender/50 hover:text-brand-text",
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {visibleArticles.length ? (
          <div
            key={`${activeCategory}-${query}`}
            className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
          >
            {visibleArticles.map((article, index) => (
              <MotionReveal
                key={article.slug}
                once
                y={18}
                delay={Math.min((index % ARTICLES_PER_PAGE) * 0.05, 0.25)}
                className="h-full"
              >
                <Link
                  href={`/blog/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line-dark bg-black shadow-lg shadow-black/15 transition duration-300 hover:-translate-y-1 hover:border-brand-lavender/45 hover:shadow-xl hover:shadow-black/25"
                >
                  <div className="relative isolate aspect-[16/9] w-full shrink-0 overflow-hidden rounded-t-3xl bg-brand-surface/40">
                    <BlogImage
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      fallbackAlt={article.title}
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      imageClassName="transition duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="pointer-events-none absolute left-4 top-4 z-10 rounded-full border border-white/15 bg-brand-ink/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-text backdrop-blur-md">
                      {article.category.title}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-heading text-lg font-semibold leading-snug transition-colors group-hover:text-brand-accent">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                      {article.excerpt}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-xs text-brand-muted">
                      <time dateTime={article.publishedAt}>
                        {formatDate(article.publishedAt)}
                      </time>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-brand-accent">
                        Read more
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              </MotionReveal>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-line-dark bg-black px-6 py-12 text-center">
            <h3 className="font-heading text-xl font-semibold">
              No articles found
            </h3>
            <p className="mt-2 text-sm text-brand-muted">
              Try a different keyword or browse another category.
            </p>
            <button
              type="button"
              onClick={() => {
                clearSearch();
                selectCategory("All");
              }}
              className="mt-5 rounded-full border border-brand-accent/50 px-5 py-2 text-sm font-semibold text-brand-accent transition hover:bg-brand-accent hover:text-brand-ink"
            >
              Reset filters
            </button>
          </div>
        )}

        {hasMore ? (
          <div
            ref={loadMoreRef}
            aria-hidden="true"
            className="mt-6 h-4 w-full"
          />
        ) : null}
      </section>

      <section className="brand-container relative pb-20 sm:pb-28">
        <MotionReveal className="relative overflow-hidden rounded-[2rem] border border-brand-lavender/25 bg-black px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-accent/10 blur-3xl"
          />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="brand-eyebrow text-brand-accent">STAY CURIOUS</p>
              <h2 className="mt-3 max-w-xl font-heading text-3xl font-bold sm:text-4xl">
                Insights worth opening, delivered monthly.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-brand-muted sm:text-base">
                Thoughtful articles on AI, security and engineering—without the
                noise.
              </p>
            </div>
            <form onSubmit={handleNewsletterSubmit} noValidate>
              <label htmlFor="blog-newsletter" className="sr-only">
                Email address
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="blog-newsletter"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setNewsletterState("idle");
                  }}
                  placeholder="you@example.com"
                  aria-describedby="newsletter-feedback"
                  className="h-12 min-w-0 flex-1 rounded-xl border border-line-dark bg-brand-ink/55 px-4 text-sm text-brand-text outline-none transition focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20"
                />
                <button
                  type="submit"
                  className="h-12 rounded-xl bg-brand-accent px-5 text-sm font-semibold text-brand-ink transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  Subscribe
                </button>
              </div>
              <p
                id="newsletter-feedback"
                aria-live="polite"
                className={cn(
                  "mt-3 min-h-5 text-xs",
                  newsletterState === "success"
                    ? "text-green-400"
                    : newsletterState === "error"
                      ? "text-red-400"
                      : "text-brand-muted",
                )}
              >
                {newsletterState === "success" ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    You’re on the list. Thank you!
                  </span>
                ) : newsletterState === "error" ? (
                  "Enter a valid email address."
                ) : (
                  "No spam. Unsubscribe anytime."
                )}
              </p>
            </form>
          </div>
        </MotionReveal>
      </section>
    </div>
  );
}
