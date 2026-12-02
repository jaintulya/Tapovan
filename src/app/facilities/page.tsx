import React from 'react';
import Image from 'next/image';
import PageBanner from '@/components/PageBanner';
import { CheckCircle, BookOpen, Landmark } from 'lucide-react';
import { getFacilities, getSiteSettings } from '@/sanity/lib/data';

import type { FacilityData } from '@/sanity/lib/types';

export const revalidate = 60;

export const metadata = {
  title: 'Campus Infrastructure & Facilities | Tapovan Vatsalyadham School',
  description:
    'Campus facilities at Tapovan Vatsalyadham School: Composite & Math Labs, Computer Lab (40+ workstations), Library (1000+ books), Ahinsa Pavilion (~250 seating), Sports Ground, Special Activities, and School Bus Transport.',
};

function renderMobileFacility(fac: FacilityData) {
  if (fac.id === 'library' || fac.id === 'ahinsa-pavilion') {
    const isLib = fac.id === 'library';
    const Icon = isLib ? BookOpen : Landmark;
    const cardTheme = isLib ? 'bg-[#fbf8f0] border-[#c29b38]' : 'bg-[#f0f5f3] border-[#2d524f]';
    const borderTone = isLib ? 'border-[#ebdbb4]' : 'border-[#c4dbd5]';
    const textTone = isLib ? 'text-[#6d4f23]' : 'text-[#1e3835]';
    return (
      <article key={fac.id} id={fac.id} className={`${cardTheme} border-l-4 rounded-r-2xl p-4 shadow-xs space-y-2.5`}>
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-xl bg-white border ${borderTone} flex items-center justify-center ${textTone} shrink-0`}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <span className={`text-[11px] font-bold uppercase tracking-widest ${textTone}`}>
              {fac.category}
            </span>
            <h3 className="text-lg font-serif font-bold text-[#1e3835] leading-snug">
              {fac.title}
            </h3>
          </div>
        </div>
        <figure>
          <div className={`relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#ece8df] border ${borderTone}`}>
            <Image src={fac.image} alt={fac.title} fill sizes="100vw" className="object-cover" />
          </div>
          {fac.imageNote && (
            <figcaption className={`mt-1.5 text-[11px] font-medium ${textTone} italic text-right`}>
              {fac.imageNote}
            </figcaption>
          )}
        </figure>
        <p className="text-sm text-black leading-snug">{fac.desc}</p>
        {fac.specs.length > 0 && (
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            {fac.specs.map((spec) => (
              <span key={spec} className={`text-xs font-bold ${textTone} bg-white border ${borderTone} px-2.5 py-1.5 rounded-md`}>
                {spec}
              </span>
            ))}
          </div>
        )}
      </article>
    );
  }

  if (fac.id === 'computer-lab' || fac.id === 'special-activities') {
    const reverseMedia = fac.id === 'special-activities';
    return (
      <article key={fac.id} id={fac.id} className="bg-white rounded-2xl border border-[#e5e1d8] p-4 shadow-xs space-y-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#6d4f23]">
            {fac.category}
          </span>
          <h3 className="text-lg font-serif font-bold text-[#1e3835] leading-snug mt-0.5">
            {fac.title}
          </h3>
        </div>
        <div className="flex items-center gap-3.5">
          {reverseMedia && <p className="text-sm text-black leading-snug flex-1">{fac.desc}</p>}
          <div className="relative w-28 h-24 rounded-xl overflow-hidden shrink-0 bg-[#ece8df] border border-[#e5e1d8]">
            <Image src={fac.image} alt={fac.title} fill priority={!reverseMedia} sizes="120px" className="object-cover" />
          </div>
          {!reverseMedia && <p className="text-sm text-black leading-snug flex-1">{fac.desc}</p>}
        </div>
        {fac.specs.length > 0 && (
          <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-[#f0ece1]">
            {fac.specs.map((spec) => (
              <span key={spec} className="inline-flex items-center gap-1.5 text-xs font-semibold text-black bg-[#faf9f5] border border-[#e5e1d8] px-2.5 py-1.5 rounded-md">
                <CheckCircle className="w-3.5 h-3.5 text-[#c29b38] shrink-0" />
                <span>{spec}</span>
              </span>
            ))}
          </div>
        )}
      </article>
    );
  }

  if (fac.id === 'transport') {
    return (
      <article key={fac.id} id={fac.id} className="bg-[#1e3835] text-white rounded-2xl overflow-hidden shadow-md border border-[#2c534f] p-4 space-y-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#dfc488]">
            {fac.category}
          </span>
          <h3 className="text-xl font-serif font-bold text-white leading-snug mt-0.5">
            {fac.title}
          </h3>
        </div>
        <figure>
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#284643]">
            <Image src={fac.image} alt={fac.title} fill sizes="100vw" className="object-cover" />
          </div>
          {fac.imageNote && (
            <figcaption className="mt-1.5 text-[11px] font-medium text-[#dfc488] italic text-right">
              {fac.imageNote}
            </figcaption>
          )}
        </figure>
        <p className="text-sm text-white/95 leading-snug">{fac.desc}</p>
        {fac.specs.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {fac.specs.map((spec) => (
              <span key={spec} className="inline-flex items-center gap-1 text-xs font-bold text-[#1e3835] bg-[#dfc488] px-2.5 py-1 rounded-md">
                <CheckCircle className="w-3.5 h-3.5 text-[#1e3835] shrink-0" />
                {spec}
              </span>
            ))}
          </div>
        )}
      </article>
    );
  }

  return (
    <article key={fac.id} id={fac.id} className="space-y-2.5 pt-1 pb-5 border-b border-[#e5e1d8]">
      <span className="text-[11px] font-bold uppercase tracking-widest text-[#6d4f23] block">
        {fac.category}
      </span>
      <h3 className="text-xl font-serif font-bold text-[#1e3835] leading-snug">
        {fac.title}
      </h3>
      <figure>
        <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#ece8df] shadow-sm border border-[#e5e1d8]">
          <Image src={fac.image} alt={fac.title} fill sizes="100vw" className="object-cover" />
        </div>
        {fac.imageNote && (
          <figcaption className="mt-1.5 text-[11px] font-medium text-[#6d4f23] italic text-right">
            {fac.imageNote}
          </figcaption>
        )}
      </figure>
      <p className="text-sm text-black leading-relaxed">{fac.desc}</p>
      {fac.specs.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {fac.specs.map((spec) => (
            <span key={spec} className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e3835] bg-white border border-[#e5e1d8] px-2.5 py-1 rounded-md">
              <CheckCircle className="w-3.5 h-3.5 text-[#c29b38] shrink-0" />
              {spec}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

export default async function FacilitiesPage() {
  const [facilities, settings] = await Promise.all([
    getFacilities(),
    getSiteSettings(),
  ]);

  const telHref = `tel:${settings.officePhone.replace(/[^+\d]/g, '')}`;

  return (
    <>
      <PageBanner
        title="Campus Infrastructure & Facilities"
        description="Smart classrooms, science and computer labs, library, Ahinsa Pavilion, sports grounds, and school buses."
        image={settings.facilitiesBannerImage}
        alt="Tapovan Vatsalyadham Academic Campus Building"
        breadcrumbs={[{ label: 'Campus Facilities' }]}
      />

      <section className="py-10 sm:py-20 bg-[#faf9f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="md:text-center max-w-2xl mx-auto mb-6 sm:mb-14 space-y-1.5 sm:space-y-2.5">
            <span className="badge-editorial">Campus Spaces</span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif">
              {settings.facilitiesHeading}
            </h2>
            <p className="text-black text-sm sm:text-base leading-relaxed">
              {facilities.length === 7 ? 'Seven' : facilities.length} dedicated facilities built for daily learning, sports, and student safety.
            </p>
          </div>

          {/* Phone Showcase (md:hidden): Dynamically themed showcase safe for any count/order */}
          <div className="md:hidden space-y-6">
            {facilities.map(renderMobileFacility)}
          </div>

          {/* Desktop: Clean 3-Column Facility Grid (No repetitive footer bars or database prefixes) */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac) => (
              <div
                key={fac.id}
                id={fac.id}
                className="bg-white rounded-xl border border-[#e5e1d8] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group scroll-mt-24"
              >
                <figure>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#ece8df]">
                    <Image
                      src={fac.image}
                      alt={fac.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#1e3835]/95 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                      {fac.category}
                    </span>
                  </div>
                  {fac.imageNote && (
                    <figcaption className="px-6 py-1.5 bg-[#faf9f5] border-b border-[#e5e1d8] text-xs font-medium text-[#6d4f23] italic text-right">
                      {fac.imageNote}
                    </figcaption>
                  )}
                </figure>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-[#1e3835] mb-2.5 group-hover:text-[#6d4f23] transition-colors">
                      {fac.title}
                    </h3>
                    <p className="text-base text-black leading-relaxed mb-4">{fac.desc}</p>
                  </div>

                  <ul className="space-y-2 pt-3.5 border-t border-[#e5e1d8] text-sm sm:text-base text-black">
                    {fac.specs.map((spec, sIdx) => (
                      <li key={sIdx} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-[#c29b38] shrink-0" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Campus Visit Banner */}
          <div className="mt-8 sm:mt-14 bg-[#fbf8f0] border border-[#ebdbb4] rounded-2xl p-5 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6">
            <div className="space-y-1.5 sm:space-y-2 max-w-2xl">
              <span className="text-xs sm:text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Guided Walkthrough</span>
              <h3 className="font-serif font-bold text-xl sm:text-3xl text-[#1e3835]">Schedule a Campus Walkthrough</h3>
              <p className="text-sm sm:text-base text-black leading-relaxed">
                Visit to see our smart classrooms, labs, Ahinsa Pavilion, grounds, and school buses ({settings.officeHours}).
              </p>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 w-full md:w-auto shrink-0">
              <a
                href={settings.enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent justify-center text-xs sm:text-base font-bold !py-2.5 !px-3 sm:!py-3 sm:!px-6 whitespace-nowrap"
              >
                Enquire Now &rarr;
              </a>
              <a href={telHref} className="btn-outline justify-center text-xs sm:text-base font-bold !py-2.5 !px-3 sm:!py-3 sm:!px-6 whitespace-nowrap">
                <span className="sm:hidden">Call Helpline</span>
                <span className="hidden sm:inline">Call {settings.officePhone}</span>
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
