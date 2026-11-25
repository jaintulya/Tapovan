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

export default function Footer() {
  return (
    <footer className="bg-[#1e3835] text-white text-sm border-t border-[#284643] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-12 border-b border-[#284643]">

          {/* Column 1: School Identity (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/assets/images/logo_4k.png"
                alt="Tapovan Vatsalyadham Crest"
                width={48}
                height={48}
                sizes="48px"
                className="h-12 w-12 object-contain brightness-105 shrink-0"
              />
              <div>
                <h3 className="font-serif font-bold text-lg text-white tracking-tight leading-tight">
                  TAPOVAN VATSALYADHAM
                </h3>
                <p className="text-xs font-bold text-[#dfc488] uppercase tracking-wider">
                  English Medium Boys Day School
                </p>
              </div>
            </Link>

            <p className="text-white text-base leading-relaxed max-w-sm">
              Dedicated to academic excellence and ethical leadership under the philanthropic stewardship of <strong>Jivan Jagruti Trust</strong>. Fostering Bhakti, Maitri, Shuddhi, and Shaurya.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/tapovan_dayschool"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#2d524f] border border-[#355653] flex items-center justify-center text-[#dfc488] hover:bg-[#c29b38] hover:text-[#1e3835] transition-colors"
                aria-label="Follow Tapovan School on Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/1GsNtBJVV6/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#2d524f] border border-[#355653] flex items-center justify-center text-[#dfc488] hover:bg-[#c29b38] hover:text-[#1e3835] transition-colors"
                aria-label="Follow Tapovan School on Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            </div>

            <div className="space-y-2.5 pt-2 text-base text-white">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#c29b38] shrink-0 mt-1" />
                <span className="leading-snug">
                  Tapovan Sanskar Pith, Near Tapovan Circle, Amiyapur, Gandhinagar, Gujarat 382424
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-[#c29b38] shrink-0" />
                <span>CBSE Affiliation No. <strong>430592</strong> • School Code: <strong>11722</strong></span>
              </div>
              <div className="flex items-center gap-2.5 text-[#dfc488] font-serif italic text-sm">
                <span>धर्मो रक्षति रक्षितः</span>
              </div>
            </div>
          </div>

          {/* Column 2: Explore (2 cols on lg) - Admissions before Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[#dfc488] font-bold text-sm uppercase tracking-widest font-sans border-b border-[#284643] pb-2">
              Explore
            </h4>
            <ul className="space-y-2.5 text-base text-white">
              <li>
                <Link href="/about" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5">
                  About Our School
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5">
                  Academic Curriculum
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5">
                  Campus Facilities
                </Link>
              </li>
              <li>
                <Link href="/school-life" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5">
                  Daily Routine &amp; Timetable
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5">
                  Campus Photo Gallery
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5 font-bold text-[#dfc488]">
                  Admissions 2027–28
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Admissions (4 cols on lg) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-[#dfc488] font-bold text-sm uppercase tracking-widest font-sans border-b border-[#284643] pb-2">
              Admissions Desk
            </h4>
            <p className="text-sm sm:text-base text-white leading-relaxed">
              Admissions open for Std 1 to 12 (Commerce Stream) for Academic Session 2027–28.
            </p>
            <div className="text-sm sm:text-base space-y-2 text-white">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#c29b38] shrink-0" />
                <span>Helpline: <a href="tel:+919104399672" className="text-white font-bold hover:underline">+91 9104399672</a></span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#c29b38] shrink-0" />
                <span>Office: Mon–Sat 9:00 AM – 2:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#c29b38] shrink-0" />
                <a href="mailto:officetvds@tapovanvatsalyadham.com" className="text-white hover:underline text-sm break-words">officetvds@tapovanvatsalyadham.com</a>
              </div>
            </div>
            <div className="pt-1">
              <a
                href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent w-full justify-center text-sm sm:text-base uppercase tracking-wider font-bold py-3 text-center whitespace-nowrap block"
              >
                Enquire Now &rarr;
              </a>
            </div>
          </div>

          {/* Column 4: Important Links (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[#dfc488] font-bold text-sm uppercase tracking-widest font-sans border-b border-[#284643] pb-2">
              Important Links
            </h4>
            <ul className="space-y-2.5 text-sm sm:text-base text-white">
              <li>
                <Link href="/mandatory-disclosure" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#c29b38] shrink-0" /> CBSE Mandatory Disclosure
                </Link>
              </li>
              <li>
                <a href="/assets/docs/fee-structure-2025-26.pdf" target="_blank" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#c29b38] shrink-0" /> Approved Fee Structure (2026–27)
                </a>
              </li>
              <li>
                <a href="/assets/docs/academic-calendar-2025-26.pdf" target="_blank" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#c29b38] shrink-0" /> Academic Calendar (2026–27)
                </a>
              </li>
              <li>
                <a href="/assets/docs/annual-holiday-list-2025-26.pdf" target="_blank" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#c29b38] shrink-0" /> Annual Holiday List (2026–27)
                </a>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#dfc488] transition-colors flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#c29b38] shrink-0" /> Privacy Policy &amp; Data Protection
                </Link>
              </li>
              <li className="pt-1">
                <Link href="/mandatory-disclosure" className="text-[#dfc488] hover:underline font-bold inline-flex items-center gap-1 whitespace-nowrap">
                  View All 19 Public Documents <ArrowRight className="w-4 h-4" />
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-white/90 gap-4">
          <div>
            &copy; {new Date().getFullYear()} Tapovan Vatsalyadham School (English Medium). Managed by Jivan Jagruti Trust. All Rights Reserved.
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-white">
            <Link href="/mandatory-disclosure" className="hover:text-[#dfc488] transition-colors">CBSE Disclosures</Link>
            <span>•</span>
            <Link href="/privacy-policy" className="hover:text-[#dfc488] transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-[#dfc488] transition-colors">Campus Hours</Link>
            <span>•</span>
            <Link href="/about" className="hover:text-[#dfc488] transition-colors">Governance &amp; Trust</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
