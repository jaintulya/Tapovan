import React from 'react';
import Link from 'next/link';
import { Award, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { DEFAULT_SITE_SETTINGS } from '@/sanity/lib/fallbacks';
import type { SiteSettingsData } from '@/sanity/lib/types';

export default function TopBar({
  settings = DEFAULT_SITE_SETTINGS,
}: {
  settings?: SiteSettingsData;
}) {
  const telHref = `tel:${settings.officePhone.replace(/[^+\d]/g, '')}`;

  return (
    <div className="bg-[#1e3835] text-white text-sm py-2 px-4 border-b border-[#284643] w-full overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left: Essential Institutional Identifiers */}
        <div className="flex items-center gap-2.5 text-xs sm:text-sm">
          <span className="inline-flex items-center gap-1.5 text-[#dfc488] font-semibold">
            <Award className="w-4 h-4 shrink-0 text-[#c29b38]" /> CBSE Affiliated Boys Day School • Affiliation #{settings.affiliationNumber} • Code: {settings.schoolCode}
          </span>
          <span className="hidden md:inline text-white/50">•</span>
          <span className="hidden md:inline-flex items-center gap-1 text-white font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#dfc488] shrink-0" /> Near Tapovan Circle, Ahmedabad
          </span>
        </div>

        {/* Right: Direct Admissions Helpline & Statutory Link */}
        <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm">
          <a
            href={telHref}
            className="hover:text-[#dfc488] transition-colors inline-flex items-center gap-1.5 text-white font-bold whitespace-nowrap"
            aria-label={`Call Admissions Helpline at ${settings.officePhone}`}
          >
            <Phone className="w-4 h-4 text-[#c29b38] shrink-0" />
            <span className="hidden sm:inline">Admissions Helpline: </span>{settings.officePhone}
          </a>
          <Link
            href="/mandatory-disclosure"
            className="hidden sm:inline-flex items-center gap-1 text-[#dfc488] hover:text-white transition-colors border-l border-[#355653] pl-3 font-bold text-xs sm:text-sm uppercase tracking-wider whitespace-nowrap"
          >
            <span>CBSE Disclosures</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
