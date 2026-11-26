import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Ticker from '@/components/Ticker';
import HomeGalleryPreview from '@/components/HomeGalleryPreview';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import MobileStagesSwitcher, { StageItem } from '@/components/MobileStagesSwitcher';
import {
  GraduationCap,
  Compass,
  ArrowRight,
  Award,
  BookOpen,
  FlaskConical,
  Laptop,
  Trophy
} from 'lucide-react';

export default function HomePage() {
  // 1. Campus Infrastructure Highlights
  const campusHighlights = [
    {
      id: 'labs',
      title: 'Practical Laboratories',
      spec: 'Science & Math Labs',
      desc: 'Physics, Chemistry, Biology, and Math labs for practical learning.',
      icon: FlaskConical
    },
    {
      id: 'computer',
      title: 'Computer Laboratory',
      spec: '40+ Workstations',
      desc: '40+ PCs with high-speed internet and guided IT sessions.',
      icon: Laptop
    },
    {
      id: 'library',
      title: 'School Library',
      spec: '1,000+ Books • 50 Seats',
      desc: 'Quiet reading room with 1,000+ books and academic journals.',
      icon: BookOpen
    },
    {
      id: 'sports-transport',
      title: 'Sports, Hall & Buses',
      spec: 'Ahinsa Pavilion & Bus Fleet',
      desc: 'Volleyball, badminton, 250-seat hall, and Ahmedabad–Gandhinagar buses.',
      icon: Trophy
    }
  ];

  const academicStages: StageItem[] = [
    {
      tabLabel: 'Primary',
      range: 'Std 1–5',
      title: 'Primary Wing',
      focus: 'Focus: Strong Foundations',
      desc: 'English, Math, EVS, languages, and computer basics.',
    },
    {
      tabLabel: 'Middle',
      range: 'Std 6–8',
      title: 'Middle Wing',
      focus: 'Focus: Practical Inquiry',
      desc: 'Science, Math, Social Science, Sanskrit, and IT.',
    },
    {
      tabLabel: 'Secondary',
      range: 'Std 9–10',
      title: 'Secondary Wing',
      focus: 'Focus: Board Excellence',
      desc: 'CBSE board exam prep, science labs, and mock tests.',
    },
    {
      tabLabel: 'Commerce',
      range: 'Std 11–12',
      title: 'Commerce Stream',
      focus: 'Focus: Commerce & CA Prep',
      desc: 'Accountancy, Business Studies, Economics & electives.',
      accentGold: true,
    },
  ];

  // 2. Photo Gallery Preview
  const galleryPreview = [
    { src: '/assets/images/campus_school_1.jpg', title: 'Main Academic Building Wing', cat: 'Campus' },
    { src: '/assets/images/computer_lab_group.jpg', title: 'Computer Lab Class Session', cat: 'Academics' },
    { src: '/assets/images/science_lab_students_1.jpg', title: 'Science Laboratory Practicals', cat: 'Academics' },
    { src: '/assets/images/sports_day_track.jpg', title: 'Athletics Track Sprint Race', cat: 'Sports' },
  ];

  // 3. Parent Testimonials
  const testimonials = [
    {
      quote:
        'Tapovan Vatsalyadham School provides a nurturing environment where my child thrives academically and emotionally. The dedicated teachers and structured curriculum make learning enjoyable and disciplined.',
      name: 'Shridhar Bhai',
      role: 'Parent of Secondary Student',
      initials: 'SB',
      avatarBg: '#2d524f',
    },
    {
      quote:
        "I am impressed by the school's commitment to holistic development alongside academics. Teachers give personalized attention, and the campus environment is peaceful and completely distraction-free.",
      name: 'Sneha Kakkad',
      role: 'Parent of Middle School Student',
      initials: 'SK',
      avatarBg: '#c29b38',
    },
    {
      quote:
        'Choosing Tapovan Vatsalyadham was one of our best decisions. The values, discipline, and science lab infrastructure have helped my child develop strong confidence and curiosity.',
      name: 'Mansi Gupta',
      role: 'Parent of Primary Student',
      initials: 'MG',
      avatarBg: '#5f4c5f',
    },
  ];

  return (
    <>
      <Ticker />

      {/* Hero Section */}
      <section className="relative text-white overflow-hidden py-12 sm:py-28 lg:py-36 border-b border-[#284643] min-h-[430px] sm:min-h-[560px] lg:min-h-[620px] flex items-center bg-[#1e3835]">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster="/assets/images/campus_aerial.jpg"
          className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none"
        >
          <source src="/assets/videos/hero-campus.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-[#1e3835]/95 via-[#2d524f]/85 to-[#1e3835]/50 z-0" />
        <div className="absolute inset-0 bg-[#2d524f]/25 z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-4 sm:space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs sm:text-sm text-[#dfc488]">
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#dfc488] shrink-0" />
              <span className="font-semibold tracking-wide">CBSE Boys Day School • Std 1 to 12 Commerce</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.12]">
              A Place to Learn, Grow<br />
              <span className="text-[#dfc488]">and Excel.</span>
            </h1>

            <p className="text-white text-sm sm:text-lg max-w-2xl leading-relaxed font-normal">
              CBSE Boys Day School (English Medium) from Classes 1 to 12 (Commerce) near Tapovan Circle, Ahmedabad. Managed by Jivan Jagruti Trust.
            </p>

            {/* Phone: side-by-side thumb buttons | Desktop: inline flex buttons */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4 pt-1 sm:pt-2">
              <a
                href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent justify-center text-xs sm:text-base !py-3 !px-3 sm:!py-3.5 sm:!px-7 font-bold whitespace-nowrap inline-flex items-center gap-1.5 sm:gap-2 cursor-pointer shadow-lg hover:scale-105 transition-transform"
              >
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span>Enquire Now &rarr;</span>
              </a>
              <Link
                href="/admissions"
                className="btn-outline-white justify-center text-xs sm:text-base !py-3 !px-3 sm:!py-3.5 sm:!px-7 whitespace-nowrap inline-flex items-center gap-1.5 sm:gap-2"
              >
                <Compass className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                <span><span className="hidden sm:inline">Admission </span>Guidelines</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts: Compact 2x2 Hairline Bento Sheet on Phone, 4-Column Bar on Laptop */}
      <section className="bg-white border-b border-[#e5e1d8] py-4 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Phone Tailored Strip */}
          <div className="md:hidden grid grid-cols-2 rounded-xl border border-[#e5e1d8] bg-[#faf9f5] divide-x divide-y divide-[#e5e1d8] overflow-hidden text-left">
            <div className="p-3">
              <div className="text-sm font-bold text-[#1e3835] font-serif">CBSE Affiliated</div>
              <div className="text-xs text-black font-normal mt-0.5">#430592 • Code 11722</div>
            </div>
            <div className="p-3">
              <div className="text-sm font-bold text-[#1e3835] font-serif">Std 1 to 12</div>
              <div className="text-xs text-black font-normal mt-0.5">Commerce in 11–12</div>
            </div>
            <div className="p-3">
              <div className="text-sm font-bold text-[#1e3835] font-serif">Boys Day School</div>
              <div className="text-xs text-black font-normal mt-0.5">English Medium</div>
            </div>
            <div className="p-3">
              <div className="text-sm font-bold text-[#1e3835] font-serif">Ahmedabad</div>
              <div className="text-xs text-black font-normal mt-0.5">Near Tapovan Circle</div>
            </div>
          </div>

          {/* Desktop / Tablet */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-x divide-[#e5e1d8]">
            <div className="px-3">
              <div className="text-xl sm:text-2xl font-bold text-[#1e3835] font-serif">CBSE Affiliated</div>
              <div className="text-sm sm:text-base text-black font-normal mt-1">Affiliation #430592 • Code: 11722</div>
            </div>
            <div className="px-3">
              <div className="text-xl sm:text-2xl font-bold text-[#1e3835] font-serif">Classes 1 to 12</div>
              <div className="text-sm sm:text-base text-black font-normal mt-1">Commerce in Senior Secondary</div>
            </div>
            <div className="px-3">
              <div className="text-xl sm:text-2xl font-bold text-[#1e3835] font-serif">Boys Day School</div>
              <div className="text-sm sm:text-base text-black font-normal mt-1">English Medium</div>
            </div>
            <div className="px-3">
              <div className="text-xl sm:text-2xl font-bold text-[#1e3835] font-serif">Ahmedabad</div>
              <div className="text-sm sm:text-base text-black font-normal mt-1">Near Tapovan Circle</div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Vision */}
      <section className="py-10 sm:py-20 bg-[#faf9f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-center">

            <div className="lg:col-span-5 relative max-w-md mx-auto lg:mx-0 w-full">
              <div className="rounded-2xl border border-[#e5e1d8] overflow-hidden bg-white shadow-md relative aspect-[16/9] sm:aspect-[16/11]">
                <Image
                  src="/assets/images/student_sincere_study.jpg"
                  alt="Student engaged in disciplined academic study at Tapovan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent flex flex-col justify-end p-4 sm:p-5 text-white">
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#dfc488]">Values In Practice</span>
                  <div className="font-serif font-bold text-lg sm:text-xl mt-0.5">Nurturing Future Leaders</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
              <span className="badge-editorial">Our Vision</span>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-[#1e3835] font-serif tracking-tight">
                Academics Backed by Values
              </h2>

              <p className="text-black text-sm sm:text-[17px] leading-relaxed font-normal">
                Managed by <strong>Jivan Jagruti Trust</strong> (&quot;धर्मो रक्षति रक्षितः&quot;), we combine CBSE academics with discipline, character, and sports.
              </p>

              {/* Phone: Border-left minimalist pillar markers (no heavy white boxes) | Desktop: 4 boxed badges */}
              <div className="md:hidden grid grid-cols-2 gap-2.5 pt-1">
                <div className="border-l-2 border-[#c29b38] bg-white/80 pl-3 py-1.5 rounded-r-lg">
                  <div className="font-serif font-bold text-sm text-[#1e3835]">भक्ति (Bhakti)</div>
                  <div className="text-xs text-[#6d4f23] font-bold">Devotion</div>
                </div>
                <div className="border-l-2 border-[#2d524f] bg-white/80 pl-3 py-1.5 rounded-r-lg">
                  <div className="font-serif font-bold text-sm text-[#1e3835]">मैत्री (Maitri)</div>
                  <div className="text-xs text-[#6d4f23] font-bold">Brotherhood</div>
                </div>
                <div className="border-l-2 border-[#5f4c5f] bg-white/80 pl-3 py-1.5 rounded-r-lg">
                  <div className="font-serif font-bold text-sm text-[#1e3835]">शुद्धि (Shuddhi)</div>
                  <div className="text-xs text-[#6d4f23] font-bold">Purity</div>
                </div>
                <div className="border-l-2 border-[#c29b38] bg-white/80 pl-3 py-1.5 rounded-r-lg">
                  <div className="font-serif font-bold text-sm text-[#1e3835]">शौर्य (Shaurya)</div>
                  <div className="text-xs text-[#6d4f23] font-bold">Resilience</div>
                </div>
              </div>

              <div className="hidden md:grid md:grid-cols-4 gap-3 pt-2">
                <div className="bg-white p-4 rounded-xl border border-[#e5e1d8] text-center shadow-xs">
                  <div className="font-serif font-bold text-base text-[#1e3835]">भक्ति (Bhakti)</div>
                  <div className="text-sm text-[#6d4f23] mt-1 font-bold">Devotion</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-[#e5e1d8] text-center shadow-xs">
                  <div className="font-serif font-bold text-base text-[#1e3835]">मैत्री (Maitri)</div>
                  <div className="text-sm text-[#6d4f23] mt-1 font-bold">Brotherhood</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-[#e5e1d8] text-center shadow-xs">
                  <div className="font-serif font-bold text-base text-[#1e3835]">शुद्धि (Shuddhi)</div>
                  <div className="text-sm text-[#6d4f23] mt-1 font-bold">Purity</div>
                </div>
                <div className="bg-white p-4 rounded-xl border border-[#e5e1d8] text-center shadow-xs">
                  <div className="font-serif font-bold text-base text-[#1e3835]">शौर्य (Shaurya)</div>
                  <div className="text-sm text-[#6d4f23] mt-1 font-bold">Resilience</div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link href="/about" className="btn-primary text-sm sm:text-base font-bold py-2.5 sm:py-3 px-5 sm:px-6">
                  About Our School &rarr;
                </Link>
                <Link href="/contact" className="text-sm sm:text-base font-bold text-black hover:text-[#2d524f] underline underline-offset-4 transition-colors py-2 px-2">
                  Visit Campus
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4-Stage Academics: Interactive Stage Switcher on Phone, 4-Column Cards on Laptop */}
      <section className="py-10 sm:py-20 bg-white border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-end justify-between mb-6 sm:mb-12 gap-4">
            <div>
              <span className="badge-editorial mb-1.5 sm:mb-2">Academics</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
                Classes 1 to 12 (CBSE)
              </h2>
              <p className="text-black text-sm sm:text-base mt-1 font-normal">
                Four stages up to Class 12 Commerce.
              </p>
            </div>
            <Link href="/academics" className="btn-outline text-xs sm:text-base !py-2 !px-3 sm:!py-3 sm:!px-6 font-bold shrink-0">
              <span className="sm:hidden">View All &rarr;</span>
              <span className="hidden sm:inline">Full Curriculum &rarr;</span>
            </Link>
          </div>

          {/* Phone: Interactive Tabbed Switcher */}
          <MobileStagesSwitcher stages={academicStages} />

          {/* Desktop: All 4 Stage Cards */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {academicStages.map((stg) => (
              <div
                key={stg.range}
                className={`editorial-card p-6 flex flex-col justify-between ${
                  stg.accentGold ? 'border-t-2 border-t-[#c29b38]' : ''
                }`}
              >
                <div>
                  <span className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">{stg.range}</span>
                  <h3 className="font-serif font-bold text-xl text-[#1e3835] mt-1.5 mb-2">{stg.title}</h3>
                  <p className="text-base font-normal text-black leading-relaxed mb-4">{stg.desc}</p>
                </div>
                <div
                  className={`pt-3 border-t border-[#e5e1d8] text-sm font-bold ${
                    stg.accentGold ? 'text-[#6d4f23]' : 'text-black'
                  }`}
                >
                  {stg.focus}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Campus Facilities: Compact Divided Directory List on Phone, 4-Column Cards on Laptop */}
      <section className="py-10 sm:py-20 bg-[#faf9f5] border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-end justify-between mb-6 sm:mb-12 gap-4">
            <div>
              <span className="badge-editorial mb-1.5 sm:mb-2">Campus Overview</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
                Campus Facilities
              </h2>
              <p className="text-black text-sm sm:text-base mt-1 max-w-xl font-normal">
                Key spaces across our 4.82-acre campus.
              </p>
            </div>
            <Link href="/facilities" className="btn-outline text-xs sm:text-base !py-2 !px-3 sm:!py-3 sm:!px-6 font-bold shrink-0">
              <span className="sm:hidden">Explore &rarr;</span>
              <span className="hidden sm:inline">All Facilities &rarr;</span>
            </Link>
          </div>

          {/* Phone: Single Unified Directory Sheet (Zero Vertical Card Fatigue) */}
          <div className="md:hidden bg-white rounded-xl border border-[#e5e1d8] divide-y divide-[#e5e1d8] overflow-hidden shadow-xs">
            {campusHighlights.map((item) => {
              const IconComp = item.icon;
              return (
                <Link
                  key={item.id}
                  href="/facilities"
                  className="p-3.5 flex items-center gap-3.5 active:bg-[#faf9f5] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#2d524f]/10 text-[#1e3835] flex items-center justify-center shrink-0">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif font-bold text-base text-[#1e3835] truncate">
                        {item.title}
                      </h3>
                      <span className="text-[11px] font-bold text-[#6d4f23] shrink-0">
                        {item.spec.split('•')[0].trim()}
                      </span>
                    </div>
                    <p className="text-xs text-black mt-0.5 line-clamp-1">{item.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6d4f23] shrink-0" />
                </Link>
              );
            })}
          </div>

          {/* Desktop: 4-Column Cards */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {campusHighlights.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-[#e5e1d8] p-6 shadow-xs hover:border-[#c29b38] hover:shadow-sm transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#2d524f]/10 text-[#1e3835] flex items-center justify-center mb-4">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="inline-block text-sm font-bold text-[#6d4f23] uppercase tracking-wider mb-1.5">
                      {item.spec}
                    </span>
                    <h3 className="font-serif font-bold text-xl text-[#1e3835] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-black text-base font-normal leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-[#f0ece1]">
                    <Link
                      href="/facilities"
                      className="text-sm sm:text-base font-bold text-[#1e3835] hover:text-[#6d4f23] inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Photo Gallery Preview (Editorial 2-Col Mosaic on Phone, 4-Col Row on Laptop) */}
      <section className="py-10 sm:py-20 bg-white border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex items-end justify-between mb-6 sm:mb-12 gap-4">
            <div>
              <span className="badge-editorial mb-1.5 sm:mb-2">Photo Gallery</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
                Life at Tapovan
              </h2>
              <p className="text-black text-sm sm:text-base mt-1 font-normal">
                Classrooms, science labs, sports, and campus glimpses.
              </p>
            </div>
            <Link href="/gallery" className="btn-outline text-xs sm:text-base !py-2 !px-3 sm:!py-3 sm:!px-6 font-bold shrink-0">
              <span className="sm:hidden">Gallery &rarr;</span>
              <span className="hidden sm:inline">Open Gallery (31 Photos &amp; Video) &rarr;</span>
            </Link>
          </div>

          <HomeGalleryPreview photos={galleryPreview} />

        </div>
      </section>

      {/* Parent Testimonials (Static Grid on Laptop, One-by-One Auto Swipe on Phone) */}
      <section className="py-10 sm:py-20 bg-[#faf9f5] border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12 space-y-2">
            <span className="badge-editorial">Parent Feedback</span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif">
              Trusted by Parents Across Ahmedabad
            </h2>
            <p className="text-black text-sm sm:text-base font-normal">
              What parents say about our teachers, discipline, and campus.
            </p>
          </div>

          <TestimonialsCarousel items={testimonials} />

        </div>
      </section>
    </>
  );
}
