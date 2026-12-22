import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import SolutionsExplorer from '@/components/solutions/SolutionsExplorer';
import AiWorkflowShowcase from '@/components/home/AiWorkflowShowcase';
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildSoftwareServiceJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Software, AI Automation & Website Solutions',
  description:
    'Explore Tejas Fort Tech core modules: custom websites, 24/7 AI receptionists, and business operations software engineered on Next.js, TypeScript, and PostgreSQL.',
  alternates: {
    canonical: `${SITE_URL}/solutions`,
  },
  openGraph: {
    title: 'Software, AI Automation & Website Solutions | Tejas Fort Tech',
    description:
      'Three core modules built for reliable business operations, search speed, and practical AI automation.',
    url: `${SITE_URL}/solutions`,
    type: 'website',
  },
};

export default function SolutionsPage() {
  const softwareJsonLd = buildSoftwareServiceJsonLd();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Solutions & Tech Stack', path: '/solutions' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="bg-white rounded-b-[2rem] md:rounded-b-[2.75rem] overflow-x-hidden">
        <SiteHeader />

        <main>
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-16">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#c6410e]">
                Three Core Software Modules
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111] text-balance">
                Websites, AI agents, and custom operations software built as one system.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-neutral-600">
                With 15+ production projects delivered, we engineer reliable software tailored to how your team actually works.
              </p>
            </div>

            <div className="mt-10">
              <Suspense
                fallback={
                  <div className="rounded-3xl bg-[#f5f5f6] p-8 text-sm text-neutral-500">
                    Loading software modules...
                  </div>
                }
              >
                <SolutionsExplorer />
              </Suspense>
            </div>
          </section>

          <AiWorkflowShowcase />

          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
            <div className="rounded-3xl bg-[#111111] text-white px-6 py-10 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  See how these modules adapt to your industry.
                </h2>
                <p className="mt-2 text-sm sm:text-base text-neutral-300">
                  Browse tailored software blueprints for clinics, hotels, cafes, studios, and retail.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/industries"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#111111] hover:bg-neutral-200 transition-colors whitespace-nowrap"
                >
                  <span>Explore Industries</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c6410e] px-6 py-3 text-sm font-medium text-white hover:bg-[#a6350a] transition-colors whitespace-nowrap"
                >
                  <span>Book Consultation</span>
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>

      <SiteFooter />
    </>
  );
}
