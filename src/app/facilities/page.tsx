import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PageBanner from '@/components/PageBanner';
import MobileFacilitiesDeck, { FacilityItem } from '@/components/MobileFacilitiesDeck';
import { CheckCircle, ArrowRight, BookOpen, Landmark } from 'lucide-react';

export const metadata = {
  title: 'Campus Infrastructure & Facilities | Tapovan Vatsalyadham School',
  description:
    'Verified campus facilities at Tapovan Vatsalyadham School: Composite & Math Labs, Computer Lab (40+ workstations), Library (1000+ books), Ahinsa Pavilion (~250 seating), Sports & Athletics, Special Activities, and School Bus Transport.',
};

export default function FacilitiesPage() {
  const facilities: FacilityItem[] = [
    {
      id: 'laboratories',
      shortLabel: 'Sci Labs',
      title: 'Composite, Computer & Mathematics Laboratories',
      category: 'Practical Learning',
      image: '/assets/images/science_lab_students_1.jpg',
      desc: 'Hands-on Physics, Chemistry, Biology, and Mathematics labs supervised by faculty.',
      specs: ['Composite Science Lab', 'Computer Lab', 'Mathematics Lab'],
    },
    {
      id: 'computer-lab',
      shortLabel: 'PC Lab',
      title: 'Computer Laboratory (40+ Workstations)',
      category: 'Digital Literacy',
      image: '/assets/images/computer_lab_students_1.jpg',
      desc: '40+ student workstations with fiber internet for supervised digital learning.',
      specs: ['40+ Computer Workstations', 'High-Speed Fiber Internet', 'Supervised Computing Curriculum'],
    },
    {
      id: 'library',
      shortLabel: 'Library',
      title: 'School Library & Academic Reading Center',
      category: 'Books & Reference',
      image: '', // Left empty as requested
      desc: 'Quiet reading room with 1,000+ books, NCERT references, and seating for 50 students.',
      specs: ['More than 1,000+ Books & Journals', 'Seating Capacity: 50 Students', 'Designated Reading Periods'],
    },
    {
      id: 'ahinsa-pavilion',
      shortLabel: 'Pavilion',
      title: 'Ahinsa Pavilion (Multipurpose Assembly Hall)',
      category: 'Events & Culture',
      image: '', // Left empty as requested
      desc: '250-seat hall for morning prayers, shloka recitals, debates, and school events.',
      specs: ['Name: Ahinsa Pavilion', 'Approx. Seating Capacity: 250', 'Stage & Acoustic PA System'],
    },
    {
      id: 'sports-ground',
      shortLabel: 'Sports',
      title: 'Sports Facilities & Athletics Ground',
      category: 'Athletics & Games',
      image: '/assets/images/sports_ground.jpg',
      desc: 'Grounds and courts for Volleyball, Badminton, Table Tennis, athletics, and long jump.',
      specs: ['Volleyball & Badminton Courts', 'Table Tennis Facilities', 'Athletics: Long Jump & Running'],
    },
    {
      id: 'special-activities',
      shortLabel: 'Arts & AI',
      title: 'Special Activities (Music, Art & Robotics/AI)',
      category: 'Creative & Tech Arts',
      image: '/assets/images/school_activity.jpg',
      desc: 'Guided training in vocal & instrumental music, art studio, robotics, and AI.',
      specs: ['Vocal & Instrumental Music', 'Creative Art & Craft Studio', 'Robotics and AI Programs'],
    },
    {
      id: 'transport',
      shortLabel: 'Buses',
      title: 'Transport Facilities (School Bus Fleet)',
      category: 'Safe Transportation',
      image: '/assets/images/tapovan_school_bus.jpg',
      desc: 'Safe school buses covering major routes across Ahmedabad and Gandhinagar.',
      specs: ['School Bus Availability: YES', 'Ahmedabad Coverage', 'Gandhinagar Coverage'],
    },
  ];

  return (
    <>
      {/* Page Title Banner with Genuine School Photograph */}
      <PageBanner
        title="Campus Infrastructure & Facilities"
        description="Smart classrooms, science and computer labs, library, Ahinsa Pavilion, sports grounds, and school buses."
        image="/assets/images/school_building.jpg"
        alt="Tapovan Vatsalyadham Academic Campus Building"
        breadcrumbs={[{ label: 'Campus Facilities' }]}
      />

      {/* Facilities Section: Interactive Swipe Deck on Phone, 3-Column Grid on Laptop */}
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

          {/* Phone: Interactive Jump-Pill Horizontal Swipe Deck */}
          <MobileFacilitiesDeck facilities={facilities} />

          {/* Desktop: All 7 Facility Cards */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((fac, idx) => (
              <div
                key={fac.id}
                id={fac.id}
                className="bg-white rounded-xl border border-[#e5e1d8] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group scroll-mt-24"
              >
                <div>
                  {fac.image ? (
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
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
                      <span className="absolute bottom-3 right-3 bg-black/75 text-white text-xs font-mono px-2.5 py-0.5 rounded">
                        0{idx + 1}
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
                      <span className="absolute bottom-3 right-3 bg-black/15 text-black text-xs font-mono font-bold px-2.5 py-0.5 rounded border border-black/10">
                        0{idx + 1}
                      </span>
                    </div>
                  )}

                  <div className="p-6">
                    <h3 className="text-xl font-serif font-bold text-[#1e3835] mb-2.5 group-hover:text-[#6d4f23] transition-colors">
                      {fac.title}
                    </h3>
                    <p className="text-base text-black leading-relaxed mb-4">{fac.desc}</p>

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

                <div className="p-4 bg-[#faf9f5] border-t border-[#e5e1d8] flex items-center justify-between text-sm">
                  <span className="text-black font-semibold">Campus Infrastructure</span>
                  <Link href="/contact" className="font-bold text-[#6d4f23] hover:underline inline-flex items-center gap-1">
                    Visit Campus <ArrowRight className="w-4 h-4" />
                  </Link>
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
