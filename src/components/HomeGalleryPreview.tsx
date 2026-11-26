'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Maximize2 } from 'lucide-react';

export interface PreviewPhoto {
  src: string;
  title: string;
  cat: string;
}

export default function HomeGalleryPreview({ photos }: { photos: PreviewPhoto[] }) {
  const [lightboxImage, setLightboxImage] = useState<PreviewPhoto | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImage(null);
      }
    };
    if (lightboxImage) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxImage]);

  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6">
        {photos.map((photo, pIdx) => {
          const isWideMobile = pIdx === 0 || pIdx === 3;
          return (
            <button
              key={pIdx}
              type="button"
              onClick={() => setLightboxImage(photo)}
              aria-label={`View enlarged photo: ${photo.title}`}
              className={`${
                isWideMobile ? 'col-span-2 sm:col-span-1' : 'col-span-1'
              } editorial-card group cursor-pointer overflow-hidden flex flex-col justify-between text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c29b38]`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#ece8df] ${
                  isWideMobile ? 'aspect-[16/9] sm:aspect-[4/3]' : 'aspect-[4/3]'
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes={
                    isWideMobile
                      ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw'
                      : '(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw'
                  }
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 bg-[#1e3835]/95 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded">
                  {photo.cat}
                </span>
              </div>
              <div className="p-2.5 sm:p-4 flex items-center justify-between gap-2 w-full bg-white">
                <h4 className="font-bold text-xs sm:text-base text-black group-hover:text-[#1e3835] transition-colors line-clamp-2 leading-snug">
                  {photo.title}
                </h4>
                <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black/55 group-hover:text-[#1e3835] shrink-0 transition-colors" aria-hidden="true" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Full Screen Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[60] w-11 h-11 bg-white/20 hover:bg-white/30 text-white rounded-full flex items-center justify-center backdrop-blur-md shadow-lg border border-white/30 transition-all active:scale-95"
            aria-label="Close Lightbox (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full h-[78vh]">
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.title}
                fill
                sizes="95vw"
                className="object-contain rounded-lg"
                priority
              />
            </div>
            <div className="mt-3 text-center text-white text-base font-semibold font-serif">
              {lightboxImage.title}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
