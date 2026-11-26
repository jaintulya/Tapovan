import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageBannerProps {
  title: string;
  description?: string;
  image: string;
  alt: string;
  breadcrumbs: BreadcrumbItem[];
  objectPosition?: string;
}

export default function PageBanner({
  title,
  description,
  image,
  alt,
  breadcrumbs,
  objectPosition = 'center',
}: PageBannerProps) {
  return (
    <section className="relative bg-[#1e3835] text-white py-8 sm:py-16 lg:py-20 overflow-hidden border-b border-[#284643]">
      {/* Authentic School Photo Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition }}
        />
        {/* Carefully Tuned Crest-Sampled Forest Green Gradient Overlay for WCAG AA Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e3835]/95 via-[#2d524f]/88 to-[#1e3835]/75" />
        <div className="absolute inset-0 bg-[#2d524f]/25" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Accessible Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#dfc488] font-bold mb-2 sm:mb-3 flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:underline hover:text-white transition-colors">
            Home
          </Link>
          {breadcrumbs.map((bc, idx) => (
            <React.Fragment key={idx}>
              <span className="opacity-75">&gt;</span>
              {bc.href ? (
                <Link href={bc.href} className="hover:underline hover:text-white transition-colors">
                  {bc.label}
                </Link>
              ) : (
                <span className="text-white">{bc.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Page H1 */}
        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-serif tracking-tight text-white leading-tight max-w-4xl">
          {title}
        </h1>

        {/* Page Description */}
        {description && (
          <p className="text-white text-sm sm:text-base lg:text-lg mt-2 sm:mt-3 max-w-2xl leading-relaxed font-normal">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
