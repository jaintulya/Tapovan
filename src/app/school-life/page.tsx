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

export const metadata = {
  title: 'School Life & Daily Timetable | Tapovan Vatsalyadham School',
  description: 'Daily routine, Monday to Saturday timetable, morning assembly, sports training, and four houses system at Tapovan Vatsalyadham School.',
};

export default function SchoolLifePage() {
  const dailySchedule = [
    {
      time: '07:30 AM',
      title: 'Campus Arrival & Reporting',
      desc: 'Students arrive on campus under faculty supervision.',
      tag: 'Reporting'
    },
    {
      time: '07:40 AM – 08:00 AM',
      title: 'Morning Assembly & Prayers',
      desc: 'Prayers, shlokas, news briefing, thought of the day, and national anthem.',
      tag: 'Assembly'
    },
    {
      time: '08:00 AM – 08:20 AM',
      title: 'Period 1 (Opening Session)',
      desc: 'First core academic period in smart interactive classrooms.',
      tag: 'Block 1'
    },
    {
      time: '08:20 AM – 08:35 AM',
      title: 'Short Recess',
      desc: '15-minute snack and water break.',
      tag: 'Recess'
    },
    {
      time: '08:35 AM – 11:15 AM',
      title: 'Academics & Labs (Periods 2–5)',
      desc: 'Core lessons in English, Maths, Sciences, Social Sciences, Hindi, and Commerce.',
      tag: 'Core Study'
    },
    {
      time: '11:15 AM – 11:45 AM',
      title: 'Lunch Break',
      desc: '30-minute lunch break with peers.',
      tag: 'Lunch'
    },
    {
      time: '11:45 AM – 01:00 PM',
      title: 'Practicals & Modules (Periods 6–7)',
      desc: 'Commerce problem-solving, computer labs, and library study. Std 12 ends at 1:00 PM.',
      tag: 'Std 12: 1:00 PM'
    },
    {
      time: '01:00 PM – 01:40 PM',
      title: 'Sports Coaching & Dispersal',
      desc: 'Physical training, sports coaching, and clubs. Std 1–11 end at 1:40 PM.',
      tag: 'Std 1–11: 1:40 PM'
    },
  ];

  const fourHouses = [
    { name: 'Bhakti House', virtue: 'Devotion & Service', color: 'bg-[#fbf8f0] border-[#ebdbb4] text-[#6d4f23]' },
    { name: 'Maitri House', virtue: 'Brotherhood & Care', color: 'bg-[#f0f5f3] border-[#c4dbd5] text-[#1e3835]' },
    { name: 'Shuddhi House', virtue: 'Purity & Integrity', color: 'bg-[#f8f6f8] border-[#e3dae4] text-[#473648]' },
    { name: 'Shaurya House', virtue: 'Courage & Grit', color: 'bg-[#fbf8f0] border-[#ebdbb4] text-[#6d4f23]' },
  ];

  const activityPillars = [
    {
      title: 'Sports & Athletics',
      desc: 'Daily coaching in Volleyball, Badminton, Table Tennis, athletics, and long jump.',
      tag: 'Daily Physical Education',
      icon: Trophy,
      iconWrap: 'bg-[#fbf8f0] text-[#6d4f23] border-[#ebdbb4]',
      iconColor: 'text-[#c29b38]',
      tagStyle: 'text-[#6d4f23] bg-[#fbf8f0] border-[#ebdbb4]',
    },
    {
      title: 'Robotics, Arts & Music',
      desc: 'Robotics and AI workshops, art studio, vocal music, and assemblies in the Ahinsa Pavilion.',
      tag: 'Weekly Club Periods',
      icon: Music,
      iconWrap: 'bg-[#f0f5f3] text-[#1e3835] border-[#c4dbd5]',
      iconColor: 'text-[#1e3835]',
      tagStyle: 'text-[#1e3835] bg-[#f0f5f3] border-[#c4dbd5]',
    },
    {
      title: 'Yoga & Value Living',
      desc: 'Daily yoga, pranayama, Surya Namaskar, and moral value talks.',
      tag: 'Daily Morning Meditation',
      icon: Sparkles,
      iconWrap: 'bg-[#f8f6f8] text-[#473648] border-[#e3dae4]',
      iconColor: 'text-[#473648]',
      tagStyle: 'text-[#473648] bg-[#f8f6f8] border-[#e3dae4]',
    },
  ];

  return (
    <>
      <PageBanner
        title="Daily School Life at Tapovan"
        description="Our Monday to Saturday schedule: assembly, smart classes, labs, and sports."
        image="/assets/images/campus_assembly.jpg"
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
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-1.5">
                    <span className="font-medium">Morning Reporting:</span>
                    <strong className="text-right">7:30 AM (Assembly 7:40 AM)</strong>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-1.5">
                    <span className="font-medium">Short Recess:</span>
                    <strong>8:20 AM – 8:35 AM</strong>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-1.5">
                    <span className="font-medium">Lunch Break:</span>
                    <strong>11:15 AM – 11:45 AM</strong>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-1.5">
                    <span className="font-medium">Std 1 to 11:</span>
                    <strong>7:40 AM – 1:40 PM</strong>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-1.5">
                    <span className="font-medium">Std 12:</span>
                    <strong>7:40 AM – 1:00 PM</strong>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-1.5">
                    <span className="font-medium">Working Days:</span>
                    <strong>Monday to Saturday</strong>
                  </div>
                  <div className="flex justify-between gap-2 pt-0.5">
                    <span className="font-medium">School Office:</span>
                    <strong className="text-[#6d4f23]">9:00 AM – 2:00 PM</strong>
                  </div>
                </div>
              </div>

              {/* Photo Card */}
              <div className="rounded-xl overflow-hidden border border-[#e5e1d8] shadow-sm bg-slate-100">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/assets/images/yoga_aerial.jpg"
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
                  href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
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
                      <span className="text-[11px] font-bold uppercase text-[#6d4f23]">
                        {item.tag}
                      </span>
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
                        <span className="text-xs uppercase font-bold text-[#6d4f23] bg-[#fbf8f0] px-2.5 py-0.5 rounded border border-[#ebdbb4] shrink-0">
                          {item.tag}
                        </span>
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
              Building teamwork and healthy competition across our four houses.
            </p>
          </div>

          {/* 4 Houses Grid: 2x2 Compact Crests on Phone, 4-Column Row on Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6 mb-6 sm:mb-12">
            {fourHouses.map((house) => (
              <div key={house.name} className={`p-3.5 sm:p-6 rounded-xl border ${house.color} shadow-xs text-center flex flex-col justify-between`}>
                <div>
                  <Shield className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-1.5 sm:mb-2" />
                  <h3 className="font-serif font-bold text-base sm:text-xl mb-0.5 sm:mb-1">{house.name}</h3>
                  <p className="text-xs sm:text-sm font-bold text-black">{house.virtue}</p>
                </div>
                <div className="hidden sm:block mt-4 pt-3 border-t border-black/15 text-sm font-bold text-black">
                  Inter-House Sports &amp; Cultural Debates
                </div>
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
                <div key={pillar.title} className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e1d8] flex flex-col justify-between">
                  <div>
                    <div className={`w-12 h-12 rounded-lg border flex items-center justify-center mb-4 font-bold ${pillar.iconWrap}`}>
                      <IconComp className={`w-6 h-6 ${pillar.iconColor}`} />
                    </div>
                    <h3 className="text-lg font-bold text-[#1e3835] mb-2 font-serif">{pillar.title}</h3>
                    <p className="text-base text-black leading-relaxed mb-4">{pillar.desc}</p>
                  </div>
                  <div className={`text-sm font-bold p-2.5 rounded border ${pillar.tagStyle}`}>
                    {pillar.tag}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Visual Showcase: 2-Col Side-by-Side Row on BOTH Phone & Desktop */}
          <div className="mt-6 sm:mt-12 grid grid-cols-2 gap-2.5 sm:gap-6">
            <div className="rounded-xl overflow-hidden border border-[#e5e1d8] shadow-sm bg-white flex flex-col justify-between">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-slate-900">
                <Image
                  src="/assets/images/parade_1.jpg"
                  alt="Students marching in formation during school parade"
                  fill
                  sizes="(max-width: 768px) 50vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-2.5 sm:p-4 bg-white border-t border-[#e5e1d8] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif font-bold text-xs sm:text-base text-[#1e3835]">March Past &amp; Parade</h4>
                  <p className="hidden sm:block text-sm font-normal text-black">Building teamwork, discipline, and poise.</p>
                </div>
                <span className="hidden sm:inline-block text-xs font-bold uppercase tracking-wider text-[#6d4f23] bg-[#fbf8f0] px-2.5 py-1 rounded border border-[#ebdbb4]">
                  School Parade
                </span>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#e5e1d8] shadow-sm bg-white flex flex-col justify-between">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-slate-900">
                <Image
                  src="/assets/images/prayer_1.jpg"
                  alt="Aerial view of morning assembly and student prayer"
                  fill
                  sizes="(max-width: 768px) 50vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-2.5 sm:p-4 bg-white border-t border-[#e5e1d8] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif font-bold text-xs sm:text-base text-[#1e3835]">Morning Assembly</h4>
                  <p className="hidden sm:block text-sm text-black">Daily prayers and shlokas to begin the school day.</p>
                </div>
                <span className="hidden sm:inline-block text-xs font-bold uppercase tracking-wider text-[#1e3835] bg-[#f0f5f3] px-2.5 py-1 rounded border border-[#c4dbd5]">
                  Morning Assembly
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
