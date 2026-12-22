'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  LayoutDashboard,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type ModuleKey = 'all' | 'websites' | 'ai' | 'operations';

const MODULES = [
  {
    key: 'websites' as const,
    number: '01',
    title: 'Custom Websites & Digital Storefronts',
    summary:
      'High-speed, search-optimized websites engineered specifically for healthcare clinics, hotels, cafes, photography studios, and retail brands.',
    highlights: [
      'Sub-second server-rendered pages with Google Schema.org structured data',
      'Direct zero-commission room, slot, or table booking flows',
      'Password-protected photo proofing galleries and local delivery storefronts',
    ],
    icon: Code2,
  },
  {
    key: 'ai' as const,
    number: '02',
    title: 'AI Automation & 24/7 Smart Assistants',
    summary:
      'Trained WhatsApp and web AI receptionists that answer customer pricing questions, qualify leads, and book calendar slots automatically around the clock.',
    highlights: [
      'Strictly grounded to your verified tariff sheet, menu, and calendar slots',
      'Instant WhatsApp Business and web widget conversation handling',
      'Automated shoot/catering quote collection and appointment reminders',
    ],
    icon: Bot,
  },
  {
    key: 'operations' as const,
    number: '03',
    title: 'Custom Business Operations Software',
    summary:
      'Unified staff dashboards replacing spreadsheets and manual registers with live queues, room calendars, client galleries, and GST invoicing.',
    highlights: [
      'Role-based access control for owners, front-desk staff, and practitioners',
      'Real-time conflict-free appointment, table, and room inventory locking',
      'Automated GST billing, daily revenue summaries, and cloud backups',
    ],
    icon: LayoutDashboard,
  },
];

export default function SolutionsExplorer() {
  const searchParams = useSearchParams();
  const param = searchParams.get('module');
  const initialTab: ModuleKey =
    param === 'websites' || param === 'ai' || param === 'operations'
      ? param
      : 'all';

  const [selected, setSelected] = useState<ModuleKey>(initialTab);

  const visibleModules =
    selected === 'all'
      ? MODULES
      : MODULES.filter((mod) => mod.key === selected);

  return (
    <div>
      {/* Segmented Module Filter */}
      <div
        role="tablist"
        aria-label="Filter software core modules"
        className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#f5f5f6] border border-neutral-200/80"
      >
        {(
          [
            { key: 'all', label: 'All Core Modules' },
            { key: 'websites', label: '01. Websites' },
            { key: 'ai', label: '02. AI Automation' },
            { key: 'operations', label: '03. Operations Software' },
          ] as const
        ).map((tab) => {
          const active = selected === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(tab.key)}
              className={cn(
                'min-h-10 px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0',
                active
                  ? 'bg-[#111111] text-white'
                  : 'text-neutral-600 hover:text-[#111111]'
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Module Cards */}
      <div className="mt-8 grid grid-cols-1 gap-6">
        {visibleModules.map((mod) => {
          const Icon = mod.icon;
          const isDark = mod.key === 'ai';

          return (
            <article
              key={mod.key}
              className={cn(
                'rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border',
                isDark
                  ? 'bg-[#111111] text-white border-neutral-800'
                  : 'bg-[#f5f5f6] text-[#111111] border-neutral-200/80'
              )}
            >
              <div className="lg:col-span-6">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      'text-sm font-mono font-semibold tabular-nums',
                      isDark ? 'text-[#e65d28]' : 'text-[#c6410e]'
                    )}
                  >
                    {mod.number}
                  </span>
                  <Icon
                    className={cn(
                      'h-5 w-5',
                      isDark ? 'text-[#e65d28]' : 'text-[#c6410e]'
                    )}
                  />
                </div>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  {mod.title}
                </h2>
                <p
                  className={cn(
                    'mt-3 text-base leading-relaxed',
                    isDark ? 'text-neutral-300' : 'text-neutral-600'
                  )}
                >
                  {mod.summary}
                </p>

                <Link
                  href="/contact"
                  className={cn(
                    'mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap',
                    isDark
                      ? 'bg-[#c6410e] text-white hover:bg-[#a6350a]'
                      : 'bg-[#111111] text-white hover:bg-[#c6410e]'
                  )}
                >
                  <span>Discuss This Module</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div
                className={cn(
                  'lg:col-span-6 rounded-2xl p-6 border',
                  isDark
                    ? 'bg-neutral-900 border-neutral-800'
                    : 'bg-white border-neutral-200'
                )}
              >
                <p
                  className={cn(
                    'text-xs font-semibold tracking-wide',
                    isDark ? 'text-neutral-400' : 'text-neutral-500'
                  )}
                >
                  Included Capabilities
                </p>
                <ul className="mt-4 space-y-3.5">
                  {mod.highlights.map((item) => (
                    <li
                      key={item}
                      className={cn(
                        'flex items-start gap-2.5 text-sm leading-relaxed',
                        isDark ? 'text-neutral-200' : 'text-neutral-700'
                      )}
                    >
                      <CheckCircle2
                        className={cn(
                          'h-4 w-4 mt-0.5 shrink-0',
                          isDark ? 'text-[#e65d28]' : 'text-[#c6410e]'
                        )}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
