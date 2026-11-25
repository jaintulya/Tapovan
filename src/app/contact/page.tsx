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
        description="Reach out regarding admissions for Session 2027–28, curriculum details, or to schedule a campus visit with our admissions team at Amiyapur, near Tapovan Circle."
        image="/assets/images/campus_courtyard.jpg"
        alt="Tapovan Vatsalyadham Campus Courtyard"
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      {/* Main Content: Institutional Contact & Admission Hub (No Form) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Introduction */}
          <div className="max-w-3xl mb-12 sm:mb-16">
            <span className="badge-editorial mb-3">Institutional Helpdesk</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif leading-tight mt-2">
              Tapovan Vatsalyadham School (English Medium)
            </h2>
            <p className="text-black text-base sm:text-[17px] leading-relaxed mt-3">
              Located near Tapovan Circle, Ahmedabad. Easily accessible from across Ahmedabad (Chandkheda, Motera, Sabarmati, SG Highway) and Gandhinagar. Our administration office is open Monday through Saturday to welcome parents and prospective students.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* Left: Direct Institutional Helpdesk Cards (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">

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
                  <p className="text-black text-sm sm:text-base mb-2">General inquiries, admission helpline &amp; campus visits</p>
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
                  <p className="text-black text-sm sm:text-base mb-2">Instant answers regarding admission criteria &amp; school tour bookings</p>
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

            {/* Right: Admission & Campus Visit Hub (7 Cols) - Clean, Direct, Action-Oriented */}
            <div className="lg:col-span-7 space-y-6">

              {/* Primary Admission Card */}
              <div className="bg-[#faf9f5] rounded-2xl border border-[#e5e1d8] p-7 sm:p-10 shadow-sm space-y-6">
                <div>
                  <span className="badge-editorial mb-3">Admissions Open 2027–28</span>
                  <h3 className="font-bold text-[#1e3835] text-2xl sm:text-3xl font-serif mt-1">
                    Apply for Admission or Schedule a Visit
                  </h3>
                  <p className="text-black text-base leading-relaxed mt-3">
                    Admissions are open for Class 1 up to Class 12 (Commerce Stream) for boys. Parents seeking admission can directly submit an online enquiry:
                  </p>
                </div>

                {/* Primary CTA Button */}
                <div className="p-6 bg-white rounded-xl border border-[#e5e1d8] space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg bg-[#dfc488]/30 text-[#6d4f23] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold text-[#1e3835] text-lg font-serif">Admission Enquiry</div>
                      <div className="text-sm text-black font-medium">Session 2027–28 • Class 1 to 12 (Commerce)</div>
                    </div>
                  </div>

                  <a
                    href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent w-full justify-center text-base py-4 px-6 font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-md hover:scale-[1.01] transition-transform"
                  >
                    <GraduationCap className="w-5 h-5 shrink-0" />
                    <span>Enquire Now &rarr;</span>
                  </a>
                </div>

                {/* Key Guidance Points */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-white rounded-xl border border-[#e5e1d8] space-y-1">
                    <div className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Class 1 Eligibility</div>
                    <div className="font-bold text-base text-[#1e3835]">Minimum Age 6+ Years</div>
                    <p className="text-sm text-black">On or before 31st March of admission year.</p>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-[#e5e1d8] space-y-1">
                    <div className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Available Classes</div>
                    <div className="font-bold text-base text-[#1e3835]">Class 1 to 12 (Commerce)</div>
                    <p className="text-sm text-black">English Medium CBSE Boys Day School.</p>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-[#e5e1d8] space-y-1">
                    <div className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Daily Schedule</div>
                    <div className="font-bold text-base text-[#1e3835]">7:30 AM – 2:00 PM</div>
                    <p className="text-sm text-black">Morning prayers, academics, sports &amp; lunch.</p>
                  </div>

                  <div className="p-4 bg-white rounded-xl border border-[#e5e1d8] space-y-1">
                    <div className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">School Bus Service</div>
                    <div className="font-bold text-base text-[#1e3835]">Ahmedabad &amp; Gandhinagar</div>
                    <p className="text-sm text-black">Dedicated safe transport across key routes.</p>
                  </div>
                </div>

                {/* Secondary Action: Admissions Page Link */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-base">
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

      {/* Campus Location Map & Directions Section (Full Width, Perfectly Balanced) */}
      <section className="py-16 sm:py-20 bg-[#faf9f5] border-t border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-[#e5e1d8] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12">

            {/* Map Info Box */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between bg-[#faf9f5] border-b lg:border-b-0 lg:border-r border-[#e5e1d8] space-y-6">
              <div>
                <span className="badge-editorial">Campus Location</span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1e3835] mt-2">
                  Campus Location &amp; Visiting Hours
                </h3>
                <p className="text-black text-base leading-relaxed mt-3">
                  Located near Tapovan Circle, Amiyapur. Parents and guardians are welcome to visit for guided admissions walkthroughs.
                </p>
              </div>

              <div className="space-y-3.5 text-base text-black">
                <div className="p-4 bg-white rounded-lg border border-[#e5e1d8]">
                  <strong className="block text-[#1e3835] mb-0.5">Visiting Hours:</strong>
                  <span>Monday to Saturday, 9:00 AM – 2:00 PM</span>
                </div>
                <div className="p-4 bg-white rounded-lg border border-[#e5e1d8]">
                  <strong className="block text-[#1e3835] mb-0.5">Landmark:</strong>
                  <span>Near Tapovan Circle (Ahmedabad - Gandhinagar Highway)</span>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Tapovan+Sanskar+Pith,+Near+Tapovan+Circle,+Amiyapur,+Gandhinagar,+Gujarat+382424"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-base py-3.5 justify-center inline-flex items-center gap-2"
              >
                <span>Get Driving Directions</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>

            {/* Google Map Embed */}
            <div className="lg:col-span-7 h-80 sm:h-96 lg:h-auto min-h-[360px] bg-slate-200">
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
