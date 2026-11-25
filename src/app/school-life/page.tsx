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
      title: 'Campus Arrival & Student Reporting',
      desc: 'Students report to campus with organized entry and faculty gate supervision.',
      tag: 'Morning Reporting'
    },
    {
      time: '07:40 AM – 08:00 AM',
      title: 'Morning Assembly, Prayers & Value Reflections',
      desc: 'Disciplined morning assembly starting promptly at 7:40 AM: prayer, shlokas, news briefing, thought of the day, and national anthem.',
      tag: 'Morning Assembly'
    },
    {
      time: '08:00 AM – 08:20 AM',
      title: 'Period 1 (Opening Academic Session)',
      desc: 'First core academic module in smart interactive classrooms while minds are fresh and alert.',
      tag: 'Academic Block 1'
    },
    {
      time: '08:20 AM – 08:35 AM',
      title: 'Short Recess (Healthy Refreshment Break)',
      desc: '15-minute healthy snack and water break to recharge boys for intensive study.',
      tag: 'Short Recess'
    },
    {
      time: '08:35 AM – 11:15 AM',
      title: 'Academic & Laboratory Blocks (Periods 2 to 5)',
      desc: 'Continuous core subject learning across English, Mathematics, Sciences, Social Sciences, Hindi, and Commerce coursework.',
      tag: 'Core Academics'
    },
    {
      time: '11:15 AM – 11:45 AM',
      title: 'Lunch Break & Peer Fellowship',
      desc: 'Wholesome 30-minute lunch break encouraging healthy dietary habits, table etiquette, and camaraderie.',
      tag: 'Lunch Break'
    },
    {
      time: '11:45 AM – 01:00 PM',
      title: 'Applied Practicals & Advanced Modules (Periods 6 & 7)',
      desc: 'Commerce problem-solving, computer lab sessions, library reference study, and advanced academic coursework. Class 12 departs at 1:00 PM.',
      tag: 'Std 12 Dismissal 1:00 PM'
    },
    {
      time: '01:00 PM – 01:40 PM',
      title: 'Co-Curriculars, Sports Coaching & Dispersal',
      desc: 'Period 8 dedicated to physical training, sports, clubs, and co-curricular activities. Classes 1 to 11 depart at 1:40 PM.',
      tag: 'Std 1–11 Dismissal 1:40 PM'
    },
  ];

  const fourHouses = [
    { name: 'Bhakti House', virtue: 'Devotion & Service', color: 'bg-[#fbf8f0] border-[#ebdbb4] text-[#6d4f23]' },
    { name: 'Maitri House', virtue: 'Brotherhood & Fellowship', color: 'bg-[#f0f5f3] border-[#c4dbd5] text-[#1e3835]' },
    { name: 'Shuddhi House', virtue: 'Purity & Moral Integrity', color: 'bg-[#f8f6f8] border-[#e3dae4] text-[#473648]' },
    { name: 'Shaurya House', virtue: 'Courage & Athletic Fortitude', color: 'bg-[#fbf8f0] border-[#ebdbb4] text-[#6d4f23]' },
  ];

  return (
    <>
      {/* Page Title Banner with Genuine School Photograph */}
      <PageBanner
        title="Daily School Life at Tapovan"
        description="A balanced daily timetable combining disciplined morning assembly, smart classroom instruction, practical labs, physical sports, and cultural enrichment."
        image="/assets/images/campus_assembly.jpg"
        alt="Tapovan students during morning assembly"
        breadcrumbs={[{ label: 'School Life & Routine' }]}
      />

      {/* Routine & Timetable */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

            {/* Left Summary Column */}
            <div className="lg:col-span-5 space-y-6">
              <span className="badge-editorial">Daily Timetable</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3835] font-serif leading-tight">
                A Productive, Well-Structured Day (Monday – Saturday)
              </h2>
              <p className="text-black text-base leading-relaxed">
                Our school schedule is designed to maximize morning focus, balancing intensive academic blocks with refreshing physical training, mindful assembly, and healthy breaks.
              </p>

              {/* Verified School Hours Summary Card */}
              <div className="p-6 bg-[#faf9f5] rounded-xl border border-[#e5e1d8] space-y-4 shadow-sm">
                <h4 className="font-bold text-[#1e3835] text-lg flex items-center gap-2 font-serif">
                  <Clock className="w-5 h-5 text-[#c29b38]" /> School &amp; Office Hours
                </h4>
                <div className="text-sm sm:text-base text-black space-y-2.5">
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-2">
                    <span className="text-black font-medium">Morning Reporting:</span>
                    <strong className="text-black text-right">7:30 AM (Assembly 7:40 AM)</strong>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-2">
                    <span className="text-black font-medium">Short Recess:</span>
                    <strong className="text-black">8:20 AM – 8:35 AM</strong>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-2">
                    <span className="text-black font-medium">Lunch Break:</span>
                    <strong className="text-black">11:15 AM – 11:45 AM</strong>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-2">
                    <span className="text-black font-medium">Std 1 to 11 Hours:</span>
                    <strong className="text-black">7:40 AM – 1:40 PM</strong>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-2">
                    <span className="text-black font-medium">Std 12 Hours:</span>
                    <strong className="text-black">7:40 AM – 1:00 PM</strong>
                  </div>
                  <div className="flex justify-between gap-2 border-b border-[#e5e1d8] pb-2">
                    <span className="text-black font-medium">Working Days:</span>
                    <strong className="text-black">Monday to Saturday</strong>
                  </div>
                  <div className="flex justify-between gap-2 pt-0.5">
                    <span className="text-black font-medium">Administrative Office:</span>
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
                <div className="p-4 bg-[#faf9f5] border-t border-[#e5e1d8] text-sm sm:text-base font-bold text-black">
                  Daily Morning Assembly &amp; Yoga on the Green Grounds
                </div>
              </div>

              <div>
                <a
                  href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent text-sm sm:text-base py-3.5 px-6 font-bold inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <GraduationCap className="w-5 h-5" /> Enquire Now &rarr;
                </a>
              </div>
            </div>

            {/* Right Timetable Column */}
            <div className="lg:col-span-7">
              <div className="space-y-3.5">
                {dailySchedule.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl border border-[#e5e1d8] bg-white hover:border-[#2d524f] transition-all shadow-sm"
                  >
                    <div className="shrink-0">
                      <span className="inline-flex items-center text-sm font-mono font-bold text-[#1e3835] bg-[#f0f5f3] border border-[#c4dbd5] px-3 py-1.5 rounded whitespace-nowrap">
                        {item.time}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <h4 className="font-serif font-bold text-[#1e3835] text-base sm:text-lg">
                          {item.title}
                        </h4>
                        <span className="text-xs uppercase font-bold text-[#6d4f23] bg-[#fbf8f0] px-2.5 py-0.5 rounded border border-[#ebdbb4] shrink-0">
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-black leading-relaxed">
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
      <section className="py-20 bg-[#faf9f5] border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="badge-editorial">House System &amp; Culture</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
              Co-Curriculars, Houses &amp; Student Life
            </h2>
            <p className="text-black text-base">
              Cultivating leadership, healthy competition, camaraderie, and team spirit through our four houses.
            </p>
          </div>

          {/* 4 Houses Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {fourHouses.map((house, hIdx) => (
              <div key={hIdx} className={`p-6 rounded-xl border ${house.color} shadow-sm text-center flex flex-col justify-between`}>
                <div>
                  <Shield className="w-8 h-8 mx-auto mb-2" />
                  <h3 className="font-serif font-bold text-xl mb-1">{house.name}</h3>
                  <p className="text-sm font-bold text-black">{house.virtue}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-black/15 text-sm font-bold text-black">
                  Inter-House Sports &amp; Cultural Debates
                </div>
              </div>
            ))}
          </div>

          {/* 3 Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e1d8]">
              <div className="w-12 h-12 rounded-lg bg-[#fbf8f0] text-[#6d4f23] border border-[#ebdbb4] flex items-center justify-center text-xl mb-4 font-bold">
                <Trophy className="w-6 h-6 text-[#c29b38]" />
              </div>
              <h3 className="text-lg font-bold text-[#1e3835] mb-2 font-serif">Sports &amp; Athletics</h3>
              <p className="text-base text-black leading-relaxed mb-4">
                Structured physical training in Volleyball, Badminton, Table Tennis, running track, long jump, and athletic drills to foster stamina, agility, and sportsmanship.
              </p>
              <div className="text-sm font-bold text-[#6d4f23] bg-[#fbf8f0] p-2.5 rounded border border-[#ebdbb4]">
                Daily Guided Physical Education
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e1d8]">
              <div className="w-12 h-12 rounded-lg bg-[#f0f5f3] text-[#1e3835] border border-[#c4dbd5] flex items-center justify-center text-xl mb-4 font-bold">
                <Music className="w-6 h-6 text-[#1e3835]" />
              </div>
              <h3 className="text-lg font-bold text-[#1e3835] mb-2 font-serif">Robotics, Arts &amp; Music</h3>
              <p className="text-base text-black leading-relaxed mb-4">
                Hands-on Robotics and AI workshops, creative Art &amp; Craft studio sessions, vocal music training, and public speaking assemblies hosted in the Ahinsa Pavilion (~250 seating).
              </p>
              <div className="text-sm font-bold text-[#1e3835] bg-[#f0f5f3] p-2.5 rounded border border-[#c4dbd5]">
                Weekly Activity &amp; Club Periods
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-[#e5e1d8]">
              <div className="w-12 h-12 rounded-lg bg-[#f8f6f8] text-[#473648] border border-[#e3dae4] flex items-center justify-center text-xl mb-4 font-bold">
                <Sparkles className="w-6 h-6 text-[#473648]" />
              </div>
              <h3 className="text-lg font-bold text-[#1e3835] mb-2 font-serif">Yoga &amp; Value-Based Living</h3>
              <p className="text-base text-black leading-relaxed mb-4">
                Daily yogic asanas, pranayama, Surya Namaskar, and value reflections instilling honesty, respect for elders, discipline, and emotional balance.
              </p>
              <div className="text-sm font-bold text-[#473648] bg-[#f8f6f8] p-2.5 rounded border border-[#e3dae4]">
                Daily Morning Yogic Meditation
              </div>
            </div>
          </div>

          {/* Genuine Student Life Visual Showcase */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl overflow-hidden border border-[#e5e1d8] shadow-sm bg-white">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <Image
                  src="/assets/images/parade_1.jpg"
                  alt="Students marching in formation during school parade"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 bg-white border-t border-[#e5e1d8] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif font-bold text-base text-[#1e3835]">Disciplined March Past &amp; House Parade</h4>
                  <p className="text-sm font-normal text-black">Cultivating synchrony, leadership, and athletic poise</p>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#6d4f23] bg-[#fbf8f0] px-2.5 py-1 rounded border border-[#ebdbb4]">
                  School Parade
                </span>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#e5e1d8] shadow-sm bg-white">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <Image
                  src="/assets/images/prayer_1.jpg"
                  alt="Aerial view of morning assembly and student prayer"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 bg-white border-t border-[#e5e1d8] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-serif font-bold text-base text-[#1e3835]">Morning Prayer &amp; Assembly Gathering</h4>
                  <p className="text-sm text-black">Daily prayer, shlokas, and mindful start to the academic day</p>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1e3835] bg-[#f0f5f3] px-2.5 py-1 rounded border border-[#c4dbd5]">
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
