import React from 'react';
import Image from 'next/image';
import PageBanner from '@/components/PageBanner';
import { CheckCircle, BookOpen, Landmark } from 'lucide-react';

export const metadata = {
  title: 'Campus Infrastructure & Facilities | Tapovan Vatsalyadham School',
  description:
    'Campus facilities at Tapovan Vatsalyadham School: Composite & Math Labs, Computer Lab (40+ workstations), Library (1000+ books), Ahinsa Pavilion (~250 seating), Sports Ground, Special Activities, and School Bus Transport.',
};

interface FacilityItem {
  id: string;
  title: string;
  category: string;
  image: string;
  desc: string;
  specs: string[];
}

export default function FacilitiesPage() {
  const facilities: FacilityItem[] = [
    {
      id: 'laboratories',
      title: 'Composite, Computer & Mathematics Laboratories',
      category: 'Practical Learning',
      image: '/assets/images/science_lab_students_1.jpg',
      desc: 'Hands-on Physics, Chemistry, Biology, and Mathematics labs supervised by faculty.',
      specs: ['Composite Science Lab', 'Computer Lab', 'Mathematics Lab'],
    },
    {
      id: 'computer-lab',
      title: 'Computer Laboratory (40+ Workstations)',
      category: 'Digital Literacy',
      image: '/assets/images/computer_lab_students_1.jpg',
      desc: '40+ student workstations with fiber internet for supervised digital learning.',
      specs: ['40+ PCs', 'Fiber Internet', 'Guided IT Lab', 'Digital Skills'],
    },
    {
      id: 'library',
      title: 'School Library & Academic Reading Center',
      category: 'Books & Reference',
      image: '', // Left empty as requested
      desc: 'Quiet reading room with 1,000+ books, NCERT references, and seating for 50 students.',
      specs: ['1,000+ Books & Journals', '50-Seat Reading Room', 'NCERT References', 'Reading Periods'],
    },
    {
      id: 'ahinsa-pavilion',
      title: 'Ahinsa Pavilion (Multipurpose Assembly Hall)',
      category: 'Events & Culture',
      image: '', // Left empty as requested
      desc: '250-seat hall for morning prayers, shloka recitals, debates, and school events.',
      specs: ['~250 Seating', 'Stage & Acoustic Audio', 'Morning Assemblies', 'Cultural Programs'],
    },
    {
      id: 'sports-ground',
      title: 'Sports Facilities & Athletics Ground',
      category: 'Athletics & Games',
      image: '/assets/images/sports_ground.jpg',
      desc: 'Grounds and courts for Volleyball, Badminton, Table Tennis, athletics, and long jump.',
      specs: ['Volleyball & Badminton', 'Table Tennis', 'Running Track & Long Jump'],
    },
    {
      id: 'special-activities',
      title: 'Special Activities (Music, Art & Robotics/AI)',
      category: 'Creative & Tech Arts',
      image: '/assets/images/school_activity.jpg',
      desc: 'Guided training in vocal & instrumental music, art studio, robotics, and AI.',
      specs: ['Vocal & Music', 'Art & Craft', 'Robotics & AI', 'Creative Clubs'],
    },
    {
      id: 'transport',
      title: 'Transport Facilities (School Bus Fleet)',
      category: 'Safe Transportation',
      image: '/assets/images/tapovan_school_bus.jpg',
      desc: 'Safe school buses covering major routes across Ahmedabad and Gandhinagar.',
      specs: ['Daily Bus Fleet', 'Ahmedabad Routes', 'Gandhinagar Routes'],
    },
  ];

  const [labs, pcLab, library, pavilion, sports, arts, transport] = facilities;

  return (
    <>
      <PageBanner
        title="Campus Infrastructure & Facilities"
        description="Smart classrooms, science and computer labs, library, Ahinsa Pavilion, sports grounds, and school buses."
        image="/assets/images/school_building.jpg"
        alt="Tapovan Vatsalyadham Academic Campus Building"
        breadcrumbs={[{ label: 'Campus Facilities' }]}
      />

      <section className="py-10 sm:py-20 bg-[#faf9f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="md:text-center max-w-2xl mx-auto mb-6 sm:mb-14 space-y-1.5 sm:space-y-2.5">
            <span className="badge-editorial">Campus Spaces</span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif">
              Campus Infrastructure &amp; Facilities
            </h2>
            <p className="text-black text-sm sm:text-base leading-relaxed">
              Seven dedicated facilities built for daily learning, sports, and student safety.
            </p>
          </div>

          {/* Phone Showcase (md:hidden): Vertical alternating magazine layout, Title -> Photo -> Details, dense balanced tags */}
          <div className="md:hidden space-y-6">

            {/* Labs — Wide Editorial Feature */}
            <article id={labs.id} className="space-y-2.5 pb-5 border-b border-[#e5e1d8]">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#6d4f23] block">
                {labs.category}
              </span>
              <h3 className="text-xl font-serif font-bold text-[#1e3835] leading-snug">
                {labs.title}
              </h3>
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#ece8df] shadow-sm border border-[#e5e1d8]">
                <Image src={labs.image} alt={labs.title} fill priority sizes="100vw" className="object-cover" />
              </div>
              <p className="text-sm text-black leading-relaxed">{labs.desc}</p>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {labs.specs.map((spec) => (
                  <span key={spec} className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e3835] bg-white border border-[#e5e1d8] px-2.5 py-1 rounded-md">
                    <CheckCircle className="w-3.5 h-3.5 text-[#c29b38] shrink-0" />
                    {spec}
                  </span>
                ))}
              </div>
            </article>

            {/* Computer Lab — Asymmetric Split Media Card */}
            <article id={pcLab.id} className="bg-white rounded-2xl border border-[#e5e1d8] p-4 shadow-xs space-y-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#6d4f23]">
                  {pcLab.category}
                </span>
                <h3 className="text-lg font-serif font-bold text-[#1e3835] leading-snug mt-0.5">
                  {pcLab.title}
                </h3>
              </div>
              <div className="flex items-center gap-3.5">
                <div className="relative w-28 h-24 rounded-xl overflow-hidden shrink-0 bg-[#ece8df] border border-[#e5e1d8]">
                  <Image src={pcLab.image} alt={pcLab.title} fill priority sizes="120px" className="object-cover" />
                </div>
                <p className="text-sm text-black leading-snug flex-1">{pcLab.desc}</p>
              </div>
              <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-[#f0ece1]">
                {pcLab.specs.map((spec) => (
                  <span key={spec} className="inline-flex items-center gap-1.5 text-xs font-semibold text-black bg-[#faf9f5] border border-[#e5e1d8] px-2.5 py-1.5 rounded-md">
                    <CheckCircle className="w-3.5 h-3.5 text-[#c29b38] shrink-0" />
                    <span>{spec}</span>
                  </span>
                ))}
              </div>
            </article>

            {/* Library & Ahinsa Pavilion — Warm Accent Callouts */}
            <div className="space-y-3">
              <article id={library.id} className="bg-[#fbf8f0] border-l-4 border-[#c29b38] rounded-r-2xl p-4 shadow-xs space-y-2.5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#ebdbb4] flex items-center justify-center text-[#6d4f23] shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#6d4f23]">
                      {library.category}
                    </span>
                    <h3 className="text-lg font-serif font-bold text-[#1e3835] leading-snug">
                      {library.title}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-black leading-snug">{library.desc}</p>
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  {library.specs.map((spec) => (
                    <span key={spec} className="text-xs font-bold text-[#6d4f23] bg-white border border-[#ebdbb4] px-2.5 py-1.5 rounded-md">
                      {spec}
                    </span>
                  ))}
                </div>
              </article>

              <article id={pavilion.id} className="bg-[#f0f5f3] border-l-4 border-[#2d524f] rounded-r-2xl p-4 shadow-xs space-y-2.5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#c4dbd5] flex items-center justify-center text-[#1e3835] shrink-0">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#1e3835]">
                      {pavilion.category}
                    </span>
                    <h3 className="text-lg font-serif font-bold text-[#1e3835] leading-snug">
                      {pavilion.title}
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-black leading-snug">{pavilion.desc}</p>
                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  {pavilion.specs.map((spec) => (
                    <span key={spec} className="text-xs font-bold text-[#1e3835] bg-white border border-[#c4dbd5] px-2.5 py-1.5 rounded-md">
                      {spec}
                    </span>
                  ))}
                </div>
              </article>
            </div>

            {/* Sports Ground — Wide Editorial Feature */}
            <article id={sports.id} className="space-y-2.5 pt-1 pb-5 border-b border-[#e5e1d8]">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#6d4f23] block">
                {sports.category}
              </span>
              <h3 className="text-xl font-serif font-bold text-[#1e3835] leading-snug">
                {sports.title}
              </h3>
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#ece8df] shadow-sm border border-[#e5e1d8]">
                <Image src={sports.image} alt={sports.title} fill sizes="100vw" className="object-cover" />
              </div>
              <p className="text-sm text-black leading-relaxed">{sports.desc}</p>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {sports.specs.map((spec) => (
                  <span key={spec} className="inline-flex items-center gap-1 text-xs font-semibold text-[#1e3835] bg-white border border-[#e5e1d8] px-2.5 py-1 rounded-md">
                    <CheckCircle className="w-3.5 h-3.5 text-[#c29b38] shrink-0" />
                    {spec}
                  </span>
                ))}
              </div>
            </article>

            {/* Special Activities — Reversed Split Media Card */}
            <article id={arts.id} className="bg-white rounded-2xl border border-[#e5e1d8] p-4 shadow-xs space-y-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#6d4f23]">
                  {arts.category}
                </span>
                <h3 className="text-lg font-serif font-bold text-[#1e3835] leading-snug mt-0.5">
                  {arts.title}
                </h3>
              </div>
              <div className="flex items-center gap-3.5">
                <p className="text-sm text-black leading-snug flex-1">{arts.desc}</p>
                <div className="relative w-28 h-24 rounded-xl overflow-hidden shrink-0 bg-[#ece8df] border border-[#e5e1d8]">
                  <Image src={arts.image} alt={arts.title} fill sizes="120px" className="object-cover" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1.5 pt-2 border-t border-[#f0ece1]">
                {arts.specs.map((spec) => (
                  <span key={spec} className="inline-flex items-center gap-1.5 text-xs font-semibold text-black bg-[#faf9f5] border border-[#e5e1d8] px-2.5 py-1.5 rounded-md">
                    <CheckCircle className="w-3.5 h-3.5 text-[#c29b38] shrink-0" />
                    <span>{spec}</span>
                  </span>
                ))}
              </div>
            </article>

            {/* Transport — Forest Spotlight Banner */}
            <article id={transport.id} className="bg-[#1e3835] text-white rounded-2xl overflow-hidden shadow-md border border-[#2c534f] p-4 space-y-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#dfc488]">
                  {transport.category}
                </span>
                <h3 className="text-xl font-serif font-bold text-white leading-snug mt-0.5">
                  {transport.title}
                </h3>
              </div>
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#284643]">
                <Image src={transport.image} alt={transport.title} fill sizes="100vw" className="object-cover" />
              </div>
              <p className="text-sm text-white/95 leading-snug">{transport.desc}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {transport.specs.map((spec) => (
                  <span key={spec} className="inline-flex items-center gap-1 text-xs font-bold text-[#1e3835] bg-[#dfc488] px-2.5 py-1 rounded-md">
                    <CheckCircle className="w-3.5 h-3.5 text-[#1e3835] shrink-0" />
                    {spec}
                  </span>
                ))}
              </div>
            </article>

          </div>

          {/* Desktop: Clean 3-Column Facility Grid (No repetitive footer bars or database prefixes) */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac) => (
              <div
                key={fac.id}
                id={fac.id}
                className="bg-white rounded-xl border border-[#e5e1d8] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group scroll-mt-24"
              >
                {fac.image ? (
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
                ) : (
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#fbf9f4] border-b border-[#e5e1d8] flex flex-col items-center justify-center p-6 text-center select-none">
                    <div className="w-12 h-12 rounded-full bg-[#ede7d8] border border-[#d8cfbc] flex items-center justify-center text-[#1e3835] mb-2 shadow-xs">
                      {fac.id === 'library' ? (
                        <BookOpen className="w-6 h-6 text-[#1e3835]" />
                      ) : (
                        <Landmark className="w-6 h-6 text-[#1e3835]" />
                      )}
                    </div>
                    <span className="text-base font-serif font-bold text-[#1e3835]">
                      {fac.title}
                    </span>
                    <span className="text-sm text-black mt-1 font-medium">
                      {fac.id === 'library'
                        ? '1,000+ Books & Journals • 50 Seating Capacity'
                        : 'Ahinsa Pavilion • ~250 Seating Auditorium'}
                    </span>
                    <span className="absolute top-3 left-3 bg-[#1e3835]/95 text-white text-xs font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                      {fac.category}
                    </span>
                  </div>
                )}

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
                Visit to see our smart classrooms, labs, Ahinsa Pavilion, grounds, and school buses (Mon–Sat, 9:00 AM – 2:00 PM).
              </p>
            </div>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 w-full md:w-auto shrink-0">
              <a
                href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent justify-center text-xs sm:text-base font-bold !py-2.5 !px-3 sm:!py-3 sm:!px-6 whitespace-nowrap"
              >
                Enquire Now &rarr;
              </a>
              <a href="tel:+919104399672" className="btn-outline justify-center text-xs sm:text-base font-bold !py-2.5 !px-3 sm:!py-3 sm:!px-6 whitespace-nowrap">
                <span className="sm:hidden">Call Helpline</span>
                <span className="hidden sm:inline">Call +91 9104399672</span>
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
