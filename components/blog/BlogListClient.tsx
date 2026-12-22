'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import type { BlogCategory, BlogPost } from '@/lib/blog-data';
import { cn } from '@/lib/utils';

const CATEGORIES: Array<'All Articles' | BlogCategory> = [
  'All Articles',
  'AI Automation',
  'Business Software',
  'Website Engineering',
  'School Robotics',
];

export default function BlogListClient({ posts }: { posts: BlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All Articles' | BlogCategory
  >('All Articles');
  const [query, setQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch =
        selectedCategory === 'All Articles' ||
        post.category === selectedCategory;
      const textMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.keywords.some((kw) => kw.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [posts, selectedCategory, query]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-neutral-200">
        <div
          role="tablist"
          aria-label="Filter blog articles by topic"
          className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#f5f5f6] border border-neutral-200/80"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'min-h-10 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0',
                  active
                    ? 'bg-white text-[#111111] shadow-xs'
                    : 'text-neutral-600 hover:text-[#111111]'
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="search"
            suppressHydrationWarning
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="w-full h-11 rounded-full border border-neutral-200 bg-[#f5f5f6] pl-10 pr-4 text-sm text-[#111111] placeholder:text-neutral-500 focus:border-[#c6410e] focus:bg-white focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Article Grid */}
      {filteredPosts.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-neutral-300 bg-[#f5f5f6] py-12 px-6 text-center">
          <p className="text-sm font-medium text-[#111111]">
            No articles matched your filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All Articles');
              setQuery('');
            }}
            className="mt-4 inline-flex items-center justify-center rounded-full bg-[#111111] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#c6410e] transition-colors"
          >
            Show All Articles
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-neutral-300"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                  <span className="font-semibold text-[#c6410e]">
                    {post.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.publishedAt}>{post.displayDate}</time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>

                <h2 className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111111] group-hover:text-[#c6410e] transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">
                  {post.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-neutral-200/80 flex items-center justify-between gap-4">
                <span className="text-xs text-neutral-600">
                  By <span className="font-medium text-[#111111]">{post.author}</span>
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#c6410e] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
