import React from 'react';
import Link from 'next/link';
import { Home, Phone } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4 bg-[#faf9f5]">
      <div className="max-w-xl w-full text-center space-y-6">
        <div className="inline-block p-4 rounded-full bg-[#f2efe9] text-[#6d4f23]">
          <span className="font-serif font-bold text-4xl sm:text-6xl text-[#1e3835]">404</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
          Page Not Found
        </h1>

        <p className="text-black text-base leading-relaxed max-w-md mx-auto">
          The page you are looking for may have been moved, renamed, or is temporarily unavailable. Please explore our main sections below.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <Link href="/" className="btn-primary text-sm sm:text-base font-bold py-3 px-6">
            <Home className="w-4 h-4 mr-1.5" /> Return to Homepage
          </Link>
          <Link href="/admissions" className="btn-accent text-sm sm:text-base font-bold py-3 px-6">
            Admissions 2027-28
          </Link>
          <Link href="/contact" className="btn-outline text-sm sm:text-base font-bold py-3 px-6">
            <Phone className="w-4 h-4 mr-1.5" /> Contact School Office
          </Link>
        </div>

        <div className="pt-8 border-t border-[#e5e1d8] text-sm font-medium text-black">
          Tapovan Vatsalyadham School (English Medium) • Near Tapovan Circle, Ahmedabad
        </div>
      </div>
    </div>
  );
}
