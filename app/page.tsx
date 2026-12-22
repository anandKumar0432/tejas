import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Bot,
  Camera,
  Code2,
  Coffee,
  HeartPulse,
  Hotel,
  LayoutDashboard,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import IndustryShowcase from '@/components/home/IndustryShowcase';
import AiWorkflowShowcase from '@/components/home/AiWorkflowShowcase';
import HomeFaqAccordion from '@/components/home/HomeFaqAccordion';
import { HOME_FAQS } from '@/lib/software-data';
import {
  BRAND_COFOUNDER,
  BRAND_FOUNDER,
  BRAND_LOGO_PATH,
  BRAND_UDYAM_NO,
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildSoftwareServiceJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Tejas Fort Tech | AI Automation, Business Software & Web Solutions',
  description:
    '15+ projects delivered. Custom AI assistants, websites, and operations software for healthcare clinics, hotels, cafes, photography studios, and businesses.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Tejas Fort Tech | AI Automation, Business Software & Web Solutions',
    description:
      '15+ production deployments: custom websites, 24/7 AI assistants, and operations software for clinics, hotels, cafes, and studios.',
    url: SITE_URL,
    type: 'website',
  },
};

const AI_HIGHLIGHT_PILLARS = [
  {
    icon: MessageSquareText,
    title: '24/7 WhatsApp & Web AI Agents',
    detail:
      'Answers patient, guest, and client questions immediately from your verified price list and schedule, booking slots while your staff focuses on service.',
  },
  {
    icon: Workflow,
    title: 'AI Lead Qualification & Quoting',
    detail:
      'Collects shoot dates, catering headcounts, or room preferences automatically and sends structured summaries straight to your team.',
  },
  {
    icon: Sparkles,
    title: 'Smart Triage & Automated Follow-Ups',
    detail:
      'Sends appointment reminders, check-in guides, and feedback requests with zero manual messaging or missed inquiries.',
  },
];

const TRUST_STANDARDS = [
  {
    index: '01',
    title: '15+ Production Projects Delivered',
    detail:
      'Proven software, AI workflows, and high-traffic websites shipped cleanly for clinics, hotels, cafes, studios, and local commerce.',
  },
  {
    index: '02',
    title: 'Built for Search & Speed',
    detail:
      'Server-rendered HTML, structured Schema.org data, and fast Core Web Vitals ensure customers discover your business on Google.',
  },
  {
    index: '03',
    title: 'Practical AI Without Hallucinations',
    detail:
      'AI booking and inquiry assistants respond strictly from your verified service catalog, pricing table, and live slot availability.',
  },
  {
    index: '04',
    title: 'Direct Engineering Support',
    detail:
      'Work directly with our founding engineering team with transparent timelines, source ownership, and dependable post-launch support.',
  },
];

