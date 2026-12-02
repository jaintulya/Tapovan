import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import PageBanner from '@/components/PageBanner';
import { Target, Lightbulb, Eye, FileText, Users, ShieldCheck } from 'lucide-react';
import {
  getComplianceDocuments,
  getDocumentHref,
  getSiteSettings,
} from '@/sanity/lib/data';

export const revalidate = 60;

export const metadata = {
  title: 'About Us | Tapovan Vatsalyadham School (English Medium)',
  description: 'History, leadership, vision, and core virtues of Tapovan Vatsalyadham School, Ahmedabad. Managed by Jivan Jagruti Trust.',
};

export default async function AboutPage() {
  const [settings, docs] = await Promise.all([
    getSiteSettings(),
    getComplianceDocuments(),
  ]);

  const trustHref = getDocumentHref(docs, 'trust-certificate', '/assets/docs/trust-certificate.pdf');
  const smcHref = getDocumentHref(docs, 'smc-committee', '/assets/docs/smc-committee.pdf');
  const virtueColors = [
    'bg-[#fbf8f0] border-[#ebdbb4] text-[#6d4f23]',
    'bg-[#f0f5f3] border-[#c4dbd5] text-[#1e3835]',
    'bg-[#f8f6f8] border-[#e3dae4] text-[#473648]',
    'bg-[#fbf8f0] border-[#ebdbb4] text-[#6d4f23]',
  ];
  const coreVirtues = settings.coreValues.map((v, idx) => ({
    title: v.aboutTitle,
    subtitle: v.aboutSubtitle,
    desc: v.desc,
    color: virtueColors[idx % virtueColors.length],
  }));

  const pillarStyles = [
    { icon: Target, iconBg: 'bg-[#fbf8f0] text-[#6d4f23] border-[#ebdbb4]' },
    { icon: Eye, iconBg: 'bg-[#f0f5f3] text-[#1e3835] border-[#c4dbd5]' },
    { icon: Lightbulb, iconBg: 'bg-[#f8f6f8] text-[#473648] border-[#e3dae4]' },
  ];
  const pillars = settings.aboutPillars.map((p, idx) => ({
    ...p,
    icon: pillarStyles[idx % pillarStyles.length].icon,
    iconBg: pillarStyles[idx % pillarStyles.length].iconBg,
  }));

  return (
    <>
      <PageBanner
        title="About Tapovan Vatsalyadham"
        description={`CBSE Boys Day School (English Medium) near Tapovan Circle, Ahmedabad, managed by ${settings.trustName}.`}
        image={settings.aboutBannerImage}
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
                {settings.aboutIntroHeadline}
              </h2>
              <div className="inline-block bg-[#fbf8f0] text-[#6d4f23] border border-[#ebdbb4] text-xs sm:text-sm font-serif font-bold px-3 py-1 sm:px-3.5 sm:py-1.5 rounded">
                Motto: धर्मो रक्षति रक्षितः
              </div>
              <p className="text-black text-sm sm:text-[17px] font-normal leading-relaxed">
                <strong>{settings.schoolName}</strong> is a CBSE Boys Day School (Affiliation #<strong>{settings.affiliationNumber}</strong> • Code: <strong>{settings.schoolCode}</strong>, {settings.affiliationStatusText}) near Tapovan Circle, Ahmedabad.
              </p>
              <p className="text-black text-sm sm:text-[17px] font-normal leading-relaxed">
                Managed by <strong>{settings.trustName}</strong> on a peaceful campus ({settings.landAreaText}) and led by Principal <strong>{settings.principalName}</strong>, the school offers Classes 1 to 12 (Commerce Stream).
              </p>
              <div className="p-4 sm:p-5 bg-[#fbf8f0] rounded-xl border border-[#ebdbb4] text-sm sm:text-base text-black font-serif italic leading-relaxed">
                &quot;{settings.aboutMottoQuote}&quot;
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden shadow-lg border border-[#e5e1d8] bg-slate-100">
                <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full">
                  <Image
                    src={settings.aboutCampusImage}
                    alt="Tapovan Vatsalyadham Campus Walkway and Grounds"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-3 sm:p-4 bg-[#faf9f5] border-t border-[#e5e1d8] text-xs sm:text-sm text-black flex items-center justify-between">
                  <span className="font-bold text-[#1e3835]">Tapovan Campus, Ahmedabad</span>
                  <span className="text-black font-normal">{settings.landAreaShort} Campus</span>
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
                className={`w-[74vw] max-w-[280px] shrink-0 snap-start p-4 rounded-xl border ${v.color} shadow-xs flex flex-col justify-between`}
              >
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider mb-1 font-serif">
                    Virtue 0{i + 1}
                  </div>
                  <h3 className="text-lg font-bold font-serif mb-0.5">{v.title}</h3>
                  <div className="text-xs font-bold mb-1.5">{v.subtitle}</div>
                  <p className="text-sm font-normal text-black leading-relaxed">{v.desc}</p>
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
                Managed By {settings.trustName}
              </h2>
              <p className="text-white text-sm sm:text-base font-normal leading-relaxed">
                {settings.aboutGovernanceDesc}
              </p>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                <a href={trustHref} target="_blank" rel="noopener noreferrer" className="btn-accent justify-center text-xs sm:text-base !py-2.5 !px-3 sm:!py-3 sm:!px-6 font-bold whitespace-nowrap">
                  <FileText className="w-4 h-4 shrink-0" /> Trust Certificate
                </a>
                <a href={smcHref} target="_blank" rel="noopener noreferrer" className="btn-outline-white justify-center text-xs sm:text-base !py-2.5 !px-3 sm:!py-3 sm:!px-6 font-bold whitespace-nowrap">
                  <Users className="w-4 h-4 shrink-0" /> SMC List
                </a>
                <Link href="/mandatory-disclosure" className="col-span-2 sm:col-span-1 sm:w-auto btn-outline-white justify-center text-xs sm:text-base !py-2.5 !px-4 sm:!py-3 sm:!px-6 font-bold whitespace-nowrap">
                  <ShieldCheck className="w-4 h-4 shrink-0" /> CBSE Disclosures
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
