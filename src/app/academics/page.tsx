import React from 'react';
import Image from 'next/image';
import PageBanner from '@/components/PageBanner';
import MobileStagesSwitcher, { StageItem } from '@/components/MobileStagesSwitcher';
import { Calendar, BookMarked, Users, CheckCircle, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Academics & CBSE Curriculum | Tapovan Vatsalyadham School',
  description: 'Four-stage CBSE academic curriculum from Class 1 to Class 12 (Commerce Stream), Session 2026-27 calendars, and teaching approach.',
};

export default function AcademicsPage() {
  const stages = [
    {
      tabLabel: 'Primary',
      stage: 'Stage 1',
      range: 'Std 1–5',
      classes: 'Primary Wing (Std 1 to 5)',
      age: 'Min. Age 6+ on 31st March',
      focus: 'Literacy, Math & Core Basics',
      desc: 'Builds strong reading, writing, math, EVS, Hindi, Gujarati, and basic computer skills.',
      subjects: ['English & Reading', 'Mathematics', 'Environmental Studies', 'Hindi & Gujarati', 'Computer Basics', 'Values & PT'],
      border: 'border-[#ebdbb4]',
      badge: 'bg-[#fbf8f0] text-[#6d4f23]',
      accentGold: false,
    },
    {
      tabLabel: 'Middle',
      stage: 'Stage 2',
      range: 'Std 6–8',
      classes: 'Middle Wing (Std 6 to 8)',
      age: 'Classes 6 to 8',
      focus: 'Science, Languages & IT',
      desc: 'Introduces Physics, Chemistry, Biology, Social Science, Sanskrit, IT, and regular sports.',
      subjects: ['English Grammar', 'Mathematics & Geometry', 'General Science', 'Social Sciences', 'Hindi, Gujarati & Sanskrit', 'Computer Science'],
      border: 'border-[#c4dbd5]',
      badge: 'bg-[#f0f5f3] text-[#1e3835]',
      accentGold: false,
    },
    {
      tabLabel: 'Secondary',
      stage: 'Stage 3',
      range: 'Std 9–10',
      classes: 'Secondary Wing (Std 9 & 10)',
      age: 'Classes 9 & 10',
      focus: 'CBSE Board Preparation',
      desc: 'CBSE board coursework with science/math labs, 40+ PC lab, Robotics/AI, and mock tests.',
      subjects: ['English Language & Lit.', 'Math (Standard / Basic)', 'Science (Phy, Chem, Bio)', 'Social Science', 'Hindi / Second Language', 'Information Technology'],
      border: 'border-[#e3dae4]',
      badge: 'bg-[#f8f6f8] text-[#473648]',
      accentGold: false,
    },
    {
      tabLabel: 'Commerce',
      stage: 'Stage 4',
      range: 'Std 11–12',
      classes: 'Senior Secondary (Std 11 & 12)',
      age: 'Commerce Stream Only',
      focus: 'Commerce & Business',
      desc: 'Focused CBSE Commerce stream (Science & Arts are not offered).',
      subjects: ['English Core', 'Accountancy', 'Business Studies', 'Economics', 'Electives (School Norms)', 'Case Studies & Practicals'],
      border: 'border-[#c29b38]',
      badge: 'bg-[#fbf8f0] text-[#6d4f23] font-bold',
      accentGold: true,
    },
  ];

  const mobileStages: StageItem[] = stages.map((s) => ({
    tabLabel: s.tabLabel,
    range: s.range,
    title: s.classes,
    focus: s.focus,
    desc: s.desc,
    subjects: s.subjects,
    accentGold: s.accentGold,
  }));

  return (
    <>
      <PageBanner
        title="Academics & CBSE Curriculum"
        description="CBSE academic progression from Class 1 to Class 12 (Commerce Stream)."
        image="/assets/images/computer_lab_group.jpg"
        alt="Tapovan students and faculty in computer laboratory"
        breadcrumbs={[{ label: 'Academics & Curriculum' }]}
      />

      {/* Teaching Methodology */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-center">

            <div className="lg:col-span-6 space-y-3.5 sm:space-y-5">
              <span className="badge-editorial">How We Teach</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif leading-tight">
                Clear Concepts &amp; Personal Attention
              </h2>
              <p className="text-black text-sm sm:text-[17px] font-normal leading-relaxed">
                Teachers combine disciplined classes with visual and practical learning:
              </p>
              <ul className="space-y-2.5 sm:space-y-3 text-sm sm:text-base font-normal text-black">
                <li className="flex items-start gap-2.5 sm:gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#c29b38] mt-1 shrink-0" />
                  <span><strong>Smart Classrooms:</strong> Interactive digital boards for visual explanation.</span>
                </li>
                <li className="flex items-start gap-2.5 sm:gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#c29b38] mt-1 shrink-0" />
                  <span><strong>Hands-On Labs:</strong> Composite Science, Math, 40+ PC Computer Lab &amp; Robotics/AI.</span>
                </li>
                <li className="flex items-start gap-2.5 sm:gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#c29b38] mt-1 shrink-0" />
                  <span><strong>Regular Assessments:</strong> Frequent tests with remedial help whenever needed.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden shadow-lg border border-[#e5e1d8] bg-slate-100">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/assets/images/science_exhibition.jpg"
                    alt="Faculty mentorship and student academic project presentation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-3 sm:p-4 bg-[#faf9f5] border-t border-[#e5e1d8] text-xs sm:text-sm text-black flex items-center justify-between">
                  <span className="font-bold text-[#1e3835]">Faculty Mentorship &amp; Projects</span>
                  <span className="text-black font-normal">Ratio 1:25</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4-Stage Academic Progression */}
      <section id="stages" className="py-10 sm:py-20 bg-[#faf9f5] border-t border-[#e5e1d8] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="md:text-center max-w-2xl mx-auto mb-6 sm:mb-12 space-y-1.5 sm:space-y-2">
            <span className="badge-editorial">Curriculum</span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif">
              Class 1 to Class 12 Structure
            </h2>
            <p className="text-black text-sm sm:text-base font-normal mt-1">
              Aligned with CBSE and NEP guidelines.
            </p>
          </div>

          {/* Phone: Interactive Tabbed Curriculum Switcher */}
          <MobileStagesSwitcher stages={mobileStages} enquireMode />

          {/* Desktop: 2x2 Detailed Cards */}
          <div className="hidden md:grid md:grid-cols-2 gap-8">
            {stages.map((stg, idx) => (
              <div key={idx} className={`bg-white rounded-xl border ${stg.border} p-6 sm:p-8 shadow-sm flex flex-col justify-between`}>
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`text-xs sm:text-sm font-bold uppercase tracking-wider px-3 py-1 rounded ${stg.badge}`}>
                      {stg.stage} • {stg.age}
                    </span>
                    <span className="text-sm font-mono text-black font-bold">0{idx + 1}</span>
                  </div>
                  <h3 className="font-serif font-bold text-2xl text-[#1e3835] mb-1">{stg.classes}</h3>
                  <div className="text-base font-bold text-[#6d4f23] mb-2">{stg.focus}</div>
                  <p className="text-base font-normal text-black leading-relaxed mb-5">{stg.desc}</p>

                  <div className="space-y-2 pt-4 border-t border-[#e5e1d8]">
                    <div className="text-sm font-bold text-black uppercase tracking-wide">Subjects:</div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm sm:text-base font-normal text-black">
                      {stg.subjects.map((sub, sIdx) => (
                        <li key={sIdx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#c29b38] shrink-0" />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#e5e1d8] flex items-center justify-between text-sm">
                  <span className="text-black font-normal">Monday – Saturday</span>
                  <a
                    href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#6d4f23] hover:underline inline-flex items-center gap-1"
                  >
                    Enquire Now <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Commerce Stream Highlight */}
          <div className="mt-5 sm:mt-8 bg-[#fbf8f0] border border-[#ebdbb4] rounded-xl p-4 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6">
            <div className="space-y-1 max-w-2xl">
              <span className="text-xs sm:text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Std 11 &amp; 12 Note</span>
              <h4 className="font-serif font-bold text-lg sm:text-xl text-[#1e3835]">Commerce Stream Only</h4>
              <p className="text-sm sm:text-base font-normal text-black leading-relaxed">
                Classes 11 &amp; 12 offer only the recognized <strong>CBSE Commerce Stream</strong> (Science &amp; Arts are not offered).
              </p>
            </div>
            <a
              href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent shrink-0 text-sm sm:text-base py-2.5 px-5 sm:py-3 sm:px-6 whitespace-nowrap w-full sm:w-auto justify-center"
            >
              Enquire Now &rarr;
            </a>
          </div>

          {/* Classroom Visuals: Side-by-Side 2-Col Showcase on Phone AND Desktop */}
          <div className="mt-6 sm:mt-12 grid grid-cols-2 gap-2.5 sm:gap-6">
            <div className="rounded-xl overflow-hidden border border-[#e5e1d8] shadow-sm bg-white flex flex-col justify-between">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-slate-900">
                <Image
                  src="/assets/images/reading_1.jpg"
                  alt="Students engaged in classroom reading and literature study"
                  fill
                  sizes="(max-width: 768px) 50vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-2.5 sm:p-4 bg-white border-t border-[#e5e1d8] flex flex-wrap items-center justify-between gap-1.5">
                <div>
                  <h4 className="font-serif font-bold text-xs sm:text-base text-[#1e3835] leading-snug">Reading &amp; Focus</h4>
                  <p className="hidden sm:block text-sm font-normal text-black">Guided reading for language &amp; focus</p>
                </div>
                <span className="hidden sm:inline-block text-xs font-bold uppercase tracking-wider text-[#6d4f23] bg-[#fbf8f0] px-2.5 py-1 rounded border border-[#ebdbb4]">
                  Reading
                </span>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#e5e1d8] shadow-sm bg-white flex flex-col justify-between">
              <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-slate-900">
                <Image
                  src="/assets/images/presentation_1.jpg"
                  alt="Student delivering presentation in smart interactive classroom"
                  fill
                  sizes="(max-width: 768px) 50vw, 50vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-2.5 sm:p-4 bg-white border-t border-[#e5e1d8] flex flex-wrap items-center justify-between gap-1.5">
                <div>
                  <h4 className="font-serif font-bold text-xs sm:text-base text-[#1e3835] leading-snug">Presentations</h4>
                  <p className="hidden sm:block text-sm font-normal text-black">Building stage confidence and speaking skills</p>
                </div>
                <span className="hidden sm:inline-block text-xs font-bold uppercase tracking-wider text-[#1e3835] bg-[#f0f5f3] px-2.5 py-1 rounded border border-[#c4dbd5]">
                  Speaking
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Documents: 2x2 Compact Tile Grid on Phone, 4-Col Row on Desktop */}
      <section id="documents" className="py-10 sm:py-20 bg-white border-t border-[#e5e1d8] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2d524f] rounded-2xl border border-[#355653] p-5 sm:p-12 text-white shadow-xl">
            <div className="max-w-3xl space-y-1.5 sm:space-y-2 mb-5 sm:mb-8">
              <span className="badge-editorial bg-[#fbf8f0] text-[#6d4f23] border-none">
                Session 2026–27
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-serif">
                Calendars, Book Lists &amp; Staff Details
              </h2>
              <p className="text-white text-sm sm:text-base font-normal">
                Download official PDF copies below:
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
              <a href="/assets/docs/academic-calendar-2025-26.pdf" target="_blank" className="bg-white/15 hover:bg-white/25 p-3.5 sm:p-5 rounded-lg border border-white/25 transition-all text-left group">
                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-[#dfc488] mb-1.5 sm:mb-2 group-hover:scale-105 transition-transform" />
                <div className="font-bold text-xs sm:text-base text-white">Academic Calendar</div>
                <div className="text-[11px] sm:text-sm text-white/90 mt-0.5">2026–27 PDF</div>
              </a>

              <a href="/assets/docs/annual-holiday-list-2025-26.pdf" target="_blank" className="bg-white/15 hover:bg-white/25 p-3.5 sm:p-5 rounded-lg border border-white/25 transition-all text-left group">
                <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-[#dfc488] mb-1.5 sm:mb-2 group-hover:scale-105 transition-transform" />
                <div className="font-bold text-xs sm:text-base text-white">Holiday List</div>
                <div className="text-[11px] sm:text-sm text-white/90 mt-0.5">Official Holidays</div>
              </a>

              <a href="/assets/docs/book-list-2025-26.pdf" target="_blank" className="bg-white/15 hover:bg-white/25 p-3.5 sm:p-5 rounded-lg border border-white/25 transition-all text-left group">
                <BookMarked className="w-5 h-5 sm:w-6 sm:h-6 text-[#dfc488] mb-1.5 sm:mb-2 group-hover:scale-105 transition-transform" />
                <div className="font-bold text-xs sm:text-base text-white">Book List</div>
                <div className="text-[11px] sm:text-sm text-white/90 mt-0.5">NCERT Books</div>
              </a>

              <a href="/assets/docs/teaching-staff-details.pdf" target="_blank" className="bg-white/15 hover:bg-white/25 p-3.5 sm:p-5 rounded-lg border border-white/25 transition-all text-left group">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-[#dfc488] mb-1.5 sm:mb-2 group-hover:scale-105 transition-transform" />
                <div className="font-bold text-xs sm:text-base text-white">Faculty Roster</div>
                <div className="text-[11px] sm:text-sm text-white/90 mt-0.5">Teachers PDF</div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
