import Link from 'next/link';
import Image from 'next/image';
import { Globe, Mail, Phone, ShieldCheck } from 'lucide-react';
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
} from '@/lib/seo';

export default function SiteFooter() {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Credentials Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="shrink-0 overflow-hidden rounded-2xl bg-white p-3 w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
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
                <p className="font-display text-lg font-bold tracking-tight text-white">
                  tejas<span className="text-[#e65d28]">fort</span> tech
                </p>
                <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-neutral-400">
                  MSME registered technology studio building AI workflows, custom websites, business operations software, and school robotics labs.
                </p>
                <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-neutral-300 font-mono">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#e65d28] shrink-0" />
                  <span>MSME Udyam: {BRAND_UDYAM_NO}</span>
                </p>
              </div>
            </div>

            <div className="space-y-2 text-sm text-neutral-400">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href={`mailto:${BRAND_INFO_EMAIL}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#e65d28] shrink-0" />
                  <span>{BRAND_INFO_EMAIL}</span>
                </a>
                <a
                  href={`mailto:${BRAND_SUPPORT_EMAIL}`}
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-neutral-500 shrink-0" />
                  <span>{BRAND_SUPPORT_EMAIL}</span>
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-neutral-300">
                <a
                  href="tel:+917070480432"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-[#e65d28] shrink-0" />
                  <span>{BRAND_PHONE_PRIMARY}</span>
                </a>
                <a
                  href="tel:+917563007519"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5 text-neutral-500 shrink-0" />
                  <span>{BRAND_PHONE_SECONDARY}</span>
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-500 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5" />
                  <span>{BRAND_DOMAIN}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Founder: {BRAND_FOUNDER} &amp; {BRAND_COFOUNDER_ROLE}: {BRAND_COFOUNDER}
                </span>
              </div>

              <div className="pt-3">
                <SocialLinks variant="dark" />
              </div>
            </div>
          </div>

          {/* Directory Columns (Zero # routes) */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-neutral-400">
                Software &amp; AI
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-neutral-300">
                <li>
                  <Link href="/solutions?module=websites" className="hover:text-white transition-colors">
                    Websites &amp; Storefronts
                  </Link>
                </li>
                <li>
                  <Link href="/solutions?module=ai" className="hover:text-white transition-colors">
                    AI Agents &amp; Automation
                  </Link>
                </li>
                <li>
                  <Link href="/solutions?module=operations" className="hover:text-white transition-colors">
                    Operations Software
                  </Link>
                </li>
                <li>
                  <Link href="/industries" className="hover:text-white transition-colors">
                    Industries Served
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-neutral-400">
                School Robotics
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-neutral-300">
                <li>
                  <Link href="/robotics-labs" className="hover:text-white transition-colors">
                    AI &amp; Robotics Labs
                  </Link>
                </li>
                <li>
                  <Link href="/robotics-labs/trainers" className="hover:text-white transition-colors">
                    Certified School Trainers
                  </Link>
                </li>
                <li>
                  <Link href="/robotics-labs/curriculum" className="hover:text-white transition-colors">
                    Grades 3 to 12 Curriculum
                  </Link>
                </li>
                <li>
                  <Link href="/contact?service=robotics-lab" className="hover:text-white transition-colors">
                    Request Lab Proposal
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-neutral-400">
                Resources &amp; Company
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-neutral-300">
                <li>
                  <Link href="/blog" className="hover:text-white transition-colors">
                    Engineering Blog
                  </Link>
                </li>
                <li>
                  <Link href="/solutions?module=stack" className="hover:text-white transition-colors">
                    Technology Stack
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    MSME &amp; Leadership
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>
            © {new Date().getFullYear()} Tejas Fort Tech (MSME {BRAND_UDYAM_NO}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/blog/rss.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              RSS Feed
            </a>
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Sitemap
            </a>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Robots
            </a>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
