import React from 'react';
import Image from 'next/image';
import PageBanner from '@/components/PageBanner';
import {
  Trophy,
  Clock,
  Music,
  GraduationCap,
  Sparkles,
  Shield
} from 'lucide-react';
import { getDailySchedule, getSiteSettings } from '@/sanity/lib/data';

export const revalidate = 60;

export const metadata = {
  title: 'School Life & Daily Timetable | Tapovan Vatsalyadham School',
  description: 'Daily routine, Monday to Saturday timetable, morning assembly, sports training, and four houses system at Tapovan Vatsalyadham School.',
};

export default async function SchoolLifePage() {
  const [dailySchedule, settings] = await Promise.all([
    getDailySchedule(),
    getSiteSettings(),
  ]);

  const houseColors = [
    'bg-[#fbf8f0] border-[#ebdbb4] text-[#6d4f23]',
    'bg-[#f0f5f3] border-[#c4dbd5] text-[#1e3835]',
    'bg-[#f8f6f8] border-[#e3dae4] text-[#473648]',
    'bg-[#fbf8f0] border-[#ebdbb4] text-[#6d4f23]',
  ];
  const fourHouses = settings.schoolHouses.map((h, idx) => ({
    ...h,
    color: houseColors[idx % houseColors.length],
  }));

  const pillarThemes = [
    { icon: Trophy, iconWrap: 'bg-[#fbf8f0] text-[#6d4f23] border-[#ebdbb4]', iconColor: 'text-[#c29b38]' },
    { icon: Music, iconWrap: 'bg-[#f0f5f3] text-[#1e3835] border-[#c4dbd5]', iconColor: 'text-[#1e3835]' },
    { icon: Sparkles, iconWrap: 'bg-[#f8f6f8] text-[#473648] border-[#e3dae4]', iconColor: 'text-[#473648]' },
  ];
  const activityPillars = settings.schoolActivityPillars.map((p, idx) => ({
    ...p,
    ...pillarThemes[idx % pillarThemes.length],
  }));

  return (
    <>
      <PageBanner
        title="Daily School Life at Tapovan"
        description="Our Monday to Saturday schedule: assembly, smart classes, labs, and sports."
        image={settings.schoolLifeBannerImage}
        alt="Tapovan students during morning assembly"
        breadcrumbs={[{ label: 'School Life & Routine' }]}
      />

      {/* Routine & Timetable */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* Left Summary Column */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-6">
              <span className="badge-editorial">Daily Timetable</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif leading-tight">
                A Structured Day (Monday – Saturday)
              </h2>
              <p className="text-black text-sm sm:text-base leading-relaxed">
                Morning hours focus on core study, balanced with assembly, healthy breaks, and afternoon sports.
              </p>

              {/* School & Office Hours Card */}
              <div className="p-4 sm:p-6 bg-[#faf9f5] rounded-xl border border-[#e5e1d8] space-y-3 sm:space-y-4 shadow-xs">
                <h4 className="font-bold text-[#1e3835] text-base sm:text-lg flex items-center gap-2 font-serif">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#c29b38]" /> School &amp; Office Hours
                </h4>
                <div className="text-xs sm:text-base text-black space-y-2">
                  {settings.schoolTimings.map((item, idx) => {
                    const isLast = idx === settings.schoolTimings.length - 1;
                    return (
                      <div
                        key={idx}
                        className={`flex justify-between gap-2 ${
                          isLast ? 'pt-0.5' : 'border-b border-[#e5e1d8] pb-1.5'
                        }`}
                      >
                        <span className="font-medium">{item.label}:</span>
                        <strong className={`text-right ${isLast ? 'text-[#6d4f23]' : ''}`}>
                          {item.value}
                        </strong>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Photo Card */}
              <div className="rounded-xl overflow-hidden border border-[#e5e1d8] shadow-sm bg-slate-100">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={settings.schoolLifeYogaImage}
                    alt="Students practicing morning yoga assembly"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-3 sm:p-4 bg-[#faf9f5] border-t border-[#e5e1d8] text-xs sm:text-base font-bold text-black">
                  Daily Morning Assembly &amp; Yoga on Campus Grounds
                </div>
              </div>

              <div>
                <a
                  href={settings.enquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent w-full sm:w-auto justify-center text-sm sm:text-base py-3 sm:py-3.5 px-6 font-bold inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <GraduationCap className="w-5 h-5" /> Enquire Now &rarr;
                </a>
              </div>
            </div>

            {/* Right Timetable Column */}
            <div className="lg:col-span-7">
              {/* Phone: Continuous Vertical Timeline Rail (No 8 repeated boxes) */}
              <div className="lg:hidden relative border-l-2 border-[#c29b38] ml-2.5 pl-5 space-y-5 py-1">
                {dailySchedule.map((item) => (
                  <div key={item.time} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full bg-[#2d524f] ring-4 ring-white border border-[#c29b38]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-0.5">
                      <span className="text-xs font-mono font-bold text-[#1e3835] bg-[#f0f5f3] border border-[#c4dbd5] px-2 py-0.5 rounded">
                        {item.time}
                      </span>
                      {item.tag && (
                        <span className="text-[11px] font-bold text-[#6d4f23]">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <h4 className="font-serif font-bold text-[#1e3835] text-base leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-sm text-black leading-snug mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Desktop: Cards Stack */}
              <div className="hidden lg:block space-y-3.5">
                {dailySchedule.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-row items-start gap-4 p-5 rounded-xl border border-[#e5e1d8] bg-white hover:border-[#2d524f] transition-all shadow-sm"
                  >
                    <div className="shrink-0">
                      <span className="inline-flex items-center text-sm font-mono font-bold text-[#1e3835] bg-[#f0f5f3] border border-[#c4dbd5] px-3 py-1.5 rounded whitespace-nowrap">
                        {item.time}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h4 className="font-serif font-bold text-[#1e3835] text-lg">
                          {item.title}
                        </h4>
                        {item.tag && (
                          <span className="text-xs uppercase font-bold text-[#6d4f23] bg-[#fbf8f0] px-2.5 py-0.5 rounded border border-[#ebdbb4] shrink-0">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <p className="text-base text-black leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* House System & Pillars of Student Life */}
      <section className="py-10 sm:py-20 bg-[#faf9f5] border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="md:text-center max-w-2xl mx-auto mb-6 sm:mb-14 space-y-1.5 sm:space-y-2">
            <span className="badge-editorial">House System &amp; Culture</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
              Co-Curriculars, Houses &amp; Student Life
            </h2>
            <p className="text-black text-sm sm:text-base">
              Inter-house sports, debates, and cultural competitions across four houses.
            </p>
          </div>

          {/* 4 Houses Grid: 2x2 Compact Crests on Phone, 4-Column Row on Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6 mb-6 sm:mb-12">
            {fourHouses.map((house) => (
              <div key={house.name} className={`p-3.5 sm:p-6 rounded-xl border ${house.color} shadow-xs text-center flex flex-col justify-center`}>
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1.5 sm:mb-2" />
                <h3 className="font-serif font-bold text-base sm:text-xl mb-0.5 sm:mb-1">{house.name}</h3>
                <p className="text-xs sm:text-sm font-bold text-black">{house.virtue}</p>
              </div>
            ))}
          </div>

          {/* 3 Pillars: Unified Sheet on Phone, 3-Column Cards on Laptop */}
          <div className="md:hidden bg-white rounded-xl border border-[#e5e1d8] divide-y divide-[#e5e1d8] overflow-hidden shadow-xs">
            {activityPillars.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div key={pillar.title} className="p-4 flex items-start gap-3.5">
                  <div className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${pillar.iconWrap}`}>
                    <IconComp className={`w-5 h-5 ${pillar.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1e3835] font-serif">{pillar.title}</h3>
                    <p className="text-sm text-black leading-relaxed mt-0.5">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {activityPillars.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <div key={pillar.title} className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e1d8]">
                  <div className={`w-12 h-12 rounded-lg border flex items-center justify-center mb-4 font-bold ${pillar.iconWrap}`}>
                    <IconComp className={`w-6 h-6 ${pillar.iconColor}`} />
                  </div>
                  <h3 className="text-lg font-bold text-[#1e3835] mb-2 font-serif">{pillar.title}</h3>
                  <p className="text-base text-black leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Visual Showcase: 2-Col Side-by-Side Row on BOTH Phone & Desktop */}
          <div className="mt-6 sm:mt-12 grid grid-cols-2 gap-2.5 sm:gap-6">
            <div className="rounded-xl overflow-hidden border border-[#e5e1d8] shadow-sm bg-white flex flex-col justify-between">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-[#ece8df]">
                <Image
                  src={settings.schoolLifeParadeImage}
                  alt="Students marching in formation during school parade"
                  fill
                  sizes="(max-width: 768px) 50vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-2.5 sm:p-4 bg-white border-t border-[#e5e1d8]">
                <h4 className="font-serif font-bold text-xs sm:text-base text-[#1e3835]">March Past &amp; Parade</h4>
                <p className="hidden sm:block text-sm font-normal text-black mt-0.5">Building teamwork, discipline, and poise.</p>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#e5e1d8] shadow-sm bg-white flex flex-col justify-between">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-[#ece8df]">
                <Image
                  src={settings.schoolLifePrayerImage}
                  alt="Aerial view of morning assembly and student prayer"
                  fill
                  sizes="(max-width: 768px) 50vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-2.5 sm:p-4 bg-white border-t border-[#e5e1d8]">
                <h4 className="font-serif font-bold text-xs sm:text-base text-[#1e3835]">Morning Assembly</h4>
                <p className="hidden sm:block text-sm text-black mt-0.5">Daily prayers and shlokas to begin the school day.</p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
