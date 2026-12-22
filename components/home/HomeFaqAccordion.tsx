'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface FaqItem {
  question: string;
  answer: string;
}

export default function HomeFaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6410e] rounded-lg py-1"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-[#111111]">
                {item.question}
              </span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  'h-5 w-5 text-neutral-500 transition-transform duration-200 shrink-0',
                  isOpen && 'rotate-180 text-[#c6410e]'
                )}
              />
            </button>
            {isOpen && (
              <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-neutral-600">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
