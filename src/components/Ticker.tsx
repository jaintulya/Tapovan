'use client';

import React, { useState } from 'react';
import { Sparkles, ArrowRight, Pause, Play } from 'lucide-react';
import { DEFAULT_NOTICES } from '@/sanity/lib/fallbacks';
import type { NoticeItem } from '@/sanity/lib/types';

export default function Ticker({
  notices = DEFAULT_NOTICES,
}: {
  notices?: NoticeItem[];
}) {
  const [isPaused, setIsPaused] = useState(false);
  const items = notices.length > 0 ? notices : DEFAULT_NOTICES;

  const renderTrackInstance = (isDuplicate: boolean) => (
    <div
      className="flex items-center gap-10 shrink-0 pr-10"
      aria-hidden={isDuplicate || undefined}
    >
      {items.map((item, idx) => (
        <React.Fragment key={`${isDuplicate ? 'dup' : 'main'}-${item.id}`}>
          {idx > 0 && <span className="text-black">•</span>}
          <span className="inline-flex items-center gap-2 text-sm font-normal text-black whitespace-nowrap">
            {idx === 0 && <Sparkles className="w-4 h-4 text-[#c29b38] shrink-0" />}
            {item.title && (
              <strong className="text-[#1e3835] font-bold">{item.title}</strong>
            )}
            <span>{item.message}</span>
            {item.linkUrl && (
              <a
                href={item.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isDuplicate ? -1 : undefined}
                className="font-bold text-[#6d4f23] hover:text-[#1e3835] underline underline-offset-2 ml-1 inline-flex items-center gap-0.5"
              >
                {item.linkLabel || 'Enquire Now'} <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="w-full max-w-full overflow-hidden ticker-wrap py-2 border-b border-[#e5e1d8] bg-[#fbf8f0] relative z-10 select-none">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
        {/* Ticker Track */}
        <div className="flex-1 overflow-hidden relative">
          <div className={`ticker-track ${isPaused ? 'paused' : ''}`}>
            {renderTrackInstance(false)}
            {renderTrackInstance(true)}
          </div>
        </div>

        {/* Pause / Play Control */}
        <button
          type="button"
          onClick={() => setIsPaused(!isPaused)}
          aria-label={isPaused ? 'Resume ticker animation' : 'Pause ticker animation'}
          className="shrink-0 p-1 rounded hover:bg-[#ede6d4] text-black transition-colors"
          title={isPaused ? 'Resume' : 'Pause'}
        >
          {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
}
