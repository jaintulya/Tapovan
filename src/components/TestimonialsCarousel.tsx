'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  initials: string;
  avatarBg: string;
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="bg-white p-6 sm:p-7 rounded-xl border border-[#e5e1d8] flex flex-col justify-between h-full shadow-xs">
      <div>
        <Quote className="w-6 h-6 text-[#c29b38] mb-3 opacity-80" aria-hidden="true" />
        <p className="text-black text-base font-normal leading-relaxed mb-6 italic">
          &quot;{item.quote}&quot;
        </p>
      </div>
      <div className="flex items-center gap-3 pt-4 border-t border-[#e5e1d8]">
        <div
          className="w-10 h-10 rounded-full text-white flex items-center justify-center font-bold text-sm shrink-0"
          style={{ backgroundColor: item.avatarBg }}
        >
          {item.initials}
        </div>
        <div>
          <h4 className="font-bold text-black text-base">{item.name}</h4>
          <p className="text-sm text-[#6d4f23] font-semibold">{item.role}</p>
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsCarousel({ items }: { items: TestimonialItem[] }) {
  const count = items.length;
  // Duplicate first card at end for smooth forward loop on phone
  const mobileSlides = count > 1 ? [...items, items[0]] : items;

  const [activeIndex, setActiveIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const mobileMq = window.matchMedia('(max-width: 767px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsMobile(mobileMq.matches);
    setReducedMotion(motionMq.matches);

    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);

    mobileMq.addEventListener('change', onMobileChange);
    motionMq.addEventListener('change', onMotionChange);
    return () => {
      mobileMq.removeEventListener('change', onMobileChange);
      motionMq.removeEventListener('change', onMotionChange);
    };
  }, []);

  const goNext = useCallback(() => {
    setTransitionEnabled(true);
    setActiveIndex((prev) => (prev >= count ? 1 : prev + 1));
  }, [count]);

  const goPrev = useCallback(() => {
    if (activeIndex === 0) {
      setTransitionEnabled(false);
      setActiveIndex(count);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransitionEnabled(true);
          setActiveIndex(count - 1);
        });
      });
    } else {
      setTransitionEnabled(true);
      setActiveIndex((prev) => prev - 1);
    }
  }, [activeIndex, count]);

  // One-by-one stop-and-swipe timer ONLY on phone (< 768px): pauses 4s cleanly per card, then swipes once
  useEffect(() => {
    if (!isMobile || isPaused || reducedMotion || count <= 1) return;
    const timeout = setTimeout(() => {
      goNext();
    }, 4000);
    return () => clearTimeout(timeout);
  }, [activeIndex, isMobile, isPaused, reducedMotion, count, goNext]);

  const handleTransitionEnd = () => {
    if (activeIndex >= count) {
      setTransitionEnabled(false);
      setActiveIndex(0);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) goNext();
        else goPrev();
      }
      touchStartX.current = null;
    }
    setIsPaused(false);
  };

  const normalizedDot = activeIndex % count;

  return (
    <>
      {/* Laptop & Desktop (>= 768px): Clean static 3-column grid (no carousel) */}
      <div className="hidden md:grid md:grid-cols-3 md:gap-6">
        {items.map((item) => (
          <TestimonialCard key={item.name} item={item} />
        ))}
      </div>

      {/* Phone (< 768px): One-by-One Stop-and-Swipe Horizontal Carousel */}
      <div
        className="md:hidden relative"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label="Parent Feedback Carousel"
      >
        <div className="overflow-hidden">
          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex flex-row w-full ${
              transitionEnabled ? 'transition-transform duration-500 ease-in-out' : 'transition-none'
            }`}
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {mobileSlides.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                aria-hidden={idx >= count}
                className="w-full shrink-0 px-0.5"
              >
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>
        </div>

        {/* Phone Controls */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous feedback"
            className="w-10 h-10 rounded-full bg-white border border-[#d6d0c4] text-[#1e3835] flex items-center justify-center shadow-xs active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5" role="tablist" aria-label="Select feedback">
            {items.map((item, idx) => {
              const active = normalizedDot === idx;
              return (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View feedback from ${item.name}`}
                  onClick={() => {
                    setTransitionEnabled(true);
                    setActiveIndex(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all ${
                    active ? 'w-7 bg-[#2d524f]' : 'w-2.5 bg-[#d6d0c4]'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next feedback"
            className="w-10 h-10 rounded-full bg-white border border-[#d6d0c4] text-[#1e3835] flex items-center justify-center shadow-xs active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </>
  );
}
