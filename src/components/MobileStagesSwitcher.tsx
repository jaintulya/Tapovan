'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export interface StageItem {
  tabLabel: string;
  range: string;
  title: string;
  focus: string;
  desc: string;
  subjects?: string[];
  accentGold?: boolean;
}

export default function MobileStagesSwitcher({
  stages,
  enquireMode = false,
}: {
  stages: StageItem[];
  enquireMode?: boolean;
}) {
  const [selected, setSelected] = useState(0);
  const current = stages[selected] || stages[0];

  return (
    <div className="md:hidden space-y-3">
      {/* Tactile Mobile Stage Selector Tabs */}
      <div
        role="tablist"
        aria-label="Academic Stages"
        className="grid grid-cols-4 gap-1.5 bg-[#f4f1ea] p-1 rounded-xl border border-[#e5e1d8]"
      >
        {stages.map((stg, idx) => {
          const active = idx === selected;
          return (
            <button
              key={stg.tabLabel}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(idx)}
              className={`py-2 px-1 rounded-lg text-xs font-bold transition-all text-center leading-tight cursor-pointer ${
                active
                  ? 'bg-[#2d524f] text-white shadow-xs'
                  : 'text-black hover:bg-white/70'
              }`}
            >
              <span className="block">{stg.tabLabel}</span>
              <span className={`block text-[10px] font-semibold mt-0.5 ${active ? 'text-[#dfc488]' : 'text-[#6d4f23]'}`}>
                {stg.range}
              </span>
            </button>
          );
        })}
      </div>

      {/* Focused Single Active Stage Detail Sheet */}
      <div
        className={`rounded-xl border bg-white p-4 shadow-xs space-y-3 ${
          current.accentGold ? 'border-[#c29b38] border-t-2' : 'border-[#e5e1d8]'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-xs font-bold text-[#6d4f23] uppercase tracking-wider">
              {current.range}
            </span>
            <h3 className="font-serif font-bold text-xl text-[#1e3835] leading-snug">
              {current.title}
            </h3>
          </div>
          <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#fbf8f0] text-[#6d4f23] border border-[#ebdbb4] shrink-0">
            0{selected + 1} / 0{stages.length}
          </span>
        </div>

        <p className="text-sm font-normal text-black leading-relaxed">
          {current.desc}
        </p>

        {current.subjects && current.subjects.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {current.subjects.map((sub) => (
              <span
                key={sub}
                className="text-xs font-medium text-black bg-[#faf9f5] border border-[#e5e1d8] px-2.5 py-1 rounded-md"
              >
                {sub}
              </span>
            ))}
          </div>
        )}

        <div className="pt-2.5 border-t border-[#e5e1d8] flex items-center justify-between gap-2 text-sm">
          <span className="font-bold text-[#1e3835]">{current.focus}</span>
          {enquireMode ? (
            <a
              href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#6d4f23] inline-flex items-center gap-1 whitespace-nowrap"
            >
              Enquire Now <ArrowRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <Link
              href="/academics"
              className="font-bold text-[#6d4f23] inline-flex items-center gap-1 whitespace-nowrap"
            >
              Subjects <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
