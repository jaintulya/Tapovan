'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, Pause, Play } from 'lucide-react';

export default function Ticker() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="w-full max-w-full overflow-hidden ticker-wrap py-2 border-b border-[#e5e1d8] bg-[#fbf8f0] relative z-10 select-none">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
        {/* Ticker Track */}
        <div className="flex-1 overflow-hidden relative">
          <div className={`ticker-track ${isPaused ? 'paused' : ''}`}>
            {/* Instance 1 */}
            <div className="flex items-center gap-10 shrink-0 pr-10">
              <span className="inline-flex items-center gap-2 text-sm font-normal text-black whitespace-nowrap">
                <Sparkles className="w-4 h-4 text-[#c29b38] shrink-0" />
                <strong className="text-[#1e3835] font-bold">Admissions 2027–28 Open:</strong>
                <span>Applications invited for Std 1 to 12 (Commerce Stream) — CBSE Boys Day School.</span>
                <a
                  href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#6d4f23] hover:text-[#1e3835] underline underline-offset-2 ml-1 inline-flex items-center gap-0.5"
                >
                  Enquire Now <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </span>
              <span className="text-black">•</span>
              <span className="text-sm text-black font-normal whitespace-nowrap">
                Campus Visits: Monday to Saturday, 9:00 AM – 2:00 PM
              </span>
            </div>

            {/* Instance 2 (Duplicate for Seamless Loop) */}
            <div className="flex items-center gap-10 shrink-0 pr-10" aria-hidden="true">
              <span className="inline-flex items-center gap-2 text-sm font-normal text-black whitespace-nowrap">
                <Sparkles className="w-4 h-4 text-[#c29b38] shrink-0" />
                <strong className="text-[#1e3835] font-bold">Admissions 2027–28 Open:</strong>
                <span>Applications invited for Std 1 to 12 (Commerce Stream) — CBSE Boys Day School.</span>
                <a
                  href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  className="font-bold text-[#6d4f23] hover:text-[#1e3835] underline underline-offset-2 ml-1 inline-flex items-center gap-0.5"
                >
                  Enquire Now <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </span>
              <span className="text-black">•</span>
              <span className="text-sm text-black font-normal whitespace-nowrap">
                Campus Visits: Monday to Saturday, 9:00 AM – 2:00 PM
              </span>
            </div>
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
