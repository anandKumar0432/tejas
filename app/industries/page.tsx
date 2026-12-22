import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import IndustryShowcase from '@/components/home/IndustryShowcase';
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildSoftwareServiceJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Industries We Serve | Clinics, Hotels, Cafes & Studios',
  description:
    'Explore custom website, AI booking, and management software blueprints built by Tejas Fort Tech for healthcare clinics, boutique hotels, cafes, photography studios, and retail.',
  alternates: {
    canonical: `${SITE_URL}/industries`,
  },
  openGraph: {
    title: 'Industries Served | Tejas Fort Tech Software Blueprints',
    description:
      'Industry-specific software, websites, and AI receptionists tailored for healthcare, hospitality, dining, photography, and local commerce.',
    url: `${SITE_URL}/industries`,
    type: 'website',
  },
};

export default function IndustriesPage() {
  const softwareJsonLd = buildSoftwareServiceJsonLd();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Industries Served', path: '/industries' },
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
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-6 sm:pt-16">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#c6410e]">
                Domain Specific Blueprints
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111] text-balance">
                Purpose-built software for real world businesses.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-neutral-600">
                Inspect how our website storefronts, AI assistants, and operations dashboards work together across clinics, hotels, cafes, photography studios, wellness centers, and retail stores.
              </p>
            </div>
          </section>

          <IndustryShowcase />

          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
            <div className="rounded-3xl bg-[#111111] text-white px-6 py-10 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Do not see your exact industry listed?
                </h2>
                <p className="mt-2 text-sm sm:text-base text-neutral-300">
                  Every business has unique operations. Share your workflow and we will scope a custom build.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c6410e] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#a6350a] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Request Custom Scope</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </main>
      </div>

      <SiteFooter />
    </>
  );
}
