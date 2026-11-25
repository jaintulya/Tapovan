'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export interface FaqItem {
  q: string;
  a: string;
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((faq, fIdx) => {
        const isOpen = openFaqIndex === fIdx;
        return (
          <div
            key={fIdx}
            className="rounded-xl border border-[#e5e1d8] bg-white transition-colors shadow-xs"
          >
            <button
              type="button"
              onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
              aria-expanded={isOpen}
              className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[#1e3835]"
            >
              <span className="font-serif font-bold text-lg">{faq.q}</span>
              {isOpen ? (
                <ChevronUp className="w-5 h-5 shrink-0 text-[#c29b38]" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-5 h-5 shrink-0 text-black" aria-hidden="true" />
              )}
            </button>
            {isOpen && (
              <div className="px-5 pb-6 sm:px-6 text-base font-normal text-black leading-relaxed border-t border-[#e5e1d8]/60 pt-4">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
