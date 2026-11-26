'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle, BookOpen, Landmark, ArrowRight } from 'lucide-react';

export interface FacilityItem {
  id: string;
  title: string;
  shortLabel: string;
  category: string;
  image: string;
  desc: string;
  specs: string[];
}

export default function MobileFacilitiesDeck({ facilities }: { facilities: FacilityItem[] }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToFacility = (idx: number) => {
    setSelectedIdx(idx);
    const el = trackRef.current?.children[idx] as HTMLElement | undefined;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  return (
    <div className="md:hidden space-y-4">
      {/* Quick Facility Jump Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1">
        {facilities.map((fac, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={fac.id}
              type="button"
              onClick={() => scrollToFacility(idx)}
              className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#2d524f] text-white shadow-xs'
                  : 'bg-white text-black border border-[#d6d0c4]'
              }`}
            >
              {fac.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Horizontal Swipeable Snap Deck (No giant vertical stack of 7 tall boxes) */}
      <div
        ref={trackRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 no-scrollbar -mx-4 px-4 pb-2"
      >
        {facilities.map((fac, idx) => (
          <article
            key={fac.id}
            className="w-[82vw] max-w-[320px] shrink-0 snap-start bg-white rounded-xl border border-[#e5e1d8] overflow-hidden shadow-sm flex flex-col justify-between"
          >
            <div>
              {fac.image ? (
                <div className="relative aspect-[16/10] w-full bg-slate-900">
                  <Image
                    src={fac.image}
                    alt={fac.title}
                    fill
                    sizes="82vw"
                    className="object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-[#1e3835]/95 text-white text-[11px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                    {fac.category}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 bg-black/75 text-white text-[11px] font-mono px-2 py-0.5 rounded">
                    0{idx + 1}
                  </span>
                </div>
              ) : (
                <div className="relative aspect-[16/10] w-full bg-[#fbf9f4] border-b border-[#e5e1d8] flex flex-col items-center justify-center p-4 text-center">
                  <div className="w-10 h-10 rounded-full bg-[#ede7d8] border border-[#d8cfbc] flex items-center justify-center text-[#1e3835] mb-1.5">
                    {fac.id === 'library' ? (
                      <BookOpen className="w-5 h-5 text-[#1e3835]" />
                    ) : (
                      <Landmark className="w-5 h-5 text-[#1e3835]" />
                    )}
                  </div>
                  <span className="text-sm font-serif font-bold text-[#1e3835] leading-snug">
                    {fac.title}
                  </span>
                  <span className="text-xs text-black mt-0.5 font-medium">
                    {fac.id === 'library'
                      ? '1,000+ Books • 50 Seats'
                      : 'Ahinsa Pavilion • ~250 Seats'}
                  </span>
                  <span className="absolute top-2.5 left-2.5 bg-[#1e3835]/95 text-white text-[11px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                    {fac.category}
                  </span>
                </div>
              )}

              <div className="p-4 space-y-2.5">
                <h3 className="text-lg font-serif font-bold text-[#1e3835] leading-snug">
                  {fac.title}
                </h3>
                <p className="text-sm text-black leading-relaxed">{fac.desc}</p>
                <ul className="space-y-1.5 pt-2 border-t border-[#e5e1d8] text-xs text-black">
                  {fac.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-[#c29b38] shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-4 py-3 bg-[#faf9f5] border-t border-[#e5e1d8] flex items-center justify-between text-xs">
              <span className="text-black font-semibold">Tapovan Campus</span>
              <Link href="/contact" className="font-bold text-[#6d4f23] inline-flex items-center gap-1">
                Visit <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Swipe Hint */}
      <p className="text-xs text-center text-black/75 font-medium">
        Tap a facility tab or swipe cards left &amp; right &larr; &rarr;
      </p>
    </div>
  );
}
