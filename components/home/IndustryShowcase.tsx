'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Calendar,
  Camera,
  Check,
  Coffee,
  HeartPulse,
  Hotel,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import {
  INDUSTRY_BLUEPRINTS,
  type IndustryBlueprint,
} from '@/lib/software-data';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  'All Industries',
  'Healthcare',
  'Hotels',
  'Cafes',
  'Photography',
  'Retail',
  'Wellness',
] as const;

function BlueprintWireframePreview({
  blueprint,
}: {
  blueprint: IndustryBlueprint;
}) {
  switch (blueprint.previewType) {
    case 'clinic':
      return (
        <div className="h-44 w-full rounded-xl bg-white border border-neutral-200/90 p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111111] text-white">
                <HeartPulse className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-semibold text-[#111111]">
                Clinic Slot & Triage Portal
              </span>
            </div>
            <span className="text-[11px] font-mono text-[#c6410e] tabular-nums">
              14 slots open
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-2">
            {['10:30 AM', '11:15 AM', '05:30 PM'].map((slot, idx) => (
              <div
                key={slot}
                className={cn(
                  'rounded-lg border px-2 py-2 text-center text-[11px] font-medium tabular-nums',
                  idx === 2
                    ? 'border-[#c6410e] bg-[#fef3ee] text-[#a6350a]'
                    : 'border-neutral-200 bg-neutral-50 text-neutral-700'
                )}
              >
                {slot}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#f5f5f6] px-2.5 py-1.5 text-[11px] text-neutral-600">
            <span>AI WhatsApp reminder queued</span>
            <span className="font-medium text-[#111111]">Dr. Nair · OPD</span>
          </div>
        </div>
      );

    case 'hotel':
      return (
        <div className="h-44 w-full rounded-xl bg-[#111111] p-3.5 flex flex-col justify-between text-white">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#c6410e] text-white">
                <Hotel className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-semibold">Direct Stay Engine</span>
            </div>
            <span className="text-[11px] text-neutral-400">0% OTA fee</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-2">
            <div className="rounded-lg bg-neutral-900 border border-neutral-800 p-2">
              <p className="text-[10px] text-neutral-400">Garden Suite</p>
              <p className="mt-0.5 text-xs font-semibold tabular-nums">
                ₹6,400 / night
              </p>
            </div>
            <div className="rounded-lg bg-neutral-900 border border-neutral-800 p-2">
              <p className="text-[10px] text-neutral-400">Check-in Sync</p>
              <p className="mt-0.5 text-xs font-semibold text-[#e65d28]">
                AI Concierge
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-neutral-300">
            <span>Instant GST invoice + room lock</span>
            <span className="font-mono text-white tabular-nums">92% Direct</span>
          </div>
        </div>
      );

    case 'cafe':
      return (
        <div className="h-44 w-full rounded-xl bg-white border border-neutral-200/90 p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f5f5f6] text-[#111111]">
                <Coffee className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-semibold text-[#111111]">
                QR Menu & Table Queue
              </span>
            </div>
            <span className="text-[11px] font-medium text-neutral-500 tabular-nums">
              Table 04
            </span>
          </div>
          <div className="space-y-1.5 my-1">
            <div className="flex items-center justify-between rounded-lg bg-[#f5f5f6] px-2.5 py-1.5 text-[11px]">
              <span className="font-medium text-[#111111]">Pour-Over & Brioche</span>
              <span className="font-mono text-neutral-700 tabular-nums">₹480</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#f5f5f6] px-2.5 py-1.5 text-[11px]">
              <span className="font-medium text-[#111111]">Weekend Catering Bot</span>
              <span className="text-[#c6410e] font-medium">Auto-Quoted</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-neutral-500">
            <span>Direct loyalty points</span>
            <span className="font-medium text-[#111111]">Zero aggregator cut</span>
          </div>
        </div>
      );

    case 'studio':
      return (
        <div className="h-44 w-full rounded-xl bg-white border border-neutral-200/90 p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#111111] text-white">
                <Camera className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-semibold text-[#111111]">
                Client Proofing Gallery
              </span>
            </div>
            <span className="text-[11px] font-mono text-neutral-500 tabular-nums">
              420 RAWs
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-1.5">
            <div className="h-16 rounded-lg bg-neutral-900 flex items-end p-1.5">
              <span className="text-[10px] text-white font-medium">01. Selected</span>
            </div>
            <div className="h-16 rounded-lg bg-[#f5f5f6] border border-neutral-200 flex items-end p-1.5">
              <span className="text-[10px] text-neutral-700 font-medium">02. Retouch</span>
            </div>
            <div className="h-16 rounded-lg bg-[#fef3ee] border border-[#c6410e]/30 flex items-end p-1.5">
              <span className="text-[10px] text-[#a6350a] font-medium">03. Print</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-neutral-600">
            <span>Shoot booking & milestone billing</span>
            <span className="font-medium text-[#111111]">PIN Protected</span>
          </div>
        </div>
      );

    case 'retail':
      return (
        <div className="h-44 w-full rounded-xl bg-white border border-neutral-200/90 p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#c6410e] text-white">
                <ShoppingBag className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-semibold text-[#111111]">
                D2C Storefront & POS Sync
              </span>
            </div>
            <span className="text-[11px] text-neutral-500">UPI Ready</span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-1.5">
            <div className="rounded-lg bg-[#f5f5f6] p-2">
              <p className="text-[10px] text-neutral-500">Local Dispatch</p>
              <p className="text-xs font-semibold text-[#111111] mt-0.5">Same-day zone</p>
            </div>
            <div className="rounded-lg bg-[#f5f5f6] p-2">
              <p className="text-[10px] text-neutral-500">AI Advisor</p>
              <p className="text-xs font-semibold text-[#c6410e] mt-0.5">Size & Stock</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-neutral-600">
            <span>Real-time store inventory</span>
            <span className="font-mono text-[#111111] tabular-nums">2.1s checkout</span>
          </div>
        </div>
      );

    case 'wellness':
      return (
        <div className="h-44 w-full rounded-xl bg-white border border-neutral-200/90 p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f5f5f6] text-[#111111]">
                <Calendar className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-semibold text-[#111111]">
                Membership & Stylist Slots
              </span>
            </div>
            <span className="text-[11px] text-[#c6410e] font-medium">Auto-Renew</span>
          </div>
          <div className="space-y-1.5 my-1">
            <div className="flex items-center justify-between rounded-lg bg-[#f5f5f6] px-2.5 py-1.5 text-[11px]">
              <span className="font-medium text-[#111111]">AI Reschedule Concierge</span>
              <span className="text-neutral-600">24/7 Active</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[#f5f5f6] px-2.5 py-1.5 text-[11px]">
              <span className="font-medium text-[#111111]">Session Credit Wallet</span>
              <span className="font-mono text-[#111111] tabular-nums">8 / 12 left</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-neutral-500">
            <span>Staff commission ledger</span>
            <span className="font-medium text-[#111111]">WhatsApp alerts</span>
          </div>
        </div>
      );
  }
}

export default function IndustryShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Industries');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBlueprint, setActiveBlueprint] = useState<IndustryBlueprint | null>(
    null
  );

  const filteredBlueprints = useMemo(() => {
    return INDUSTRY_BLUEPRINTS.filter((item) => {
      const matchesCat =
        selectedCategory === 'All Industries' ||
        item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="scroll-mt-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-20"
    >
      {/* Outer Soft Surface Frame inspired by clean software directory */}
      <div className="rounded-3xl bg-[#f5f5f6] p-3 sm:p-6 lg:p-8 border border-neutral-200/70">
        <div className="rounded-2xl bg-white border border-neutral-200/90 p-5 sm:p-8">
          {/* Framed Top Directory Bar */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between pb-6 border-b border-neutral-200/80">
            <div>
              <h2
                id="industries-heading"
                className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#111111]"
              >
                Industry Solution Blueprints
              </h2>
              <p className="mt-1 text-sm text-neutral-600">
                Inspect how our three core modules adapt to your exact business model.
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
              />
              <input
                type="search"
                suppressHydrationWarning
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search clinics, hotels, cafes, studios..."
                aria-label="Search industry solution blueprints"
                className="w-full h-11 rounded-full border border-neutral-200 bg-[#f5f5f6] pl-10 pr-4 text-sm text-[#111111] placeholder:text-neutral-500 focus:border-[#c6410e] focus:bg-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* 4-Column Quick Directory Index */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-b border-neutral-200/80 text-sm">
            <div>
              <p className="text-xs font-medium text-neutral-500">Industries</p>
              <ul className="mt-2.5 space-y-1.5 font-medium text-[#111111]">
                {(['Healthcare', 'Hotels', 'Cafes', 'Photography'] as const).map(
                  (cat) => (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={cn(
                          'text-left transition-colors hover:text-[#c6410e]',
                          selectedCategory === cat && 'text-[#c6410e] underline underline-offset-4'
                        )}
                      >
                        {cat === 'Healthcare'
                          ? 'Healthcare & Clinics'
                          : cat === 'Hotels'
                            ? 'Hotels & Stays'
                            : cat === 'Cafes'
                              ? 'Cafes & Dining'
                              : 'Photography Studios'}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-neutral-500">Web Modules</p>
              <ul className="mt-2.5 space-y-1.5 text-neutral-700">
                <li>Local SEO Storefronts</li>
                <li>Direct Booking Portals</li>
                <li>Client Proofing Galleries</li>
                <li>QR Menus & Catalogs</li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-neutral-500">AI Automation</p>
              <ul className="mt-2.5 space-y-1.5 text-neutral-700">
                <li>24/7 WhatsApp Reception</li>
                <li>Appointment Triage</li>
                <li>Instant Quote Routing</li>
                <li>Multilingual Guest Help</li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-neutral-500">Operations</p>
              <ul className="mt-2.5 space-y-1.5 text-neutral-700">
                <li>Calendar & Slot Sync</li>
                <li>GST Billing & Invoices</li>
                <li>Staff & Room Ledgers</li>
                <li>Automated Reminders</li>
              </ul>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 pb-6">
            <div
              role="tablist"
              aria-label="Filter blueprints by industry"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#f5f5f6]"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      'min-h-10 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0',
                      active
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-neutral-600 hover:text-[#111111]'
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-neutral-500 tabular-nums">
              Showing {filteredBlueprints.length} of {INDUSTRY_BLUEPRINTS.length} blueprints
            </span>
          </div>

          {/* Blueprint Grid */}
          {filteredBlueprints.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-neutral-300 bg-[#f5f5f6] py-12 px-6 text-center">
              <p className="text-sm font-medium text-[#111111]">
                No matching industry blueprint found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <p className="mt-1 text-xs text-neutral-600">
                We build custom software for every business type. Reach out with your workflow.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Industries');
                }}
                className="mt-4 inline-flex items-center justify-center rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white hover:bg-[#c6410e] transition-colors"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBlueprints.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl bg-[#f5f5f6] p-4 border border-neutral-200/70 transition-colors hover:border-neutral-300"
                >
                  <div>
                    <BlueprintWireframePreview blueprint={item} />

                    <div className="mt-4 px-1">
                      <div className="flex items-center gap-2 text-xs text-neutral-500">
                        <span className="font-medium text-[#c6410e]">
                          {item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          Launch in {item.deliveryTimeline}
                        </span>
                      </div>

                      <h3 className="mt-1.5 font-display text-base font-bold text-[#111111] tracking-tight">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 px-1 border-t border-neutral-200/80 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-neutral-700 truncate">
                      {item.outcomeMetric}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveBlueprint(item)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#111111] hover:text-[#c6410e] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Inspect</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Blueprint Inspection Modal */}
      {activeBlueprint && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blueprint-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setActiveBlueprint(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-neutral-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <span className="font-semibold text-[#c6410e]">
                    {activeBlueprint.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    Typical launch: {activeBlueprint.deliveryTimeline}
                  </span>
                </div>
                <h3
                  id="blueprint-modal-title"
                  className="mt-1 font-display text-2xl font-bold tracking-tight text-[#111111]"
                >
                  {activeBlueprint.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveBlueprint(null)}
                aria-label="Close blueprint details"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 hover:bg-neutral-100 hover:text-[#111111] transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {activeBlueprint.summary}
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl bg-[#f5f5f6] p-4 border border-neutral-200/70">
                <p className="text-xs font-semibold text-[#111111]">
                  01. Website & Digital Storefront
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  {activeBlueprint.websiteDeliverable}
                </p>
              </div>

              <div className="rounded-xl bg-[#f5f5f6] p-4 border border-neutral-200/70">
                <p className="text-xs font-semibold text-[#111111] flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#c6410e]" />
                  <span>02. AI Assistant & Workflow Automation</span>
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  {activeBlueprint.aiDeliverable}
                </p>
              </div>

              <div className="rounded-xl bg-[#f5f5f6] p-4 border border-neutral-200/70">
                <p className="text-xs font-semibold text-[#111111]">
                  03. Custom Operations & Billing Software
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  {activeBlueprint.softwareDeliverable}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-700">
                <Check className="h-4 w-4 text-[#c6410e] shrink-0" />
                <span>Verified outcome: {activeBlueprint.outcomeMetric}</span>
              </div>

              <Link
                href={`/contact?industry=${encodeURIComponent(activeBlueprint.category)}`}
                className="inline-flex items-center justify-center rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#c6410e] transition-colors whitespace-nowrap shrink-0"
              >
                Request Similar Build
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
