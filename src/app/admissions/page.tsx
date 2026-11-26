import React from 'react';
import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import FaqAccordion from '@/components/FaqAccordion';
import { FileCheck, Phone, MapPin, Clock, AlertCircle, GraduationCap } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function AdmissionsPage() {
  const eligibilityCards = [
    {
      label: 'Class 1 Age Eligibility',
      value: 'Minimum 6+ Years',
      desc: 'Boys must be 6+ years by 31st March of admission year (no pre-primary).',
    },
    {
      label: 'Available Classes & Stream',
      value: 'Classes 1 to 12 (Commerce)',
      desc: 'Primary to Senior Secondary Commerce (Science and Arts not offered).',
    },
    {
      label: 'School Category',
      value: 'Boys Day School (English Medium)',
      desc: 'CBSE #430592 • Code 11722 • Day school starting at 7:30 AM.',
    },
  ];

  const admissionSteps = [
    {
      num: '01',
      title: 'Online Enquiry',
      desc: 'Submit student details and grade online.',
      badgeClass: 'bg-[#dfc488] text-[#1e3835]',
      ctaType: 'enquiry' as const,
    },
    {
      num: '02',
      title: 'Campus Visit',
      desc: 'Tour classrooms, labs, and grounds (Mon–Sat, 9:00 AM – 2:00 PM).',
      badgeClass: 'bg-[#2d524f] text-[#dfc488]',
      ctaType: 'map' as const,
    },
    {
      num: '03',
      title: 'Counsellor Interaction',
      desc: 'Brief parent-counsellor meeting on student readiness.',
      badgeClass: 'bg-[#5f4c5f] text-white',
      ctaType: 'note' as const,
      note: 'Academic Guidance',
    },
    {
      num: '04',
      title: 'Document Submission',
      desc: 'Submit documents at the school office to confirm admission.',
      badgeClass: 'bg-[#2d524f] text-white',
      ctaType: 'note' as const,
      note: 'Office Verification',
    },
  ];

  const requiredDocuments = [
    { title: 'Birth Certificate', desc: 'Issued by Municipal Corporation or competent local civil authority.' },
    { title: 'Student Aadhaar Card', desc: 'Copy of valid Aadhaar card of the applicant boy.' },
    { title: "Parents' Aadhaar Cards", desc: 'Copy of government identification / Aadhaar for father and mother.' },
    { title: 'School Leaving Certificate / TC', desc: 'Original Transfer Certificate from previous recognized school (Class 2 onwards).' },
    { title: 'Previous Year Report Card', desc: 'Cumulative grade sheet / marksheet of previous completed class.' },
    { title: 'Passport-size Photographs', desc: 'Recent studio-printed passport-size color photographs of the student.' },
  ];

  const faqData = [
    {
      q: 'Which classes are accepting admissions for Session 2027-28?',
      a: 'Open for Class 1 to Class 12 (Commerce) for boys. Note: classes start from Class 1 (no pre-primary).',
    },
    {
      q: 'What is the minimum age requirement for Class 1 admission?',
      a: '6+ years on or before 31st March of the admission year, per CBSE and NEP norms.',
    },
    {
      q: 'What are the daily school and office timings?',
      a: 'Reporting: 7:30 AM. School: 7:40 AM – 1:40 PM (Std 12 till 1:00 PM). Office hours: Mon–Sat, 9:00 AM – 2:00 PM.',
    },
    {
      q: 'Is school bus transportation available?',
      a: 'Yes, safe school buses cover major routes across Ahmedabad and Gandhinagar.',
    },
  ];

  return (
    <>
      <PageBanner
        title="Admissions Guidelines (Session 2027–28)"
        description="Applications open for Class 1 to Class 12 (Commerce Stream) — CBSE Boys Day School — for Session 2027–28."
        image="/assets/images/dsc00006_optimized.jpg"
        alt="Welcome to Tapovan Sanskarpith Campus and Admissions"
        breadcrumbs={[{ label: 'Admissions 2027–28' }]}
      />

      {/* 2. Key Eligibility & Institutional Scope */}
      <section className="bg-white border-b border-[#e5e1d8] py-6 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Phone: Single Grouped 3-Row Eligibility Sheet */}
          <div className="md:hidden bg-[#faf9f5] rounded-xl border border-[#e5e1d8] divide-y divide-[#e5e1d8] overflow-hidden">
            {eligibilityCards.map((item) => (
              <div key={item.label} className="p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#6d4f23] uppercase tracking-wider">{item.label}</span>
                  <span className="text-sm font-serif font-bold text-[#1e3835] text-right">{item.value}</span>
                </div>
                <p className="text-xs font-normal text-black mt-1 leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Desktop: 3-Column Eligibility Cards */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 text-left">
            {eligibilityCards.map((item) => (
              <div key={item.label} className="bg-[#faf9f5] p-6 rounded-xl border border-[#e5e1d8]">
                <div className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">{item.label}</div>
                <div className="text-xl font-serif font-bold text-[#1e3835] mt-1.5">{item.value}</div>
                <p className="text-base font-normal text-black mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. 4-Step Process: Connected Stepper on Phone, 4-Column Cards on Laptop */}
      <section className="py-10 sm:py-20 bg-[#faf9f5] border-b border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="md:text-center max-w-2xl mx-auto mb-6 sm:mb-14">
            <span className="badge-editorial mb-2 sm:mb-3">Admission Journey</span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif">
              Simple 4-Step Enrollment Procedure
            </h2>
            <p className="text-black text-sm sm:text-base font-normal mt-2 leading-relaxed">
              Four simple steps from online enquiry to seat confirmation.
            </p>
          </div>

          {/* Phone: Connected Vertical Stepper Wizard */}
          <div className="md:hidden relative pl-10 space-y-6 before:content-[''] before:absolute before:left-[15px] before:top-2 before:bottom-6 before:w-0.5 before:bg-[#dfc488]">
            {admissionSteps.map((step) => (
              <div key={step.num} className="relative">
                <div
                  className={`absolute -left-10 top-0 w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs font-serif shadow-xs ring-4 ring-[#faf9f5] ${step.badgeClass}`}
                >
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-[#1e3835] font-serif leading-tight">{step.title}</h3>
                <p className="text-sm font-normal text-black leading-snug mt-1">{step.desc}</p>
                <div className="mt-1.5">
                  {step.ctaType === 'enquiry' && (
                    <a
                      href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-[#6d4f23] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Enquire Now &rarr;</span>
                    </a>
                  )}
                  {step.ctaType === 'map' && (
                    <Link href="/contact" className="text-sm font-bold text-[#1e3835] hover:underline inline-flex items-center gap-1">
                      <span>View Campus Map &rarr;</span>
                    </Link>
                  )}
                  {step.ctaType === 'note' && (
                    <span className="text-xs font-bold text-[#6d4f23] uppercase tracking-wider">{step.note}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: 4-Column Process Cards */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {admissionSteps.map((step) => (
              <div key={step.num} className="bg-white rounded-xl p-6 sm:p-7 border border-[#e5e1d8] flex flex-col justify-between shadow-xs">
                <div>
                  <div className={`w-12 h-12 rounded-xl font-bold flex items-center justify-center text-lg mb-4 font-serif shadow-xs ${step.badgeClass}`}>
                    {step.num}
                  </div>
                  <h3 className="text-xl font-bold text-[#1e3835] mb-2 font-serif">{step.title}</h3>
                  <p className="text-base font-normal text-black leading-relaxed mb-4">{step.desc}</p>
                </div>
                {step.ctaType === 'enquiry' && (
                  <a
                    href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold text-[#6d4f23] hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>Enquire Now</span>
                    <span>&rarr;</span>
                  </a>
                )}
                {step.ctaType === 'map' && (
                  <Link href="/contact" className="text-base font-bold text-[#1e3835] hover:underline inline-flex items-center gap-1.5">
                    <span>View Campus Map</span>
                    <span>&rarr;</span>
                  </Link>
                )}
                {step.ctaType === 'note' && (
                  <span className="text-sm sm:text-base text-black font-bold">{step.note}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Required Documents Checklist & Fee Policy Notice */}
      <section className="py-10 sm:py-20 bg-white border-b border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-6 sm:mb-14">
            <span className="badge-editorial mb-2 sm:mb-3">Checklist for Parents</span>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif">
              Required Documents for Admission
            </h2>
            <p className="text-black text-sm sm:text-base font-normal mt-1.5 sm:mt-2 max-w-2xl leading-relaxed">
              Bring self-attested photocopies during your campus visit:
            </p>
          </div>

          {/* Phone: Compact Single Checklist Sheet */}
          <div className="md:hidden bg-[#faf9f5] rounded-xl border border-[#e5e1d8] divide-y divide-[#e5e1d8] overflow-hidden shadow-xs">
            {requiredDocuments.map((doc) => (
              <div key={doc.title} className="p-3.5 flex items-start gap-3">
                <FileCheck className="w-4 h-4 text-[#c29b38] shrink-0 mt-1" />
                <div>
                  <h4 className="font-serif font-bold text-base text-[#1e3835] leading-snug">{doc.title}</h4>
                  <p className="text-xs font-normal text-black mt-0.5 leading-snug">{doc.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: 3-Column Document Cards */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {requiredDocuments.map((doc, idx) => (
              <div key={idx} className="p-5 sm:p-6 rounded-xl border border-[#e5e1d8] bg-[#faf9f5] hover:border-[#c29b38]/40 transition-colors shadow-xs">
                <div className="flex items-start gap-3.5">
                  <FileCheck className="w-5 h-5 text-[#c29b38] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif font-bold text-lg text-[#1e3835]">{doc.title}</h4>
                    <p className="text-base font-normal text-black mt-1.5 leading-relaxed">{doc.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Fee Guidelines & Campus Contact */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-[#fbf8f0] p-5 sm:p-7 rounded-2xl border border-[#ebdbb4] space-y-3 sm:space-y-4 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#6d4f23] text-xs sm:text-sm font-bold uppercase tracking-wider">
                  <AlertCircle className="w-4 h-4 text-[#c29b38]" />
                  <span>Fee Structure Policy</span>
                </div>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#1e3835] mt-1.5 sm:mt-2">
                  Current Fee Details
                </h3>
                <p className="text-sm sm:text-base font-normal text-black leading-relaxed mt-1.5 sm:mt-2">
                  Fee details for 2027–28 are shared by the school office or during your visit.
                </p>
              </div>
              <div className="pt-3 sm:pt-4 border-t border-[#ebdbb4]/70 space-y-2 text-sm sm:text-base">
                <a
                  href="tel:+919104399672"
                  className="flex items-center gap-2 font-bold text-black hover:underline"
                >
                  <Phone className="w-4 h-4 text-[#6d4f23]" />
                  <span>Admissions Helpline: +91 9104399672</span>
                </a>
                <div className="flex items-center gap-2 text-black font-medium">
                  <Clock className="w-4 h-4 text-[#6d4f23]" />
                  <span>Office Hours: Mon – Sat (9:00 AM – 2:00 PM)</span>
                </div>
              </div>
            </div>

            <div className="bg-[#faf9f5] p-5 sm:p-7 rounded-2xl border border-[#e5e1d8] shadow-xs flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center gap-2 text-[#1e3835] text-xs sm:text-sm font-bold uppercase tracking-wider">
                  <MapPin className="w-4 h-4 text-[#c29b38]" />
                  <span>Campus Location</span>
                </div>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#1e3835] mt-1.5 sm:mt-2">
                  Campus Address &amp; Directions
                </h3>
                <p className="text-sm sm:text-base font-normal text-black mt-1.5 sm:mt-2 leading-relaxed">
                  Tapovan Sanskar Pith, Near Tapovan Circle, Amiyapur, Gandhinagar, Gujarat 382424.
                </p>
              </div>
              <div className="pt-3 sm:pt-4 border-t border-[#e5e1d8] flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base">
                <a
                  href="https://maps.google.com/?q=Tapovan+Sanskar+Pith,+Near+Tapovan+Circle,+Amiyapur,+Gandhinagar,+Gujarat+382424"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#6d4f23] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Get Direction</span>
                  <span>&rarr;</span>
                </a>
                <span className="text-xs sm:text-sm text-black font-medium">Near Tapovan Circle, Ahmedabad</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions */}
      <section id="faq-section" className="py-10 sm:py-20 bg-[#faf9f5] border-b border-[#e5e1d8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-xl mx-auto mb-7 sm:mb-12 space-y-2">
            <span className="badge-editorial">Parent Inquiries</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
              Frequently Asked Questions
            </h2>
            <p className="text-sm sm:text-base font-normal text-black leading-relaxed">
              Quick answers on admissions, eligibility, buses, and school timings.
            </p>
          </div>

          <FaqAccordion items={faqData} />

        </div>
      </section>

      {/* 6. Admission Enquiry Section */}
      <section id="form-section" className="py-10 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#faf9f5] rounded-2xl p-5 sm:p-12 border border-[#e5e1d8] shadow-sm text-center">

            <div className="max-w-2xl mx-auto mb-5 sm:mb-8 space-y-2">
              <span className="badge-editorial">Preliminary Registration</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
                Admission Enquiry
              </h2>
              <p className="text-sm sm:text-base text-black leading-relaxed font-medium">
                Academic Session 2027–28 • CBSE Boys Day School (Std 1 to 12 Commerce)
              </p>
            </div>

            {/* Direct Enquire Action */}
            <div className="flex flex-col items-center justify-center gap-3 sm:gap-4">
              <a
                href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent w-full sm:w-auto text-sm sm:text-lg py-3.5 sm:py-4 px-8 sm:px-10 font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2.5 shadow-md hover:scale-[1.02] transition-transform"
              >
                <GraduationCap className="w-5 h-5" />
                <span>Enquire Now &rarr;</span>
              </a>

              {/* Direct Channels */}
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-sm sm:text-base text-black">
                <a
                  href="https://wa.me/919104399672?text=Hello%20Tapovan%20School%2C%20I%20would%20like%20to%20enquire%20about%20Admissions%20for%20Session%202027-28."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#15803d] font-bold hover:underline"
                >
                  <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <span className="text-black">•</span>
                <a
                  href="tel:+919104399672"
                  className="inline-flex items-center gap-1.5 text-black font-bold hover:underline"
                >
                  <Phone className="w-4 h-4 text-[#6d4f23]" />
                  <span>+91 9104399672</span>
                </a>
              </div>
            </div>

            {/* Quick Criteria Strip: 3-Col Compact Strip on Mobile too */}
            <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-2 sm:gap-3 text-left max-w-2xl mx-auto">
              <div className="p-2.5 sm:p-4 bg-white rounded-xl border border-[#ebdcb8]">
                <span className="font-bold text-[#6d4f23] block text-[10px] sm:text-sm uppercase tracking-wider">Grades</span>
                <span className="text-xs sm:text-base font-bold text-black mt-0.5 block leading-tight">Std 1–12 Comm.</span>
              </div>
              <div className="p-2.5 sm:p-4 bg-white rounded-xl border border-[#ebdcb8]">
                <span className="font-bold text-[#6d4f23] block text-[10px] sm:text-sm uppercase tracking-wider">Class 1 Age</span>
                <span className="text-xs sm:text-base font-bold text-black mt-0.5 block leading-tight">Min 6+ years</span>
              </div>
              <div className="p-2.5 sm:p-4 bg-white rounded-xl border border-[#ebdcb8]">
                <span className="font-bold text-[#6d4f23] block text-[10px] sm:text-sm uppercase tracking-wider">School Type</span>
                <span className="text-xs sm:text-base font-bold text-black mt-0.5 block leading-tight">Boys Day CBSE</span>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
