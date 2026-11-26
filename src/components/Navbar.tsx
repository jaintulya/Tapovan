'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  GraduationCap,
  ChevronDown,
  Building2,
  Clock,
  Images,
  Phone,
  MapPin,
  X,
  ArrowRight
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const pathname = usePathname();
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  // Warm-prefetch all site routes on browser idle so dropdown & drawer clicks switch instantaneously
  useEffect(() => {
    const routesToWarm = [
      '/',
      '/about',
      '/academics',
      '/facilities',
      '/school-life',
      '/gallery',
      '/mandatory-disclosure',
      '/admissions',
      '/contact',
      '/privacy-policy',
    ];
    const warmAll = () => {
      routesToWarm.forEach((route) => {
        router.prefetch(route);
      });
    };

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(warmAll, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(warmAll, 250);
    return () => clearTimeout(timer);
  }, [router]);

  // Track scroll position for sticky border/shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close desktop dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDesktopDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle Escape key to close open menus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setDesktopDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auto-close drawers on route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setDesktopDropdownOpen(false);
  }, [pathname]);

  const campusLifeSubmenu = [
    { label: 'Campus Facilities', href: '/facilities', icon: Building2, desc: 'Smart classrooms, labs & sports grounds' },
    { label: 'Daily Routine & Timings', href: '/school-life', icon: Clock, desc: 'Assembly, schedule & student life' },
    { label: 'Photo Gallery', href: '/gallery', icon: Images, desc: 'Authentic moments from campus life' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const isCampusLifeActive = () => {
    return pathname.startsWith('/facilities') || pathname.startsWith('/school-life') || pathname.startsWith('/gallery');
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          isScrolled
            ? 'bg-white shadow-md border-b border-[#e2ded4]'
            : 'bg-[#faf9f5] border-b border-[#e5e1d8]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-3">
            {/* School Crest & Institutional Identity */}
            <Link
              href="/"
              className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
              aria-label="Tapovan Vatsalyadham School Home"
            >
              <Image
                src="/assets/images/logo_4k.png"
                alt="Tapovan Vatsalyadham School Crest"
                width={48}
                height={48}
                priority
                sizes="48px"
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain transition-transform group-hover:scale-105 shrink-0"
              />
              <div className="border-l border-[#dcd7cb] pl-2.5 sm:pl-3">
                <div className="font-serif font-bold text-sm sm:text-base 2xl:text-lg text-[#1e3835] tracking-tight leading-tight whitespace-nowrap">
                  TAPOVAN VATSALYADHAM
                </div>
                <div className="text-[11px] sm:text-xs font-bold text-[#6d4f23] uppercase tracking-wider leading-none mt-0.5 whitespace-nowrap">
                  English Medium Boys School
                </div>
              </div>
            </Link>

            {/* Desktop Navigation (Admissions positioned directly before Contact) */}
            <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5" aria-label="Main Navigation">
              <Link
                href="/"
                className={`relative text-sm 2xl:text-[15px] font-bold px-2 2xl:px-3 py-2 transition-colors whitespace-nowrap ${
                  isActive('/')
                    ? 'text-[#1e3835]'
                    : 'text-black hover:text-[#2d524f]'
                }`}
              >
                Home
                {isActive('/') && <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#c29b38]" />}
              </Link>

              <Link
                href="/about"
                className={`relative text-sm 2xl:text-[15px] font-bold px-2 2xl:px-3 py-2 transition-colors whitespace-nowrap ${
                  isActive('/about')
                    ? 'text-[#1e3835]'
                    : 'text-black hover:text-[#2d524f]'
                }`}
              >
                About Us
                {isActive('/about') && <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#c29b38]" />}
              </Link>

              <Link
                href="/academics"
                className={`relative text-sm 2xl:text-[15px] font-bold px-2 2xl:px-3 py-2 transition-colors whitespace-nowrap ${
                  isActive('/academics')
                    ? 'text-[#1e3835]'
                    : 'text-black hover:text-[#2d524f]'
                }`}
              >
                Academics
                {isActive('/academics') && <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#c29b38]" />}
              </Link>

              {/* Campus Life Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDesktopDropdownOpen(true)}
                onMouseLeave={() => setDesktopDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDesktopDropdownOpen(!desktopDropdownOpen)}
                  aria-expanded={desktopDropdownOpen}
                  aria-haspopup="true"
                  className={`relative text-sm 2xl:text-[15px] font-bold px-2 2xl:px-3 py-2 inline-flex items-center gap-1 transition-colors whitespace-nowrap ${
                    isCampusLifeActive() || desktopDropdownOpen
                      ? 'text-[#1e3835]'
                      : 'text-black hover:text-[#2d524f]'
                  }`}
                >
                  <span>Campus Life</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      desktopDropdownOpen ? 'rotate-180 text-[#c29b38]' : 'text-black'
                    }`}
                  />
                  {isCampusLifeActive() && (
                    <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#c29b38]" />
                  )}
                </button>

                {/* Dropdown Menu */}
                {desktopDropdownOpen && (
                  <div
                    className="absolute top-full left-0 w-72 bg-white border border-[#e5e1d8] rounded-lg shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                    role="menu"
                  >
                    {campusLifeSubmenu.map((subItem) => {
                      const SubIcon = subItem.icon;
                      const active = pathname.startsWith(subItem.href);
                      return (
                        <Link
                          key={subItem.label}
                          href={subItem.href}
                          role="menuitem"
                          onClick={() => setDesktopDropdownOpen(false)}
                          className={`flex items-start gap-3 px-4 py-3 hover:bg-[#faf9f5] transition-colors ${
                            active ? 'bg-[#f4f1ea] border-l-2 border-[#2d524f]' : ''
                          }`}
                        >
                          <SubIcon className={`w-4 h-4 mt-0.5 shrink-0 ${active ? 'text-[#1e3835]' : 'text-[#c29b38]'}`} />
                          <div>
                            <div className={`text-sm font-bold ${active ? 'text-[#1e3835]' : 'text-black'}`}>
                              {subItem.label}
                            </div>
                            <div className="text-xs text-black/80 leading-snug mt-0.5">
                              {subItem.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                href="/mandatory-disclosure"
                className={`relative text-sm 2xl:text-[15px] font-bold px-2 2xl:px-3 py-2 transition-colors whitespace-nowrap ${
                  isActive('/mandatory-disclosure')
                    ? 'text-[#1e3835]'
                    : 'text-black hover:text-[#2d524f]'
                }`}
              >
                CBSE Corner
                {isActive('/mandatory-disclosure') && <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#c29b38]" />}
              </Link>

              <Link
                href="/admissions"
                className={`relative text-sm 2xl:text-[15px] font-bold px-2 2xl:px-3 py-2 transition-colors whitespace-nowrap ${
                  isActive('/admissions')
                    ? 'text-[#1e3835]'
                    : 'text-black hover:text-[#2d524f]'
                }`}
              >
                Admissions
                {isActive('/admissions') && <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#c29b38]" />}
              </Link>

              <Link
                href="/contact"
                className={`relative text-sm 2xl:text-[15px] font-bold px-2 2xl:px-3 py-2 transition-colors whitespace-nowrap ${
                  isActive('/contact')
                    ? 'text-[#1e3835]'
                    : 'text-black hover:text-[#2d524f]'
                }`}
              >
                Contact
                {isActive('/contact') && <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#c29b38]" />}
              </Link>
            </nav>

            {/* Desktop CTA & Mobile Hamburger Trigger */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <div className="hidden xl:block shrink-0">
                <a
                  href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-accent !py-2.5 !px-4 2xl:!py-3 2xl:!px-6 !text-sm font-bold uppercase tracking-wider whitespace-nowrap inline-flex items-center gap-2 shadow-sm"
                >
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>Enquire Now</span>
                </a>
              </div>

              {/* Mobile Hamburger Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open Navigation Menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-drawer"
                className="flex xl:hidden items-center justify-center w-10 h-10 rounded-lg bg-[#2d524f] text-white hover:bg-[#3d6763] transition-all shadow-sm active:scale-95 border border-[#284643]"
              >
                <div className="w-5 h-4 flex flex-col justify-between py-0.5">
                  <span className="h-[2px] w-5 bg-white rounded-full" />
                  <div className="flex items-center gap-1">
                    <span className="h-[2px] w-3 bg-[#dfc488] rounded-full" />
                    <span className="h-[2px] w-1.5 bg-white/80 rounded-full" />
                  </div>
                  <span className="h-[2px] w-4 bg-white rounded-full" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] xl:hidden">
          {/* Dimmed Backdrop */}
          <div
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Sheet */}
          <aside
            id="mobile-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-y-0 right-0 w-[82vw] max-w-[340px] bg-white shadow-2xl flex flex-col z-10 border-l border-[#e5e1d8]"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#e5e1d8] bg-[#faf9f5] shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Image
                  src="/assets/images/logo_4k.png"
                  alt="TVS Crest"
                  width={36}
                  height={36}
                  sizes="36px"
                  className="h-9 w-9 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-serif font-bold text-[#1e3835] text-sm leading-tight truncate">
                    TAPOVAN VATSALYADHAM
                  </div>
                  <div className="text-xs text-[#6d4f23] font-bold uppercase tracking-wider truncate">
                    Menu &amp; Navigation
                  </div>
                </div>
              </div>

              {/* Close Button (X) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-lg bg-slate-200/80 hover:bg-slate-300 text-black flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Navigation Items (Admissions positioned before Contact) */}
            <div className="flex-1 overflow-y-auto px-3.5 py-3">
              <nav className="flex flex-col space-y-1">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-3 text-base font-bold rounded-lg flex items-center justify-between transition-colors ${
                    isActive('/') ? 'bg-[#2d524f] text-white' : 'text-black hover:bg-[#faf9f5]'
                  }`}
                >
                  <span>Home</span>
                  <ArrowRight className={`w-4 h-4 ${isActive('/') ? 'text-[#dfc488]' : 'text-black/50'}`} />
                </Link>

                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-3 text-base font-bold rounded-lg flex items-center justify-between transition-colors ${
                    isActive('/about') ? 'bg-[#2d524f] text-white' : 'text-black hover:bg-[#faf9f5]'
                  }`}
                >
                  <span>About Us</span>
                  <ArrowRight className={`w-4 h-4 ${isActive('/about') ? 'text-[#dfc488]' : 'text-black/50'}`} />
                </Link>

                <Link
                  href="/academics"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-3 text-base font-bold rounded-lg flex items-center justify-between transition-colors ${
                    isActive('/academics') ? 'bg-[#2d524f] text-white' : 'text-black hover:bg-[#faf9f5]'
                  }`}
                >
                  <span>Academics</span>
                  <ArrowRight className={`w-4 h-4 ${isActive('/academics') ? 'text-[#dfc488]' : 'text-black/50'}`} />
                </Link>

                {/* Campus Life Expandable Accordion */}
                <div className="rounded-lg border border-[#e5e1d8] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                    aria-expanded={mobileDropdownOpen}
                    className="w-full px-3.5 py-3 text-base font-bold flex items-center justify-between text-black bg-[#faf9f5] hover:bg-[#f4f1ea] transition-colors"
                  >
                    <span>Campus Life</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileDropdownOpen ? 'rotate-180 text-[#6d4f23]' : 'text-black'
                      }`}
                    />
                  </button>

                  {mobileDropdownOpen && (
                    <div className="p-1.5 space-y-1 bg-white border-t border-[#e5e1d8]">
                      {campusLifeSubmenu.map((subItem) => {
                        const SubIcon = subItem.icon;
                        const active = pathname.startsWith(subItem.href);
                        return (
                          <Link
                            key={subItem.label}
                            href={subItem.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`flex items-center gap-2.5 px-3 py-2.5 rounded text-sm font-bold transition-colors ${
                              active ? 'bg-[#2d524f] text-white' : 'text-black hover:bg-[#faf9f5]'
                            }`}
                          >
                            <SubIcon className={`w-4 h-4 ${active ? 'text-[#dfc488]' : 'text-[#c29b38]'}`} />
                            <span>{subItem.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                <Link
                  href="/mandatory-disclosure"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-3 text-base font-bold rounded-lg flex items-center justify-between transition-colors ${
                    isActive('/mandatory-disclosure') ? 'bg-[#2d524f] text-white' : 'text-black hover:bg-[#faf9f5]'
                  }`}
                >
                  <span>CBSE Corner</span>
                  <ArrowRight className={`w-4 h-4 ${isActive('/mandatory-disclosure') ? 'text-[#dfc488]' : 'text-black/50'}`} />
                </Link>

                <Link
                  href="/admissions"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-3 text-base font-bold rounded-lg flex items-center justify-between transition-colors ${
                    isActive('/admissions') ? 'bg-[#2d524f] text-white' : 'text-black hover:bg-[#faf9f5]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <GraduationCap className={`w-4 h-4 ${isActive('/admissions') ? 'text-[#dfc488]' : 'text-[#6d4f23]'}`} />
                    <span>Admissions</span>
                  </span>
                  <ArrowRight className={`w-4 h-4 ${isActive('/admissions') ? 'text-[#dfc488]' : 'text-black/50'}`} />
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3.5 py-3 text-base font-bold rounded-lg flex items-center justify-between transition-colors ${
                    isActive('/contact') ? 'bg-[#2d524f] text-white' : 'text-black hover:bg-[#faf9f5]'
                  }`}
                >
                  <span>Contact</span>
                  <ArrowRight className={`w-4 h-4 ${isActive('/contact') ? 'text-[#dfc488]' : 'text-black/50'}`} />
                </Link>
              </nav>

              {/* Admissions CTA in Drawer */}
              <div className="mt-4 pt-3.5 border-t border-[#e5e1d8]">
                <a
                  href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-accent w-full justify-center text-base uppercase tracking-wider font-bold py-3 text-center whitespace-nowrap inline-flex items-center gap-2"
                >
                  <GraduationCap className="w-5 h-5" />
                  <span>Enquire Now</span>
                </a>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="shrink-0 p-4 border-t border-[#e5e1d8] bg-[#faf9f5] space-y-2 text-sm text-black">
              <a
                href="tel:+919104399672"
                className="flex items-center gap-2 font-bold text-black hover:underline"
              >
                <Phone className="w-4 h-4 text-[#c29b38]" />
                <span>+91 9104399672</span>
              </a>
              <div className="flex items-start gap-2 text-sm text-black font-medium">
                <MapPin className="w-4 h-4 text-[#c29b38] shrink-0 mt-0.5" />
                <span>Near Tapovan Circle, Ahmedabad</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
