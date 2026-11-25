import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PageBanner from '@/components/PageBanner';
import { CheckCircle, ArrowRight, BookOpen, Landmark } from 'lucide-react';

export const metadata = {
  title: 'Campus Infrastructure & Facilities | Tapovan Vatsalyadham School',
  description:
    'Verified campus facilities at Tapovan Vatsalyadham School: Composite & Math Labs, Computer Lab (40+ workstations), Library (1000+ books), Ahinsa Pavilion (~250 seating), Sports & Athletics, Special Activities, and School Bus Transport.',
};

export default function FacilitiesPage() {
  const facilities = [
    {
      id: 'laboratories',
      title: 'Composite, Computer & Mathematics Laboratories',
      category: 'Practical Learning',
      image: '/assets/images/science_lab_students_1.jpg',
      desc: 'Dedicated practical learning laboratories including Composite Science Lab (Physics, Chemistry, Biology) and Mathematics Lab for hands-on conceptual experimentation under expert faculty supervision.',
      specs: ['Composite Science Lab', 'Computer Lab', 'Mathematics Lab'],
    },
    {
      id: 'computer-lab',
      title: 'Computer Laboratory (40+ Workstations)',
      category: 'Digital Literacy',
      image: '/assets/images/computer_lab_students_1.jpg',
      desc: 'Modern computer laboratory featuring 40 plus individual student computer workstations, high-speed fiber internet, and supervised digital education covering foundational computing and digital literacy.',
      specs: ['40+ Computer Workstations', 'High-Speed Fiber Internet', 'Supervised Computing Curriculum'],
    },
    {
      id: 'library',
      title: 'School Library & Academic Reading Center',
      category: 'Books & Reference',
      image: '', // Left empty as requested
      desc: 'Supervised reading and reference center housing more than 1,000 books, academic journals, NCERT reference collections, and educational periodicals, featuring a comfortable seating capacity of 50 students.',
      specs: ['More than 1,000+ Books & Journals', 'Seating Capacity: 50 Students', 'Designated Reading Periods'],
    },
    {
      id: 'ahinsa-pavilion',
      title: 'Ahinsa Pavilion (Multipurpose Assembly Hall)',
      category: 'Events & Culture',
      image: '', // Left empty as requested
      desc: 'The Ahinsa Pavilion is our official multipurpose assembly hall with an approximate seating capacity of 250 students. Designed for daily morning prayers, shloka recitations, inter-house debates, cultural programs, and school celebrations.',
      specs: ['Name: Ahinsa Pavilion', 'Approx. Seating Capacity: 250', 'Stage & Acoustic PA System'],
    },
    {
      id: 'sports-ground',
      title: 'Sports Facilities & Athletics Ground',
      category: 'Athletics & Games',
      image: '/assets/images/sports_ground.jpg',
      desc: 'Open grounds and courts dedicated to daily physical education, sports coaching, and inter-house competitions. Features facilities for Volleyball, Badminton, Table Tennis, running track, and long jump pit.',
      specs: ['Volleyball & Badminton Courts', 'Table Tennis Facilities', 'Athletics: Long Jump & Running'],
    },
    {
      id: 'special-activities',
      title: 'Special Activities (Music, Art & Robotics/AI)',
      category: 'Creative & Tech Arts',
      image: '/assets/images/school_activity.jpg',
      desc: 'Nurturing well-rounded student talent with structured training in vocal & instrumental Music, creative Art & Craft studio sessions, and foundational exposure to Robotics and Artificial Intelligence (AI).',
      specs: ['Vocal & Instrumental Music', 'Creative Art & Craft Studio', 'Robotics and AI Programs'],
    },
    {
      id: 'transport',
      title: 'Transport Facilities (School Bus Fleet)',
      category: 'Safe Transportation',
      image: '/assets/images/tapovan_school_bus.jpg',
      desc: 'School bus availability: YES. Safe, dedicated school bus transportation covering major pick-up and drop-off areas across Ahmedabad and Gandhinagar with trained drivers and attendants.',
      specs: ['School Bus Availability: YES', 'Ahmedabad Coverage', 'Gandhinagar Coverage'],
    },
  ];

  return (
    <>
      {/* Page Title Banner with Genuine School Photograph */}
      <PageBanner
        title="Campus Infrastructure & Facilities"
        description="Comprehensive learning infrastructure on our campus near Tapovan Circle, Ahmedabad, designed for academic excellence, scientific practicals, physical health, and student safety."
        image="/assets/images/school_building.jpg"
        alt="Tapovan Vatsalyadham Academic Campus Building"
        breadcrumbs={[{ label: 'Campus Facilities' }]}
      />

      {/* Facilities Grid (7 Verified Infrastructure Categories) */}
      <section className="py-20 bg-[#faf9f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2.5">
            <span className="badge-editorial">Campus Spaces</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif">
              Campus Infrastructure &amp; Facilities
            </h2>
            <p className="text-black text-base leading-relaxed">
              Seven purpose-built facilities maintained to support daily learning, physical vigor, and student safety without compromise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
          <div className="mt-14 bg-[#fbf8f0] border border-[#ebdbb4] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs sm:text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Guided Walkthrough</span>
              <h3 className="font-serif font-bold text-2xl sm:text-3xl text-[#1e3835]">Schedule a Campus Walkthrough</h3>
              <p className="text-base text-black leading-relaxed">
                Parents are warmly invited to inspect our digital smart classrooms, composite labs, Ahinsa Pavilion, sports grounds, and school buses in person. Admissions desk is open Monday to Saturday, 9:00 AM – 2:00 PM.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent text-sm sm:text-base font-bold py-3 px-6 whitespace-nowrap"
              >
                Enquire Now &rarr;
              </a>
              <a href="tel:+919104399672" className="btn-outline text-sm sm:text-base font-bold py-3 px-6 whitespace-nowrap">
                Call +91 9104399672
              </a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
