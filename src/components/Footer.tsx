import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Award,
  FileText,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { DEFAULT_SITE_SETTINGS } from '@/sanity/lib/fallbacks';
import type { SiteSettingsData } from '@/sanity/lib/types';

export interface FooterDocLinks {
  feeHref: string;
  calendarHref: string;
  holidayHref: string;
  docsCount: number;
}

export const DEFAULT_FOOTER_DOC_LINKS: FooterDocLinks = {
  feeHref: '/assets/docs/fee-structure-2025-26.pdf',
  calendarHref: '/assets/docs/academic-calendar-2025-26.pdf',
  holidayHref: '/assets/docs/annual-holiday-list-2025-26.pdf',
  docsCount: 19,
};

export default function Footer({
  settings = DEFAULT_SITE_SETTINGS,
  docLinks = DEFAULT_FOOTER_DOC_LINKS,
}: {
  settings?: SiteSettingsData;
  docLinks?: FooterDocLinks;
}) {
  const telHref = `tel:${settings.officePhone.replace(/[^+\d]/g, '')}`;
  const mailHref = `mailto:${settings.officialEmail}`;
  return (
    <footer className="bg-[#1e3835] text-white text-sm border-t border-[#284643] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-9 pb-20 sm:pb-5">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-6 pb-6 border-b border-[#284643]">

          {/* Column 1: School Identity & Location */}
          <div className="col-span-2 md:col-span-1 lg:col-span-4 order-1 lg:order-1 space-y-2.5">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/assets/images/logo_4k.png"
                alt="Tapovan Vatsalyadham Crest"
                width={44}
                height={44}
                sizes="44px"
                className="h-11 w-11 object-contain brightness-105 shrink-0"
              />
              <div>
                <h3 className="font-serif font-bold text-base sm:text-lg text-white tracking-tight leading-tight">
                  TAPOVAN VATSALYADHAM
                </h3>
                <p className="text-[11px] font-bold text-[#dfc488] uppercase tracking-wider">
                  English Medium Boys Day School
                </p>
              </div>
            </Link>

            <p className="text-white/95 text-sm leading-relaxed max-w-sm">
              Managed by <strong>{settings.trustName}</strong> • Rooted in Bhakti, Maitri, Shuddhi &amp; Shaurya.
            </p>

            <div className="space-y-1.5 text-sm text-white/95">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#c29b38] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {settings.campusAddress}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[#c29b38] shrink-0" />
                <span>CBSE Affiliation #<strong>{settings.affiliationNumber}</strong> • Code: <strong>{settings.schoolCode}</strong></span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-0.5">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#2d524f] border border-[#355653] flex items-center justify-center text-[#dfc488] hover:bg-[#c29b38] hover:text-[#1e3835] transition-colors"
                aria-label="Follow Tapovan School on Instagram"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#2d524f] border border-[#355653] flex items-center justify-center text-[#dfc488] hover:bg-[#c29b38] hover:text-[#1e3835] transition-colors"
                aria-label="Follow Tapovan School on Facebook"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <span className="text-[#dfc488] font-serif italic text-xs pl-1">
                धर्मो रक्षति रक्षितः
              </span>
            </div>
          </div>

          {/* Column 2: Explore (Admissions before Contact) */}
          <div className="col-span-1 md:col-span-1 lg:col-span-2 order-2 lg:order-2 space-y-2.5">
            <h4 className="text-[#dfc488] font-bold text-xs uppercase tracking-widest font-sans border-b border-[#284643] pb-1.5">
              Explore
            </h4>
            <ul className="space-y-1.5 text-sm text-white">
              <li>
                <Link href="/about" className="hover:text-[#dfc488] transition-colors block whitespace-nowrap">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-[#dfc488] transition-colors block whitespace-nowrap">
                  Academics
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-[#dfc488] transition-colors block whitespace-nowrap">
                  Facilities
                </Link>
              </li>
              <li>
                <Link href="/school-life" className="hover:text-[#dfc488] transition-colors block whitespace-nowrap">
                  School Life
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#dfc488] transition-colors block whitespace-nowrap">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-[#dfc488] transition-colors block whitespace-nowrap font-bold text-[#dfc488]">
                  Admissions {settings.admissionsSession}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#dfc488] transition-colors block whitespace-nowrap">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Admissions */}
          <div className="col-span-2 md:col-span-1 lg:col-span-3 order-4 lg:order-3 space-y-2.5">
            <h4 className="text-[#dfc488] font-bold text-xs uppercase tracking-widest font-sans border-b border-[#284643] pb-1.5">
              Admissions Desk
            </h4>
            <p className="text-sm text-white/95 leading-snug">
              Class 1 to 12 (Commerce) • {settings.admissionsSession}
            </p>
            <div className="text-sm space-y-1.5 text-white">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#c29b38] shrink-0" />
                <a href={telHref} className="font-bold hover:underline">{settings.officePhone}</a>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#c29b38] shrink-0" />
                <span>{settings.officeHours}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#c29b38] shrink-0" />
                <a href={mailHref} className="text-xs sm:text-[13px] hover:underline break-all">{settings.officialEmail}</a>
              </div>
            </div>
            <div className="pt-1">
              <a
                href={settings.enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent w-full justify-center text-sm uppercase tracking-wider font-bold py-2.5 text-center whitespace-nowrap block"
              >
                Enquire Now &rarr;
              </a>
            </div>
          </div>

          {/* Column 4: Important Links */}
          <div className="col-span-1 md:col-span-1 lg:col-span-3 order-3 lg:order-4 space-y-2.5">
            <h4 className="text-[#dfc488] font-bold text-xs uppercase tracking-widest font-sans border-b border-[#284643] pb-1.5">
              Important Links
            </h4>
            <ul className="space-y-1.5 text-sm text-white">
              <li>
                <Link href="/mandatory-disclosure" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5 whitespace-nowrap">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#c29b38] shrink-0" /> CBSE Disclosure
                </Link>
              </li>
              <li>
                <a href={docLinks.feeHref} target="_blank" rel="noopener noreferrer" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5 whitespace-nowrap">
                  <FileText className="w-3.5 h-3.5 text-[#c29b38] shrink-0" /> Fee Structure
                </a>
              </li>
              <li>
                <a href={docLinks.calendarHref} target="_blank" rel="noopener noreferrer" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5 whitespace-nowrap">
                  <FileText className="w-3.5 h-3.5 text-[#c29b38] shrink-0" /> Academic Calendar
                </a>
              </li>
              <li>
                <a href={docLinks.holidayHref} target="_blank" rel="noopener noreferrer" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5 whitespace-nowrap">
                  <FileText className="w-3.5 h-3.5 text-[#c29b38] shrink-0" /> Holiday List
                </a>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5 whitespace-nowrap">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#c29b38] shrink-0" /> Privacy Policy
                </Link>
              </li>
              <li className="pt-0.5">
                <Link href="/mandatory-disclosure" className="text-[#dfc488] hover:underline font-bold inline-flex items-center gap-1 whitespace-nowrap">
                  All {docLinks.docsCount} Documents <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Left-aligned on phone away from floating buttons, single row on desktop */}
        <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs sm:text-sm text-white/90 gap-2 pr-16 sm:pr-14">
          <div className="text-left">
            &copy; {new Date().getFullYear()} Tapovan Vatsalyadham School • Managed by {settings.trustName}.
          </div>
          <div className="flex flex-wrap items-center justify-start sm:justify-end gap-3 text-white">
            <Link href="/mandatory-disclosure" className="hover:text-[#dfc488] transition-colors whitespace-nowrap">CBSE Disclosures</Link>
            <span>&bull;</span>
            <Link href="/privacy-policy" className="hover:text-[#dfc488] transition-colors whitespace-nowrap">Privacy Policy</Link>
            <span>&bull;</span>
            <Link href="/contact" className="hover:text-[#dfc488] transition-colors whitespace-nowrap">Contact Office</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
