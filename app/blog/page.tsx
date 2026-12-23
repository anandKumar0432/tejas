import type { Metadata } from 'next';
import BlogListClient from '@/components/blog/BlogListClient';
import { BLOG_POSTS } from '@/lib/blog-data';
import { BRAND_NAME, SITE_URL, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Blog & Insights | AI, Business Software & School Robotics',
  description:
    'Practical guides on business AI automation, custom website SEO, operations software, and school AI & robotics labs from the Tejas Fort Tech team.',
  alternates: {
    canonical: `${SITE_URL}/blog`,
    types: {
      'application/rss+xml': `${SITE_URL}/blog/rss.xml`,
    },
  },
  openGraph: {
    title: 'Tejas Fort Tech Blog | AI, Web Software & Robotics Labs',
    description:
      'Articles and engineering guides from Anand Kumar, Raushan Raj, and the Tejas Fort Tech team.',
    url: `${SITE_URL}/blog`,
    type: 'website',
  },
};

export default function BlogIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blog & Insights', path: '/blog' },
  ]);

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${BRAND_NAME} Blog`,
    url: `${SITE_URL}/blog`,
    description:
      'Engineering notes, AI automation playbooks, and school robotics lab guides from Tejas Fort Tech.',
    publisher: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: SITE_URL,
    },
    blogPost: BLOG_POSTS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.publishedAt,
      url: `${SITE_URL}/blog/${post.slug}`,
      author: {
        '@type': 'Person',
        name: post.author,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="pb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#c6410e]">
                Insights &amp; Guides
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111] text-balance">
                Engineering notes on AI, business software, and school robotics.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-neutral-600">
                Practical playbooks written by our founders and engineers to help local businesses automate smarter and schools build lasting STEM labs.
              </p>
            </div>
          </div>

          <BlogListClient posts={BLOG_POSTS} />
      </main>
    </>
  );
}