export default function HomePage() {
  const softwareJsonLd = buildSoftwareServiceJsonLd();
  const faqJsonLd = buildFaqJsonLd(HOME_FAQS);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Business Software & AI Solutions', path: '/' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="bg-white rounded-b-[2rem] md:rounded-b-[2.75rem] overflow-x-hidden">
        <SiteHeader />

        <main>
          {/* 1. Clean Editorial Hero Section (No Icons Inside Headline Text) */}
          <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-14 pb-10 sm:pt-24 sm:pb-16 text-center">
            <p className="text-xs sm:text-sm font-medium text-[#c6410e]">
              AI Automation, Custom Websites &amp; Business Software
            </p>

            <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight text-[#111111] leading-[1.08] text-balance">
              AI-powered software and websites built to run real businesses.
            </h1>

            <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-600">
              With over 15 production projects delivered, Tejas Fort Tech builds fast websites, 24/7 AI receptionists, and tailored operations software for healthcare clinics, hotels, cafes, photography studios, and growing brands.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#111111] px-7 py-3.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#c6410e] whitespace-nowrap shrink-0"
              >
                Book a Consultation
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f5f5f6] border border-neutral-200 px-6 py-3.5 text-sm font-medium text-[#111111] transition-colors duration-150 hover:bg-neutral-200/70 whitespace-nowrap shrink-0"
              >
                <span>Explore AI &amp; Software</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Clean Unboxed Proof & Industry Strip */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm text-neutral-500">
              <span className="font-semibold text-[#111111] tabular-nums">
                15+ Projects Delivered
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <HeartPulse className="h-3.5 w-3.5 text-neutral-400" />
                Healthcare
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Hotel className="h-3.5 w-3.5 text-neutral-400" />
                Hotels &amp; Stays
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Coffee className="h-3.5 w-3.5 text-neutral-400" />
                Cafes &amp; Dining
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Camera className="h-3.5 w-3.5 text-neutral-400" />
                Photography Studios
              </span>
            </div>
          </section>

          {/* 2. Prominent AI Capabilities Highlight Strip */}
          <section
            aria-labelledby="ai-highlights-heading"
            className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12"
          >
            <div className="rounded-3xl bg-[#111111] text-white p-6 sm:p-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 border-b border-neutral-800">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-[#e65d28]">
                    Practical Business AI
                  </p>
                  <h2
                    id="ai-highlights-heading"
                    className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance"
                  >
                    Put intelligent AI automation to work across every customer touchpoint.
                  </h2>
                </div>
                <Link
                  href="/solutions?module=ai"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Try Live AI Workflow Previews</span>
                  <ArrowRight className="h-4 w-4 text-[#e65d28]" />
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {AI_HIGHLIGHT_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl bg-neutral-900/90 border border-neutral-800 p-5 sm:p-6"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c6410e] text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                        {item.detail}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Interactive Industry & Blueprint Showcase Frame */}
          <IndustryShowcase />

          {/* 4. Three Core Modules — Asymmetric Bento Architecture */}
          <section
            id="solutions"
            aria-labelledby="solutions-heading"
            className="scroll-mt-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-neutral-200/80"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#c6410e]">
                Core Software Services
              </p>
              <h2
                id="solutions-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance"
              >
                Three core modules engineered to run your business online.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Module 01: Prominent 7-col card */}
              <div
                id="module-websites"
                className="scroll-mt-24 lg:col-span-7 rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-medium text-neutral-500 tabular-nums">
                      01
                    </span>
                    <Code2 className="h-5 w-5 text-[#c6410e]" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#111111]">
                    01. Custom Websites &amp; Digital Storefronts
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-neutral-600">
                    High-speed websites built specifically for your industry, whether a multi-doctor appointment portal, a direct-booking boutique hotel site, a cafe menu &amp; order page, or a photographer’s client gallery.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-neutral-200/90">
                  <div>
                    <p className="text-xs font-semibold text-[#111111]">
                      Technical SEO Included
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      Schema markup, sitemaps, and local Google search readiness.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#111111]">
                      Mobile-First Speed
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      Sub-second load times on standard 4G mobile connections.
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#111111]">
                      Direct Conversion
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      Zero third-party marketplace commissions on bookings.
                    </p>
                  </div>
                </div>
              </div>

              {/* Module 02: Dark high-contrast 5-col card */}
              <div
                id="module-ai"
                className="scroll-mt-24 lg:col-span-5 rounded-3xl bg-[#111111] text-white p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono font-medium text-neutral-400 tabular-nums">
                      02
                    </span>
                    <Bot className="h-5 w-5 text-[#e65d28]" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                    02. AI Automation &amp; 24/7 Smart Assistants
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-neutral-300">
                    Deploy trained AI receptionists across your website and WhatsApp to answer pricing questions, qualify photography or catering leads, and book clinic or salon slots automatically, even at midnight.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-neutral-800 space-y-2.5 text-sm text-neutral-300">
                  <div className="flex items-center justify-between">
                    <span>WhatsApp &amp; Web Inquiry Bot</span>
                    <span className="text-xs font-mono text-[#e65d28]">24/7 Active</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Verified Policy Guardrails</span>
                    <span className="text-xs font-mono text-neutral-400">Zero Guesswork</span>
                  </div>
                </div>
              </div>

              {/* Module 03: Full-width horizontal split card */}
              <div
                id="module-operations"
                className="scroll-mt-24 lg:col-span-12 rounded-3xl bg-white border border-neutral-200 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono font-medium text-neutral-500 tabular-nums">
                      03
                    </span>
                    <LayoutDashboard className="h-5 w-5 text-[#c6410e]" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#111111]">
                    03. Custom Business Operations &amp; Management Software
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-neutral-600">
                    Replace disconnected spreadsheets and manual registers with software tailored to your staff. Manage doctor queues, hotel room occupancy, cafe table orders, client photo proofs, and GST invoicing from one clean dashboard.
                  </p>
                </div>

                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { label: 'Role-Based Access', value: 'Owner · Staff · Desk' },
                    { label: 'Automated Alerts', value: 'SMS · Email · WhatsApp' },
                    { label: 'Financial Clarity', value: 'GST Invoices & Ledgers' },
                    { label: 'Data Portability', value: 'CSV & Cloud Backups' },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-2xl bg-[#f5f5f6] p-4 border border-neutral-200/70"
                    >
                      <p className="text-xs text-neutral-500">{spec.label}</p>
                      <p className="mt-1 text-sm font-semibold text-[#111111]">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 5. Interactive AI & Reliable Tech Stack Split */}
          <AiWorkflowShowcase />

          {/* 6. Trust, MSME Registration, Founders & Engineering Standards */}
          <section
            id="standards"
            aria-labelledby="standards-heading"
            className="scroll-mt-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-t border-neutral-200/80"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                  <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl bg-white border border-neutral-200 p-3 flex items-center justify-center">
                    <Image
                      src={BRAND_LOGO_PATH}
                      alt="Tejas Fort Tech Logo"
                      width={256}
                      height={256}
                      quality={100}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#c6410e]">
                      Registered Indian Tech Studio
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-[#111111]">
                      Tejas Fort Tech
                    </p>
                    <p className="mt-1 text-xs font-mono text-neutral-600">
                      Udyam No: {BRAND_UDYAM_NO}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[#111111] tabular-nums">
                      15+ Projects Delivered
                    </p>
                  </div>
                </div>

                <h2
                  id="standards-heading"
                  className="mt-6 font-display text-2xl font-bold tracking-tight text-[#111111]"
                >
                  Built so business owners can rely on it every day.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  Founded by <span className="font-semibold text-[#111111]">{BRAND_FOUNDER}</span> and co-founded by{' '}
                  <span className="font-semibold text-[#111111]">{BRAND_COFOUNDER}</span>, Tejas Fort Tech pairs disciplined software engineering with practical AI, giving local and regional businesses enterprise-grade dependability.
                </p>

                <div className="mt-6 pt-5 border-t border-neutral-200 space-y-2 text-xs text-neutral-700">
                  <div className="flex items-center gap-2 font-medium">
                    <ShieldCheck className="h-4 w-4 text-[#c6410e] shrink-0" />
                    <span>Government of India MSME Registered ({BRAND_UDYAM_NO})</span>
                  </div>
                  <p className="text-neutral-500 pl-6">
                    Founder: {BRAND_FOUNDER} · Co-Founder: {BRAND_COFOUNDER}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {TRUST_STANDARDS.map((item) => (
                  <div
                    key={item.index}
                    className="rounded-2xl bg-white border border-neutral-200 p-6"
                  >
                    <span className="text-xs font-mono font-semibold text-[#c6410e] tabular-nums">
                      {item.index}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Software Services FAQ */}
          <section
            id="faq"
            aria-labelledby="faq-heading"
            className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16"
          >
            <div className="mb-8">
              <p className="text-sm font-medium text-[#c6410e]">
                Frequently Asked Questions
              </p>
              <h2
                id="faq-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111]"
              >
                Everything business owners ask before starting.
              </h2>
            </div>

            <HomeFaqAccordion items={HOME_FAQS} />
          </section>

          {/* 8. Bottom Conversion Banner */}
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pb-20">
            <div className="rounded-3xl bg-[#111111] text-white px-6 py-10 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                  Ready to upgrade your website, AI workflow, or operations software?
                </h2>
                <p className="mt-3 text-sm sm:text-base text-neutral-300">
                  Tell us about your clinic, hotel, cafe, studio, or enterprise. We will map out a clear architecture and timeline within 24 hours.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c6410e] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#a6350a] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4" />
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
