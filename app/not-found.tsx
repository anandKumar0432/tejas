import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  FileText,
  Mail,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import SocialLinks from '@/components/SocialLinks';
import {
  BRAND_COFOUNDER,
  BRAND_COFOUNDER_ROLE,
  BRAND_FOUNDER,
  BRAND_INFO_EMAIL,
  BRAND_LOGO_PATH,
  BRAND_PHONE_PRIMARY,
  BRAND_PHONE_SECONDARY,
  BRAND_UDYAM_NO,
} from '@/lib/seo';

const QUICK_DESTINATIONS = [
  {
    title: 'Software & AI Solutions',
    description: 'Custom websites, 24/7 AI assistants, and operations dashboards.',
    href: '/solutions',
    icon: Code2,
  },
  {
    title: 'Industries Served',
    description: 'Tailored systems for clinics, hotels, cafes, and photo studios.',
    href: '/industries',
    icon: Bot,
  },
  {
    title: 'School AI & Robotics Labs',
    description: 'Turnkey STEM labs and certified school trainers for Grades 3 to 12.',
    href: '/robotics-labs',
    icon: Cpu,
  },
  {
    title: 'Engineering Blog',
    description: 'Practical guides on AI workflows, web SEO, and campus robotics.',
    href: '/blog',
    icon: FileText,
  },
];

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      {/* Top 404 Hero Banner */}
      <div className="rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-7 sm:p-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <div className="h-12 w-12 overflow-hidden rounded-xl border border-neutral-200 bg-white p-2 flex items-center justify-center shrink-0">
                <Image
                  src={BRAND_LOGO_PATH}
                  alt="Tejas Fort Tech Logo"
                  width={128}
                  height={128}
                  quality={100}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-mono text-xs font-semibold tracking-wider text-[#c6410e] uppercase">
                  Error 404
                </p>
                <p className="text-xs font-medium text-neutral-500">
                  Tejas Fort Tech
                </p>
              </div>
            </div>

            <h1 className="mt-6 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111] leading-[1.1] text-balance">
              This page could not be found.
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-neutral-600">
              The address you entered may have been mistyped or moved. Use the button below to return to the Tejas Fort Tech home page, explore our software and robotics divisions, or connect with our team directly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#c6410e] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Go to Home Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-neutral-200 px-6 py-3.5 text-sm font-medium text-[#111111] hover:border-[#c6410e] hover:text-[#c6410e] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Contact Our Team</span>
              </Link>
            </div>
          </div>

          {/* Quick Destinations Grid */}
          <div className="w-full lg:w-[420px] shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {QUICK_DESTINATIONS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group rounded-2xl bg-white border border-neutral-200/90 p-4 flex items-start justify-between gap-3 hover:border-[#c6410e] transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f5f5f6] text-[#c6410e] shrink-0">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#111111] group-hover:text-[#c6410e] transition-colors">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-neutral-400 group-hover:text-[#c6410e] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Business Overview & Social Channels */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-3xl bg-white border border-neutral-200 p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#c6410e]">
            About Tejas Fort Tech
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#111111]">
            Software, AI Automation &amp; School Robotics Labs
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">
            With over 15 production projects delivered, Tejas Fort Tech builds custom websites, 24/7 AI assistants, and operations software for healthcare clinics, hotels, cafes, photography studios, and growing businesses across India, alongside turnkey AI &amp; Robotics labs and trained faculty for schools.
          </p>

          <div className="mt-6 pt-6 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="space-y-1.5">
              <p className="inline-flex items-center gap-1.5 font-semibold text-[#111111]">
                <ShieldCheck className="h-4 w-4 text-[#c6410e]" aria-hidden="true" />
                <span>MSME Registered Enterprise</span>
              </p>
              <p className="font-mono text-xs text-neutral-600">
                Udyam No: {BRAND_UDYAM_NO}
              </p>
              <p className="text-neutral-600">
                Founder: <span className="font-medium text-[#111111]">{BRAND_FOUNDER}</span>
              </p>
              <p className="text-neutral-600">
                {BRAND_COFOUNDER_ROLE}:{' '}
                <span className="font-medium text-[#111111]">{BRAND_COFOUNDER}</span>
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-semibold text-[#111111]">Direct Contact</p>
              <div className="flex flex-col gap-1.5 text-neutral-700 tabular-nums">
                <a
                  href="tel:+917070480432"
                  className="inline-flex items-center gap-2 hover:text-[#c6410e] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#c6410e] shrink-0" aria-hidden="true" />
                  <span>{BRAND_PHONE_PRIMARY}</span>
                </a>
                <a
                  href="tel:+918171143632"
                  className="inline-flex items-center gap-2 hover:text-[#c6410e] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-neutral-500 shrink-0" aria-hidden="true" />
                  <span>{BRAND_PHONE_SECONDARY}</span>
                </a>
                <a
                  href={`mailto:${BRAND_INFO_EMAIL}`}
                  className="inline-flex items-center gap-2 hover:text-[#c6410e] transition-colors break-all"
                >
                  <Mail className="h-3.5 w-3.5 text-[#c6410e] shrink-0" aria-hidden="true" />
                  <span>{BRAND_INFO_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-5 rounded-3xl bg-[#111111] text-white p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#e65d28]">
              Follow Tejas Fort Tech
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
              Connect with us across social media.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              See product launches, AI automation walkthroughs, and student robotics highlights from our engineering team.
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-neutral-800">
            <SocialLinks variant="dark" showLabels />
          </div>
        </section>
      </div>
    </main>
  );
}
