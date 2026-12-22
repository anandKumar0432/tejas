import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { BLOG_POSTS, getBlogPostBySlug } from '@/lib/blog-data';
import {
  BRAND_LOGO_PATH,
  BRAND_NAME,
  SITE_URL,
  buildBreadcrumbJsonLd,
} from '@/lib/seo';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return {
      title: 'Article Not Found',
    };
  }

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author }],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      authors: [post.author],
      section: post.category,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    notFound();
  }

  const articleUrl = `${SITE_URL}/blog/${post.slug}`;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    keywords: post.keywords.join(', '),
    author: {
      '@type': 'Person',
      name: post.author,
      jobTitle: post.authorRole,
    },
    publisher: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${BRAND_LOGO_PATH}`,
      },
    },
  };

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(
    0,
    2
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className="bg-white rounded-b-[2rem] md:rounded-b-[2.75rem] overflow-x-hidden">
        <SiteHeader />

        <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Articles</span>
          </Link>

          <article className="mt-8">
            <header className="pb-8 border-b border-neutral-200">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-neutral-500">
                <span className="font-semibold text-[#c6410e]">
                  {post.category}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.publishedAt}>{post.displayDate}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111111] leading-[1.12] text-balance">
                {post.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-neutral-600">
                {post.description}
              </p>

              <p className="mt-5 text-xs sm:text-sm text-neutral-600">
                Written by{' '}
                <span className="font-semibold text-[#111111]">{post.author}</span>{' '}
                <span className="text-neutral-400">({post.authorRole})</span>
              </p>
            </header>

            <div className="mt-8 space-y-10">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111111]">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-base leading-[1.75] text-neutral-700">
                    {section.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </article>

          {/* Contextual CTA */}
          <div className="mt-14 rounded-3xl bg-[#111111] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                {post.category === 'School Robotics'
                  ? 'Interested in setting up an AI & Robotics Lab?'
                  : 'Want to implement this for your business?'}
              </h2>
              <p className="mt-1.5 text-sm text-neutral-300">
                Talk directly with our engineering team at Tejas Fort Tech.
              </p>
            </div>
            <Link
              href={
                post.category === 'School Robotics'
                  ? '/contact?service=robotics-lab'
                  : '/contact'
              }
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c6410e] px-6 py-3 text-sm font-medium text-white hover:bg-[#a6350a] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Related Reading */}
          <div className="mt-14 pt-10 border-t border-neutral-200">
            <h2 className="font-display text-lg font-bold text-[#111111]">
              More from Tejas Fort Tech
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {relatedPosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}`}
                  className="rounded-2xl bg-[#f5f5f6] border border-neutral-200/80 p-5 hover:border-neutral-300 transition-colors"
                >
                  <p className="text-xs font-semibold text-[#c6410e]">
                    {item.category}
                  </p>
                  <p className="mt-1.5 font-display text-base font-bold text-[#111111]">
                    {item.title}
                  </p>
                  <p className="mt-2 text-xs text-neutral-500">
                    {item.displayDate} · {item.readTime}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </main>
      </div>

      <SiteFooter />
    </>
  );
}
