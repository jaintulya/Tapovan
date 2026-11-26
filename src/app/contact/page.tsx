import React from 'react';
import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import { MapPin, Phone, Mail, Clock, ArrowRight, ArrowUpRight, GraduationCap } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function ContactPage() {
  return (
    <>
      {/* Page Title Banner with Genuine School Photograph */}
      <PageBanner
        title="Contact Campus Office & Directions"
        description="Contact our campus office near Tapovan Circle for admissions or visits."
        image="/assets/images/campus_courtyard.jpg"
        alt="Tapovan Vatsalyadham Campus Courtyard"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      {/* Main Content: Institutional Contact & Admission Hub (No Form) */}
      <section className="py-8 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Mobile 1-Tap Quick Actions Dock (Phone ONLY) */}
          <div className="md:hidden grid grid-cols-3 gap-2 mb-6">
            <a
              href="tel:+919104399672"
              className="flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-xl bg-[#2d524f] text-white font-bold text-xs shadow-xs active:scale-95 transition-transform"
            >
              <Phone className="w-4 h-4 text-[#dfc488]" />
              <span>Call Desk</span>
            </a>
            <a
              href="https://wa.me/919104399672?text=Hello%20Tapovan%20Vatsalyadham%20School,%20I%20would%20like%20to%20enquire%20about%20Admissions%20for%20Session%202027-28."
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-xl bg-[#25D366] text-white font-bold text-xs shadow-xs active:scale-95 transition-transform"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current" />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://maps.google.com/?q=Tapovan+Sanskar+Pith,+Near+Tapovan+Circle,+Amiyapur,+Gandhinagar,+Gujarat+382424"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-xl bg-[#fbf8f0] text-[#6d4f23] border border-[#ebdbb4] font-bold text-xs shadow-xs active:scale-95 transition-transform"
            >
              <MapPin className="w-4 h-4 text-[#c29b38]" />
              <span>Get Direction</span>
            </a>
          </div>

          {/* Section Introduction */}
          <div className="max-w-3xl mb-6 sm:mb-14">
            <span className="badge-editorial mb-2 sm:mb-3">Institutional Helpdesk</span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif leading-tight mt-1">
              Tapovan Vatsalyadham School (English Medium)
            </h2>
            <p className="text-black text-sm sm:text-[17px] leading-relaxed mt-2 sm:mt-3">
              Near Tapovan Circle, easily accessible from Ahmedabad and Gandhinagar. Open Monday to Saturday.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">

            {/* Phone Unified Contact Directory Sheet (md:hidden - avoids 5 separate stacked cards) */}
            <div className="md:hidden bg-[#faf9f5] rounded-xl border border-[#e5e1d8] divide-y divide-[#e5e1d8] overflow-hidden shadow-xs">
              <div className="p-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#c29b38] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="text-xs font-bold text-[#6d4f23] uppercase tracking-wider">Campus Address</div>
                  <p className="text-sm text-black leading-snug mt-0.5">
                    Tapovan Sanskar Pith, Near Tapovan Circle, Amiyapur, Gandhinagar, Gujarat 382424
                  </p>
                  <a
                    href="https://maps.google.com/?q=Tapovan+Sanskar+Pith,+Near+Tapovan+Circle,+Amiyapur,+Gandhinagar,+Gujarat+382424"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#6d4f23] inline-flex items-center gap-1 mt-1.5"
                  >
                    Get Direction <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#1e3835] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[#1e3835] uppercase tracking-wider">Helpline &amp; Office</div>
                    <a href="tel:+919104399672" className="text-base font-bold text-black block mt-0.5">
                      +91 9104399672
                    </a>
                  </div>
                </div>
                <span className="text-xs font-semibold text-black bg-white px-2.5 py-1 rounded border border-[#e5e1d8] shrink-0">
                  9 AM – 2 PM
                </span>
              </div>

              <div className="p-4 flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#c29b38] shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#1e3835] uppercase tracking-wider">Official Email</div>
                  <a href="mailto:officetvds@tapovanvatsalyadham.com" className="text-sm font-bold text-black break-all block mt-0.5">
                    officetvds@tapovanvatsalyadham.com
                  </a>
                </div>
              </div>

              <div className="px-4 py-3 bg-white flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#1e3835] uppercase tracking-wider">Social</span>
                <div className="flex items-center gap-2">
                  <a
                    href="https://www.facebook.com/share/1GsNtBJVV6/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-md bg-[#f0f4f8] text-[#1877F2] font-bold text-xs"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.instagram.com/tapovan_dayschool"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 rounded-md bg-[#fdf2f8] text-[#E1306C] font-bold text-xs"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>

            {/* Desktop/Tablet: Left Direct Institutional Helpdesk Cards (5 Cols, hidden on phone) */}
            <div className="hidden md:block lg:col-span-5 space-y-4">

              {/* Campus Address Card */}
              <div className="p-5 sm:p-6 bg-[#faf9f5] rounded-xl border border-[#e5e1d8] flex items-start gap-4 shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-[#fbf8f0] text-[#6d4f23] border border-[#ebdbb4] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#1e3835] text-lg mb-1 font-serif">Campus Address</h3>
                  <p className="text-black text-base leading-relaxed">
                    Tapovan Sanskar Pith, Near Tapovan Circle,<br />
                    Amiyapur, Gandhinagar, Gujarat 382424
                  </p>
                  <a
                    href="https://maps.google.com/?q=Tapovan+Sanskar+Pith,+Near+Tapovan+Circle,+Amiyapur,+Gandhinagar,+Gujarat+382424"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#6d4f23] font-bold hover:underline inline-flex items-center gap-1.5 mt-2.5 text-base"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Admissions Helpline & Reception */}
              <div className="p-5 sm:p-6 bg-[#faf9f5] rounded-xl border border-[#e5e1d8] flex items-start gap-4 shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-[#f0f5f3] text-[#1e3835] border border-[#c4dbd5] flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-[#1e3835] text-lg mb-1 font-serif">School Reception &amp; Admissions</h3>
                  <p className="text-black text-sm sm:text-base mb-2">Admission helpline &amp; campus visits</p>
                  <a href="tel:+919104399672" className="text-black font-bold hover:underline text-lg">
                    +91 9104399672
                  </a>
                </div>
              </div>

              {/* Official WhatsApp */}
              <div className="p-5 sm:p-6 bg-[#f0fdf4] rounded-xl border border-emerald-200 flex items-start gap-4 shadow-xs">
                <div className="w-12 h-12 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <WhatsAppIcon className="w-6 h-6 fill-current" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-black text-lg mb-1 font-serif">WhatsApp Helpdesk</h3>
                  <p className="text-black text-sm sm:text-base mb-2">Quick answers on admissions and visits</p>
                  <a
                    href="https://wa.me/919104399672?text=Hello%20Tapovan%20Vatsalyadham%20School,%20I%20would%20like%20to%20enquire%20about%20Admissions%20for%20Session%202027-28."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#15803d] font-bold hover:underline text-base inline-flex items-center gap-1.5"
                  >
                    <span>Chat on WhatsApp (+91 9104399672)</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Visiting Hours & Email */}
              <div className="p-5 sm:p-6 bg-[#faf9f5] rounded-xl border border-[#e5e1d8] space-y-3 text-base text-black shadow-xs">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#c29b38] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#1e3835]">Visiting &amp; Office Hours:</strong>
                    <span>Monday – Saturday, 9:00 AM – 2:00 PM</span>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-2 border-t border-[#e5e1d8]">
                  <Mail className="w-5 h-5 text-[#c29b38] shrink-0 mt-1" />
                  <div>
                    <strong className="block text-[#1e3835]">Email Address:</strong>
                    <a href="mailto:officetvds@tapovanvatsalyadham.com" className="text-black font-bold hover:underline break-all">
                      officetvds@tapovanvatsalyadham.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Media Community */}
              <div className="p-5 sm:p-6 bg-white rounded-xl border border-[#e5e1d8] space-y-3 shadow-xs">
                <div className="font-serif font-bold text-[#1e3835] text-base uppercase tracking-wider">Follow Our Campus Community</div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="https://www.facebook.com/share/1GsNtBJVV6/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#f0f4f8] text-[#1877F2] font-bold text-sm sm:text-base hover:bg-[#e4ebf5] transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    <span>Facebook</span>
                  </a>
                  <a
                    href="https://www.instagram.com/tapovan_dayschool"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#fdf2f8] text-[#E1306C] font-bold text-sm sm:text-base hover:bg-[#fae8f3] transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    <span>Instagram (@tapovan_dayschool)</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Right: Admission & Campus Visit Hub (7 Cols) */}
            <div className="lg:col-span-7 space-y-6">

              {/* Primary Admission Card */}
              <div className="bg-[#faf9f5] rounded-2xl border border-[#e5e1d8] p-5 sm:p-10 shadow-sm space-y-5 sm:space-y-6">
                <div>
                  <span className="badge-editorial mb-2 sm:mb-3">Admissions Open 2027–28</span>
                  <h3 className="font-bold text-[#1e3835] text-xl sm:text-3xl font-serif mt-1">
                    Apply for Admission or Schedule a Visit
                  </h3>
                  <p className="text-black text-sm sm:text-base leading-relaxed mt-2 sm:mt-3">
                    Admissions open for Class 1 to Class 12 (Commerce) for boys. Submit your enquiry online:
                  </p>
                </div>

                {/* Primary CTA Button */}
                <div className="p-4 sm:p-6 bg-white rounded-xl border border-[#e5e1d8] space-y-3 sm:space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#dfc488]/30 text-[#6d4f23] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <div className="font-bold text-[#1e3835] text-base sm:text-lg font-serif">Admission Enquiry</div>
                      <div className="text-xs sm:text-sm text-black font-medium">Session 2027–28 • Class 1 to 12 (Commerce)</div>
                    </div>
                  </div>

                  <a
                    href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent w-full justify-center text-sm sm:text-base py-3.5 sm:py-4 px-6 font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-md hover:scale-[1.01] transition-transform"
                  >
                    <GraduationCap className="w-5 h-5 shrink-0" />
                    <span>Enquire Now &rarr;</span>
                  </a>
                </div>

                {/* Key Guidance Points (2x2 compact grid on phone, 2-col on desktop) */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-4 pt-1 sm:pt-2">
                  <div className="p-3 sm:p-4 bg-white rounded-xl border border-[#e5e1d8] space-y-0.5 sm:space-y-1">
                    <div className="text-[11px] sm:text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Class 1 Age</div>
                    <div className="font-bold text-sm sm:text-base text-[#1e3835]">Min 6+ Years</div>
                    <p className="text-xs sm:text-sm text-black leading-snug">By 31st March of admission year.</p>
                  </div>

                  <div className="p-3 sm:p-4 bg-white rounded-xl border border-[#e5e1d8] space-y-0.5 sm:space-y-1">
                    <div className="text-[11px] sm:text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Grades</div>
                    <div className="font-bold text-sm sm:text-base text-[#1e3835]">Std 1 to 12 Commerce</div>
                    <p className="text-xs sm:text-sm text-black leading-snug">English Medium Boys School.</p>
                  </div>

                  <div className="p-3 sm:p-4 bg-white rounded-xl border border-[#e5e1d8] space-y-0.5 sm:space-y-1">
                    <div className="text-[11px] sm:text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Schedule</div>
                    <div className="font-bold text-sm sm:text-base text-[#1e3835]">7:30 AM – 1:40 PM</div>
                    <p className="text-xs sm:text-sm text-black leading-snug">Morning prayers, classes &amp; sports.</p>
                  </div>

                  <div className="p-3 sm:p-4 bg-white rounded-xl border border-[#e5e1d8] space-y-0.5 sm:space-y-1">
                    <div className="text-[11px] sm:text-sm font-bold text-[#6d4f23] uppercase tracking-wider">School Bus</div>
                    <div className="font-bold text-sm sm:text-base text-[#1e3835] leading-snug">Ahmedabad &amp; Gandhinagar</div>
                    <p className="text-xs sm:text-sm text-black leading-snug">Safe buses across key routes.</p>
                  </div>
                </div>

                {/* Secondary Action: Admissions Page Link */}
                <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 text-sm sm:text-base">
                  <span className="text-black font-medium">Need full steps &amp; document checklist?</span>
                  <Link
                    href="/admissions"
                    className="text-[#1e3835] font-bold hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>View Admission Guidelines</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Campus Location Map & Directions Section */}
      <section className="py-10 sm:py-20 bg-[#faf9f5] border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#e5e1d8] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">

            {/* Map Info Box */}
            <div className="lg:col-span-5 p-5 sm:p-10 flex flex-col justify-between bg-[#faf9f5] border-b lg:border-b-0 lg:border-r border-[#e5e1d8] space-y-4 sm:space-y-6">
              <div>
                <span className="badge-editorial">Campus Location</span>
                <h3 className="text-xl sm:text-3xl font-serif font-bold text-[#1e3835] mt-2">
                  Campus Location &amp; Visiting Hours
                </h3>
                <p className="text-black text-sm sm:text-base leading-relaxed mt-2 sm:mt-3">
                  Near Tapovan Circle, Amiyapur. Visit us for a guided campus tour.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3.5 text-sm sm:text-base text-black">
                <div className="p-3 sm:p-4 bg-white rounded-lg border border-[#e5e1d8]">
                  <strong className="block text-[#1e3835] mb-0.5">Visiting Hours:</strong>
                  <span>Monday to Saturday, 9:00 AM – 2:00 PM</span>
                </div>
                <div className="p-3 sm:p-4 bg-white rounded-lg border border-[#e5e1d8]">
                  <strong className="block text-[#1e3835] mb-0.5">Landmark:</strong>
                  <span>Near Tapovan Circle (Ahmedabad - Gandhinagar Highway)</span>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Tapovan+Sanskar+Pith,+Near+Tapovan+Circle,+Amiyapur,+Gandhinagar,+Gujarat+382424"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm sm:text-base py-3 sm:py-3.5 justify-center inline-flex items-center gap-2"
              >
                <span>Get Direction</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>

            {/* Google Map Embed */}
            <div className="lg:col-span-7 h-64 sm:h-96 lg:h-auto min-h-[260px] sm:min-h-[360px] bg-slate-200">
              <iframe
                title="Tapovan Vatsalyadham Campus Map"
                src="https://maps.google.com/maps?q=Tapovan%20Sanskar%20Pith%20Amiyapur%20Gandhinagar&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
