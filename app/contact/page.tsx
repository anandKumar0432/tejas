import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Clock, Globe, Mail, Phone, ShieldCheck, Users } from 'lucide-react';
import ContactForm from '@/components/contact/ContactForm';
import SocialLinks from '@/components/SocialLinks';
import {
  BRAND_COFOUNDER,
  BRAND_COFOUNDER_ROLE,
  BRAND_DOMAIN,
  BRAND_FOUNDER,
  BRAND_INFO_EMAIL,
  BRAND_LOGO_PATH,
  BRAND_PHONE_PRIMARY,
  BRAND_PHONE_SECONDARY,
  BRAND_SUPPORT_EMAIL,
  BRAND_UDYAM_NO,
  SITE_URL,
  buildBreadcrumbJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact & Consultation | Tejas Fort Tech',
  description:
    'Contact Tejas Fort Tech (info.tejasforttech@gmail.com | +91 7070480432) for business software, AI automation, websites, or school AI & robotics labs.',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact Tejas Fort Tech | Software & School Robotics Inquiries',
    description:
      'Discuss your business software, website, AI automation, or school AI & robotics lab setup with Anand Kumar, Raushan Raj, and our engineering team.',
    url: `${SITE_URL}/contact`,
    type: 'website',
  },
};

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact & Consultation', path: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Details Column */}
            <div className="lg:col-span-5">
              <div className="h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-3 flex items-center justify-center">
                <Image
                  src={BRAND_LOGO_PATH}
                  alt="Tejas Fort Tech Logo"
                  width={256}
                  height={256}
                  quality={100}
                  priority
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>

              <p className="mt-6 text-sm font-medium text-[#c6410e]">
                Speak with Our Team
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111] text-balance">
                Start a project or schedule a school lab walkthrough.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-neutral-600">
                Share a few details about your business workflow or school campus. You will receive a clear architecture plan, timeline, and transparent quote, never generic sales decks.
              </p>

              <div className="mt-8 space-y-5 pt-8 border-t border-neutral-200 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[#c6410e] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#111111]">
                      Direct Phone &amp; WhatsApp
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-neutral-700 tabular-nums">
                      <a
                        href="tel:+917070480432"
                        className="hover:text-[#c6410e] transition-colors font-medium"
                      >
                        {BRAND_PHONE_PRIMARY}
                      </a>
                      <span aria-hidden="true" className="text-neutral-300">
                        ·
                      </span>
                      <a
                        href="tel:+917563007519"
                        className="hover:text-[#c6410e] transition-colors font-medium"
                      >
                        {BRAND_PHONE_SECONDARY}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#c6410e] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#111111]">Email Desks</p>
                    <div className="mt-1 space-y-1">
                      <p>
                        <span className="text-neutral-500">General Inquiries: </span>
                        <a
                          href={`mailto:${BRAND_INFO_EMAIL}`}
                          className="text-neutral-800 hover:text-[#c6410e] transition-colors font-medium break-all"
                        >
                          {BRAND_INFO_EMAIL}
                        </a>
                      </p>
                      <p>
                        <span className="text-neutral-500">Client Support: </span>
                        <a
                          href={`mailto:${BRAND_SUPPORT_EMAIL}`}
                          className="text-neutral-800 hover:text-[#c6410e] transition-colors font-medium break-all"
                        >
                          {BRAND_SUPPORT_EMAIL}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-4 w-4 text-[#c6410e] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#111111]">
                      MSME Registered Enterprise
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-neutral-700">
                      Udyam Registration No: {BRAND_UDYAM_NO}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="h-4 w-4 text-[#c6410e] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#111111]">Leadership</p>
                    <p className="mt-0.5 text-neutral-600">
                      Founder: <span className="font-medium text-[#111111]">{BRAND_FOUNDER}</span> · {BRAND_COFOUNDER_ROLE}:{' '}
                      <span className="font-medium text-[#111111]">{BRAND_COFOUNDER}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#c6410e] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#111111]">Response SLA</p>
                    <p className="text-neutral-600">
                      15+ projects delivered · Discovery calls scheduled within 24 hours.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="h-4 w-4 text-[#c6410e] mt-1 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#111111]">Official Website</p>
                    <p className="text-neutral-600">{BRAND_DOMAIN}</p>
                  </div>
                </div>

                <div className="pt-2">
                  <p className="font-semibold text-[#111111] mb-3">
                    Connect on Social Media
                  </p>
                  <SocialLinks variant="light" showLabels />
                </div>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-3xl bg-[#f5f5f6] border border-neutral-200 p-8 text-sm text-neutral-500">
                    Loading consultation form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
      </main>
    </>
  );
}
