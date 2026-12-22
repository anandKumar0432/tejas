'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { BRAND_EMBLEM_PATH } from '@/lib/seo';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { label: 'Solutions', href: '/solutions' },
  { label: 'Industries', href: '/industries' },
  { label: 'Robotics Labs', href: '/robotics-labs' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-neutral-200/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Crisp Emblem + Single-line Brand Lockup */}
        <Link
          href="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6410e] rounded-lg"
          aria-label="Tejas Fort Tech Home"
        >
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg border border-neutral-200 bg-white p-1 shrink-0">
            <Image
              src={BRAND_EMBLEM_PATH}
              alt="Tejas Fort Tech Emblem"
              width={120}
              height={120}
              quality={100}
              priority
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#111111]">
            tejas<span className="text-[#c6410e]">fort</span> tech
          </span>
        </Link>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-neutral-600"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === '/robotics-labs'
                ? pathname.startsWith('/robotics-labs')
                : pathname === item.href ||
                  (item.href === '/blog' && pathname.startsWith('/blog'));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6410e] rounded',
                  isActive
                    ? 'text-[#111111] underline decoration-[#c6410e] decoration-2 underline-offset-8'
                    : 'hover:underline hover:decoration-neutral-300 hover:underline-offset-8'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={
              pathname.startsWith('/robotics-labs')
                ? '/contact?service=robotics-lab'
                : '/contact'
            }
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#c6410e] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6410e] focus-visible:ring-offset-2"
          >
            {pathname.startsWith('/robotics-labs')
              ? 'Request Lab Proposal'
              : 'Book Consultation'}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center h-11 w-11 rounded-lg border border-neutral-200 text-[#111111] hover:bg-neutral-100 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-neutral-200 bg-white px-4 py-4 shadow-lg">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/robotics-labs'
                  ? pathname.startsWith('/robotics-labs')
                  : pathname === item.href ||
                    (item.href === '/blog' && pathname.startsWith('/blog'));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center min-h-11 px-3 rounded-xl text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[#fef3ee] text-[#c6410e] font-semibold'
                      : 'text-[#111111] hover:bg-neutral-100'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href={
                pathname.startsWith('/robotics-labs')
                  ? '/contact?service=robotics-lab'
                  : '/contact'
              }
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center min-h-11 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#c6410e] transition-colors"
            >
              {pathname.startsWith('/robotics-labs')
                ? 'Request Lab Proposal'
                : 'Book Consultation'}
            </Link>
          </nav>
        </div>
      )}
      </header>
  );
}
