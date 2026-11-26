import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PageBanner from '@/components/PageBanner';
import { Target, Lightbulb, Eye, FileText, Users, ShieldCheck, CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'About Us | Tapovan Vatsalyadham School (English Medium)',
  description: 'History, leadership, vision, and core virtues of Tapovan Vatsalyadham School, Ahmedabad. Managed by Jivan Jagruti Trust.',
};

export default function AboutPage() {
  const coreVirtues = [
    {
      title: 'Bhakti (भक्ति)',
      subtitle: 'Devotion & Gratitude',
      desc: 'Respect for knowledge, parents, teachers, and elders.',
      color: 'bg-[#fbf8f0] border-[#ebdbb4] text-[#6d4f23]',
    },
    {
      title: 'Maitri (मैत्री)',
      subtitle: 'Brotherhood & Teamwork',
      desc: 'Friendship, empathy, and mutual care among students.',
      color: 'bg-[#f0f5f3] border-[#c4dbd5] text-[#1e3835]',
    },
    {
      title: 'Shuddhi (शुद्धि)',
      subtitle: 'Purity in Thought',
      desc: 'Honesty, clean daily habits, and moral discipline.',
      color: 'bg-[#f8f6f8] border-[#e3dae4] text-[#473648]',
    },
    {
      title: 'Shaurya (शौर्य)',
      subtitle: 'Courage & Resilience',
      desc: 'Confidence, sportsmanship, and strength to face challenges.',
      color: 'bg-[#fbf8f0] border-[#ebdbb4] text-[#6d4f23]',
    },
  ];

  const pillars = [
    {
      title: 'Our Mission',
      desc: "Raise hardworking, honest, and resilient young leaders who serve society well.",
      icon: Target,
      iconBg: 'bg-[#fbf8f0] text-[#6d4f23] border-[#ebdbb4]',
    },
    {
      title: 'Our Vision',
      desc: "Bring out every boy's best through academics, sports, and values.",
      icon: Eye,
      iconBg: 'bg-[#f0f5f3] text-[#1e3835] border-[#c4dbd5]',
    },
    {
      title: 'Our Philosophy',
      desc: 'Every child learns best through curiosity and clear concepts — never rote memorization.',
      icon: Lightbulb,
      iconBg: 'bg-[#f8f6f8] text-[#473648] border-[#e3dae4]',
    },
  ];

  return (
    <>
      <PageBanner
        title="About Tapovan Vatsalyadham"
        description="CBSE Boys Day School (English Medium) near Tapovan Circle, Ahmedabad, managed by Jivan Jagruti Trust."
        image="/assets/images/campus_aerial.jpg"
        alt="Tapovan Vatsalyadham Campus Aerial Overview"
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Introduction */}
      <section className="py-10 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-12 items-center">

            <div className="lg:col-span-6 space-y-3.5 sm:space-y-4">
              <span className="badge-editorial">About Our School</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif leading-tight">
                Quality Education Grounded in Values
              </h2>
              <div className="inline-block bg-[#fbf8f0] text-[#6d4f23] border border-[#ebdbb4] text-xs sm:text-sm font-serif font-bold px-3 py-1 sm:px-3.5 sm:py-1.5 rounded">
                Motto: धर्मो रक्षति रक्षितः
              </div>
              <p className="text-black text-sm sm:text-[17px] font-normal leading-relaxed">
                <strong>Tapovan Vatsalyadham School (English Medium)</strong> is a CBSE Boys Day School (Affiliation #<strong>430592</strong> • Code: <strong>11722</strong>, est. 2025) near Tapovan Circle, Ahmedabad.
              </p>
              <p className="text-black text-sm sm:text-[17px] font-normal leading-relaxed">
                Managed by <strong>Jivan Jagruti Trust</strong> on a peaceful 4.82-acre campus (19,525 sq. m) and led by Principal <strong>Mrs. Rupa Chirag Shah (M.Sc., M.Ed.)</strong>, the school offers Classes 1 to 12 (Commerce Stream).
              </p>
              <div className="p-4 sm:p-5 bg-[#fbf8f0] rounded-xl border border-[#ebdbb4] text-sm sm:text-base text-black font-serif italic leading-relaxed">
                &quot;Shaping confident, capable young men who live Bhakti, Maitri, Shuddhi, and Shaurya every day.&quot;
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden shadow-lg border border-[#e5e1d8] bg-slate-100">
                <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full">
                  <Image
                    src="/assets/images/campus_walk.jpg"
                    alt="Tapovan Vatsalyadham Campus Walkway and Grounds"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-3 sm:p-4 bg-[#faf9f5] border-t border-[#e5e1d8] text-xs sm:text-sm text-black flex items-center justify-between">
                  <span className="font-bold text-[#1e3835]">Tapovan Campus, Ahmedabad</span>
                  <span className="text-black font-normal">19,525 sq. m Campus</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* The 4 Core Virtues: Horizontal Swipe Deck on Phone, 4-Col Grid on Laptop */}
      <section className="py-10 sm:py-20 bg-[#faf9f5] border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="md:text-center max-w-2xl mx-auto mb-6 sm:mb-12 space-y-1.5 sm:space-y-2">
            <span className="badge-editorial">Core Values</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
              Four Pillars of Student Life
            </h2>
            <p className="text-black text-sm sm:text-base font-normal">
              Four principles practiced daily. <span className="md:hidden text-[#6d4f23] font-semibold">Swipe to explore &rarr;</span>
            </p>
          </div>

          {/* Phone: Horizontal Peek Snap Track */}
          <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-3 -mx-4 px-4 pb-1 no-scrollbar">
            {coreVirtues.map((v, i) => (
              <div
                key={v.title}
                className={`w-[74vw] max-w-[280px] shrink-0 snap-start p-5 rounded-xl border ${v.color} shadow-xs flex flex-col justify-between`}
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider mb-1 font-serif">
                    Virtue 0{i + 1}
                  </div>
                  <h3 className="text-lg font-bold font-serif mb-0.5">{v.title}</h3>
                  <div className="text-xs font-bold mb-2">{v.subtitle}</div>
                  <p className="text-sm font-normal text-black leading-relaxed">{v.desc}</p>
                </div>
                <div className="mt-3.5 pt-2.5 border-t border-black/15 flex items-center gap-1.5 text-xs font-bold text-black">
                  <CheckCircle className="w-3.5 h-3.5 shrink-0" /> Daily Practice
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: 4-Col Cards */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreVirtues.map((v, i) => (
              <div key={v.title} className={`p-6 rounded-xl border ${v.color} shadow-sm flex flex-col justify-between`}>
                <div>
                  <div className="text-sm font-bold uppercase tracking-wider mb-1 font-serif">
                    Virtue 0{i + 1}
                  </div>
                  <h3 className="text-xl font-bold font-serif mb-1">{v.title}</h3>
                  <div className="text-sm font-bold mb-2">{v.subtitle}</div>
                  <p className="text-base font-normal text-black leading-relaxed">{v.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-black/15 flex items-center gap-1.5 text-sm font-bold text-black">
                  <CheckCircle className="w-4 h-4 shrink-0" /> Daily Practice
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Mission, Vision & Philosophy: Unified Grouped Sheet on Phone, 3-Col Cards on Laptop */}
      <section id="vision" className="py-10 sm:py-20 bg-white border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="md:text-center max-w-2xl mx-auto mb-6 sm:mb-12 space-y-1.5 sm:space-y-2">
            <span className="badge-editorial">Direction</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
              Mission, Vision &amp; Philosophy
            </h2>
            <p className="text-black text-sm sm:text-base font-normal">
              What guides our teaching and campus culture.
            </p>
          </div>

          {/* Phone: Single Unified List Panel */}
          <div className="md:hidden rounded-xl border border-[#e5e1d8] bg-[#faf9f5] divide-y divide-[#e5e1d8] overflow-hidden shadow-xs">
            {pillars.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.title} className="p-4 flex items-start gap-3.5">
                  <div className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${item.iconBg}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-serif font-bold text-[#1e3835]">{item.title}</h3>
                    <p className="text-sm text-black font-normal leading-relaxed mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop: 3-Col Cards */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {pillars.map((item) => {
              const IconComp = item.icon;
              return (
                <div key={item.title} className="editorial-card p-6 sm:p-8">
                  <div className={`w-11 h-11 rounded-lg border flex items-center justify-center mb-4 ${item.iconBg}`}>
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#1e3835] mb-2">{item.title}</h3>
                  <p className="text-black text-base font-normal leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Sponsoring Trust Governance */}
      <section id="governance" className="py-10 sm:py-20 bg-[#faf9f5] border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2d524f] text-white rounded-2xl border border-[#355653] p-5 sm:p-12 shadow-xl">
            <div className="max-w-3xl space-y-3 sm:space-y-4">
              <span className="badge-editorial bg-[#fbf8f0] text-[#6d4f23] border-none">
                Management
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-serif">
                Managed By Jivan Jagruti Trust
              </h2>
              <p className="text-white text-sm sm:text-base font-normal leading-relaxed">
                Operated by Jivan Jagruti Trust as a non-profit institution focused on quality facilities, sports, and dedicated faculty.
              </p>
              <div className="flex flex-wrap gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                <a href="/assets/docs/trust-certificate.pdf" target="_blank" className="btn-accent text-xs sm:text-base !py-2.5 !px-4 sm:!py-3 sm:!px-6 font-bold">
                  <FileText className="w-4 h-4 mr-1" /> Trust Certificate
                </a>
                <a href="/assets/docs/smc-committee.pdf" target="_blank" className="btn-outline-white text-xs sm:text-base !py-2.5 !px-4 sm:!py-3 sm:!px-6 font-bold">
                  <Users className="w-4 h-4 mr-1" /> SMC List
                </a>
                <Link href="/mandatory-disclosure" className="btn-outline-white text-xs sm:text-base !py-2.5 !px-4 sm:!py-3 sm:!px-6 font-bold">
                  <ShieldCheck className="w-4 h-4 mr-1" /> Disclosures
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
