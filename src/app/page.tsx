import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Ticker from '@/components/Ticker';
import HomeGalleryPreview from '@/components/HomeGalleryPreview';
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
  // 1. Campus Infrastructure Highlights (Concise Homepage Glimpse)
  const campusHighlights = [
    {
      id: 'labs',
      title: 'Practical Laboratories',
      spec: 'Composite Science & Mathematics Labs',
      desc: 'Hands-on practical stations for Physics, Chemistry, Biology and Math models with teacher supervision.',
      icon: FlaskConical
    },
    {
      id: 'computer',
      title: 'Computer & IT Laboratory',
      spec: '40+ Student Workstations',
      desc: 'Modern computer lab with 40+ workstations, high-speed fiber internet and supervised computing.',
      icon: Laptop
    },
    {
      id: 'library',
      title: 'Library & Reading Center',
      spec: '1,000+ Books • 50 Seating Capacity',
      desc: 'Quiet reading and reference center housing more than 1,000 books, periodicals and academic journals.',
      icon: BookOpen
    },
    {
      id: 'sports-transport',
      title: 'Sports, Hall & Bus Fleet',
      spec: 'Ahinsa Pavilion (~250) & Bus Fleet',
      desc: 'Volleyball, badminton, Ahinsa Pavilion (~250 seating), and bus routes across Ahmedabad & Gandhinagar.',
      icon: Trophy
    }
  ];

  // 2. Photo Gallery Preview (Curated 4 top highlights for homepage)
  const galleryPreview = [
    { src: '/assets/images/campus_school_1.jpg', title: 'Main Academic Building Wing', cat: 'Campus' },
    { src: '/assets/images/computer_lab_group.jpg', title: 'Computer Lab Class Session', cat: 'Academics' },
    { src: '/assets/images/science_lab_students_1.jpg', title: 'Science Laboratory Practicals', cat: 'Academics' },
    { src: '/assets/images/sports_day_track.jpg', title: 'Athletics Track Sprint Race', cat: 'Sports' },
  ];

  return (
    <>
      {/* Announcement Strip */}
      <Ticker />

      {/* Hero Section: Dynamic Background Video with Instant Poster & Forest Green Overlay */}
      <section className="relative text-white overflow-hidden py-20 sm:py-28 lg:py-36 border-b border-[#284643] min-h-[580px] lg:min-h-[640px] flex items-center bg-[#1e3835]">
        {/* Full-Cover Background Video with Instant Poster Fallback */}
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

        {/* Deep Forest Green Gradient Overlay for High Legibility & Authentic Brand Presence */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e3835]/95 via-[#2d524f]/85 to-[#1e3835]/50 z-0" />
        <div className="absolute inset-0 bg-[#2d524f]/25 z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-sm text-[#dfc488]">
              <Award className="w-4 h-4 text-[#dfc488] shrink-0" />
              <span className="font-semibold tracking-wide">CBSE Boys Day School • Std 1 to 12 Commerce</span>
            </div>

            {/* Master Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight leading-[1.12]">
              A Place to Learn, Grow<br />
              <span className="text-[#dfc488]">and Excel.</span>
            </h1>

            <p className="text-white text-base sm:text-lg max-w-2xl leading-relaxed font-normal">
              Tapovan Vatsalyadham School (English Medium) is a recognized CBSE institution for boys near Tapovan Circle, Ahmedabad, offering education from Classes 1 to 12 (with Commerce at the Senior Secondary level). Rooted in &quot;धर्मो रक्षति रक्षितः&quot; and managed by Jivan Jagruti Trust.
            </p>

            {/* Two Clear CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent text-sm sm:text-base py-3.5 px-7 font-bold whitespace-nowrap inline-flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition-transform"
              >
                <GraduationCap className="w-5 h-5 shrink-0" />
                <span>Enquire Now &rarr;</span>
              </a>
              <Link
                href="/admissions"
                className="btn-outline-white text-sm sm:text-base py-3.5 px-7 whitespace-nowrap inline-flex items-center gap-2"
              >
                <Compass className="w-5 h-5 shrink-0" />
                <span>Admission Guidelines</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Item Quick Facts Strip */}
      <section className="bg-white border-b border-[#e5e1d8] py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-x-0 sm:divide-x divide-[#e5e1d8]">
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
              <div className="text-sm sm:text-base text-black font-normal mt-1">Holistic Academic Focus</div>
            </div>
            <div className="px-3">
              <div className="text-xl sm:text-2xl font-bold text-[#1e3835] font-serif">Ahmedabad</div>
              <div className="text-sm sm:text-base text-black font-normal mt-1">Near Tapovan Circle (Amiyapur)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Vision & Leadership (Overview) */}
      <section className="py-16 sm:py-20 bg-[#faf9f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left Image Card - Centered on Mobile */}
            <div className="lg:col-span-5 relative max-w-sm sm:max-w-md mx-auto lg:mx-0 w-full">
              <div className="rounded-2xl border border-[#e5e1d8] overflow-hidden bg-white shadow-md relative aspect-[4/3] sm:aspect-[16/11]">
                <Image
                  src="/assets/images/student_sincere_study.jpg"
                  alt="Student engaged in disciplined academic study at Tapovan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
                  <span className="text-sm font-bold uppercase tracking-widest text-[#dfc488]">Values In Practice</span>
                  <div className="font-serif font-bold text-xl mt-0.5">Nurturing Future Leaders</div>
                </div>
              </div>
            </div>

            {/* Right Narrative */}
            <div className="lg:col-span-7 space-y-4">
              <span className="badge-editorial">Institutional Vision</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1e3835] font-serif tracking-tight">
                Shaping Academically Accomplished Young Men
              </h2>

              <p className="text-black text-base sm:text-[17px] leading-relaxed font-normal">
                Rooted in &quot;धर्मो रक्षति रक्षितः&quot; and managed under the philanthropic stewardship of <strong>Jivan Jagruti Trust</strong>, Tapovan Vatsalyadham School balances rigorous CBSE preparation with ethical conviction, intellectual clarity, and physical stamina.
              </p>

              {/* 4 Virtues Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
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

              {/* Action Buttons */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <Link href="/about" className="btn-primary text-base font-bold py-3 px-6">
                  Read School Profile &rarr;
                </Link>
                <Link href="/contact" className="text-base font-bold text-black hover:text-[#2d524f] underline underline-offset-4 transition-colors py-2 px-3">
                  Schedule A Campus Visit
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4-Stage Academics Overview */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div>
              <span className="badge-editorial mb-2">Academic Programs</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
                Four-Stage CBSE Progression
              </h2>
              <p className="text-black text-base mt-2 font-normal">
                Structured learning stages from Class 1 through Class 12 Commerce.
              </p>
            </div>
            <Link href="/academics" className="btn-outline text-sm sm:text-base font-bold shrink-0">
              Explore Full Curriculum &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="editorial-card p-6 flex flex-col justify-between">
              <div>
                <span className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Primary (Std 1–5)</span>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#1e3835] mt-1.5 mb-2">Primary Wing</h3>
                <p className="text-base font-normal text-black leading-relaxed mb-4">
                  Foundational literacy, mathematics logic, environmental studies, and computer basics.
                </p>
              </div>
              <div className="pt-3 border-t border-[#e5e1d8] text-sm text-black font-bold">
                Focus: Conceptual Logic &amp; Literacy
              </div>
            </div>

            <div className="editorial-card p-6 flex flex-col justify-between">
              <div>
                <span className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Middle (Std 6–8)</span>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#1e3835] mt-1.5 mb-2">Middle Wing</h3>
                <p className="text-base font-normal text-black leading-relaxed mb-4">
                  Dedicated sciences, social sciences, Sanskrit, computer applications &amp; Vedic math.
                </p>
              </div>
              <div className="pt-3 border-t border-[#e5e1d8] text-sm text-black font-bold">
                Focus: Analytical Inquiry &amp; Labs
              </div>
            </div>

            <div className="editorial-card p-6 flex flex-col justify-between">
              <div>
                <span className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Secondary (Std 9–10)</span>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#1e3835] mt-1.5 mb-2">Secondary Wing</h3>
                <p className="text-base font-normal text-black leading-relaxed mb-4">
                  CBSE board exam preparation, continuous assessments, laboratory practicals &amp; mock tests.
                </p>
              </div>
              <div className="pt-3 border-t border-[#e5e1d8] text-sm text-black font-bold">
                Focus: CBSE Board Excellence
              </div>
            </div>

            <div className="editorial-card p-6 flex flex-col justify-between border-t-2 border-t-[#c29b38]">
              <div>
                <span className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Senior Sec (Std 11–12)</span>
                <h3 className="font-serif font-bold text-lg sm:text-xl text-[#1e3835] mt-1.5 mb-2">Commerce Stream</h3>
                <p className="text-base font-normal text-black leading-relaxed mb-4">
                  Accountancy, Business Studies, Economics, Applied Math / IP with CA Foundation preparedness.
                </p>
              </div>
              <div className="pt-3 border-t border-[#e5e1d8] text-sm text-[#6d4f23] font-bold">
                Focus: Commerce &amp; CA Foundation
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Campus Infrastructure Overview (Concise Glimpse) */}
      <section className="py-16 sm:py-20 bg-[#faf9f5] border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div>
              <span className="badge-editorial mb-2">Campus Overview</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
                Campus Infrastructure at a Glance
              </h2>
              <p className="text-black text-base mt-2 max-w-xl font-normal">
                A brief glimpse into the learning spaces and facilities across our ~4.82-acre campus.
              </p>
            </div>
            <Link href="/facilities" className="btn-outline text-sm sm:text-base font-bold shrink-0">
              View Detailed Facilities &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Curated Authentic Photo Gallery */}
      <section className="py-20 bg-white border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="badge-editorial mb-2">Campus Glimpses</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
                Life &amp; Environment at Tapovan
              </h2>
              <p className="text-black text-base mt-1.5 font-normal">
                Authentic visual records of our learning spaces, laboratories, assembly, and sports grounds.
              </p>
            </div>
            <Link href="/gallery" className="btn-outline text-sm sm:text-base font-bold shrink-0">
              Open Full Photo Gallery (31 Photos &amp; Video) &rarr;
            </Link>
          </div>

          <HomeGalleryPreview photos={galleryPreview} />

        </div>
      </section>

      {/* Parent Testimonials */}
      <section className="py-20 bg-[#faf9f5] border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2.5">
            <span className="badge-editorial">Parent Perspectives</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif">
              Trusted by Families Across Ahmedabad
            </h2>
            <p className="text-black text-base font-normal">
              Reflections from parents whose children study at Tapovan Vatsalyadham School.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 sm:p-7 rounded-xl border border-[#e5e1d8] flex flex-col justify-between shadow-xs">
              <p className="text-black text-base font-normal leading-relaxed mb-6 italic">
                &quot;Tapovan Vatsalyadham School provides a nurturing environment where my child thrives academically and emotionally. The dedicated teachers and structured curriculum make learning enjoyable and disciplined.&quot;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#e5e1d8]">
                <div className="w-10 h-10 rounded-full bg-[#2d524f] text-white flex items-center justify-center font-bold text-sm">SB</div>
                <div>
                  <h4 className="font-bold text-black text-base">Shridhar Bhai</h4>
                  <p className="text-sm text-[#6d4f23] font-semibold">Parent of Secondary Student</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-7 rounded-xl border border-[#e5e1d8] flex flex-col justify-between shadow-xs">
              <p className="text-black text-base font-normal leading-relaxed mb-6 italic">
                &quot;I am impressed by the school&apos;s commitment to holistic development alongside academics. Teachers give personalized attention, and the campus environment is peaceful and completely distraction-free.&quot;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#e5e1d8]">
                <div className="w-10 h-10 rounded-full bg-[#c29b38] text-white flex items-center justify-center font-bold text-sm">SK</div>
                <div>
                  <h4 className="font-bold text-black text-base">Sneha Kakkad</h4>
                  <p className="text-sm text-[#6d4f23] font-semibold">Parent of Middle School Student</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 sm:p-7 rounded-xl border border-[#e5e1d8] flex flex-col justify-between shadow-xs">
              <p className="text-black text-base font-normal leading-relaxed mb-6 italic">
                &quot;Choosing Tapovan Vatsalyadham was one of our best decisions. The values, discipline, and science lab infrastructure have helped my child develop strong confidence and curiosity.&quot;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-[#e5e1d8]">
                <div className="w-10 h-10 rounded-full bg-[#5f4c5f] text-white flex items-center justify-center font-bold text-sm">MG</div>
                <div>
                  <h4 className="font-bold text-black text-base">Mansi Gupta</h4>
                  <p className="text-sm text-[#6d4f23] font-semibold">Parent of Primary Student</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
