import React from 'react';
import Link from 'next/link';
import PageBanner from '@/components/PageBanner';
import FaqAccordion from '@/components/FaqAccordion';
import { FileCheck, Phone, MapPin, Clock, AlertCircle, GraduationCap } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function AdmissionsPage() {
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
      a: 'Admissions for Academic Session 2027-28 are open for Class 1 up to Class 12 (Commerce stream) for boys. Please note that the school begins at Class 1 (there are no pre-primary sections).',
    },
    {
      q: 'What is the minimum age requirement for Class 1 admission?',
      a: 'As per CBSE and National Education Policy norms, the child must be 6+ years of age on or before 31st March of the admission year.',
    },
    {
      q: 'What are the daily school and office timings?',
      a: 'Morning reporting is at 7:30 AM with assembly at 7:40 AM. Classes for Std 1 to 11 run from 7:40 AM to 1:40 PM (Std 12 to 1:00 PM). School administrative office and visiting hours are Monday to Saturday, 9:00 AM to 2:00 PM.',
    },
    {
      q: 'Is school bus transportation available?',
      a: 'Yes, safe and comfortable school bus transportation is available covering major pick-up and drop-off areas across Ahmedabad and Gandhinagar.',
    },
  ];

  return (
    <>
      {/* 1. Page Title Banner with Genuine School Photograph */}
      <PageBanner
        title="Admissions Guidelines (Session 2027–28)"
        description="Welcome to Tapovan Vatsalyadham School (English Medium). We are accepting applications for Class 1 up to Class 12 (Commerce Stream) — CBSE Boys Day School — for Academic Session 2027–28."
        image="/assets/images/dsc00006_optimized.jpg"
        alt="Welcome to Tapovan Sanskarpith Campus and Admissions"
        breadcrumbs={[{ label: 'Admissions 2027–28' }]}
      />

      {/* 2. Key Eligibility & Institutional Scope */}
      <section className="bg-white border-b border-[#e5e1d8] py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-[#faf9f5] p-6 rounded-xl border border-[#e5e1d8]">
              <div className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Class 1 Age Eligibility</div>
              <div className="text-xl font-serif font-bold text-[#1e3835] mt-1.5">Minimum 6+ Years</div>
              <p className="text-base font-normal text-black mt-2 leading-relaxed">
                Applicant boy must be 6 years or older on or before 31st March of the admission year. Pre-primary is not offered.
              </p>
            </div>

            <div className="bg-[#faf9f5] p-6 rounded-xl border border-[#e5e1d8]">
              <div className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">Available Classes &amp; Stream</div>
              <div className="text-xl font-serif font-bold text-[#1e3835] mt-1.5">Classes 1 to 12 (Commerce)</div>
              <p className="text-base font-normal text-black mt-2 leading-relaxed">
                Primary, Middle, Secondary, and Senior Secondary Commerce. Science and Arts streams are not offered.
              </p>
            </div>

            <div className="bg-[#faf9f5] p-6 rounded-xl border border-[#e5e1d8]">
              <div className="text-sm font-bold text-[#6d4f23] uppercase tracking-wider">School Category</div>
              <div className="text-xl font-serif font-bold text-[#1e3835] mt-1.5">Boys Day School (English Medium)</div>
              <p className="text-base font-normal text-black mt-2 leading-relaxed">
                CBSE Affiliation #430592 • School Code: 11722. Recognized day school with daily reporting at 7:30 AM.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 4-Step Process */}
      <section className="py-16 sm:py-20 bg-[#faf9f5] border-b border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="badge-editorial mb-3">Admission Journey</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif">
              Simple 4-Step Enrollment Procedure
            </h2>
            <p className="text-black text-base font-normal mt-3 leading-relaxed">
              Transparent, parent-friendly admission process designed for clarity and guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 sm:p-7 border border-[#e5e1d8] flex flex-col justify-between shadow-xs">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#dfc488] text-[#1e3835] font-bold flex items-center justify-center text-lg mb-4 font-serif shadow-xs">
                  01
                </div>
                <h3 className="text-xl font-bold text-[#1e3835] mb-2 font-serif">Online Enquiry</h3>
                <p className="text-base font-normal text-black leading-relaxed mb-4">
                  Fill out the preliminary enquiry form online with student details and grade.
                </p>
              </div>
              <a
                href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-bold text-[#6d4f23] hover:underline inline-flex items-center gap-1.5"
              >
                <span>Enquire Now</span>
                <span>&rarr;</span>
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-7 border border-[#e5e1d8] flex flex-col justify-between shadow-xs">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#2d524f] text-[#dfc488] font-bold flex items-center justify-center text-lg mb-4 font-serif shadow-xs">
                  02
                </div>
                <h3 className="text-xl font-bold text-[#1e3835] mb-2 font-serif">Campus Visit</h3>
                <p className="text-base font-normal text-black leading-relaxed mb-4">
                  Visit our Amiyapur campus (Mon–Sat, 9:00 AM – 2:00 PM) to inspect smart classrooms, labs, and grounds.
                </p>
              </div>
              <Link href="/contact" className="text-base font-bold text-[#1e3835] hover:underline inline-flex items-center gap-1.5">
                <span>View Campus Map</span>
                <span>&rarr;</span>
              </Link>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-7 border border-[#e5e1d8] flex flex-col justify-between shadow-xs">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#5f4c5f] text-white font-bold flex items-center justify-center text-lg mb-4 font-serif shadow-xs">
                  03
                </div>
                <h3 className="text-xl font-bold text-[#1e3835] mb-2 font-serif">Counsellor Interaction</h3>
                <p className="text-base font-normal text-black leading-relaxed mb-4">
                  One-on-one dialogue with the admission counsellor to discuss academic readiness and school values.
                </p>
              </div>
              <span className="text-sm sm:text-base text-black font-bold">Academic Guidance</span>
            </div>

            <div className="bg-white rounded-xl p-6 sm:p-7 border border-[#e5e1d8] flex flex-col justify-between shadow-xs">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#2d524f] text-white font-bold flex items-center justify-center text-lg mb-4 font-serif shadow-xs">
                  04
                </div>
                <h3 className="text-xl font-bold text-[#1e3835] mb-2 font-serif">Document Submission</h3>
                <p className="text-base font-normal text-black leading-relaxed mb-4">
                  Submit required verified documents at the administrative office to confirm provisional admission.
                </p>
              </div>
              <span className="text-sm sm:text-base text-black font-bold">Office Verification</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Required Documents Checklist & Fee Policy Notice */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section Heading: Full-width across top so nothing comes in line of heading */}
          <div className="mb-10 sm:mb-14">
            <span className="badge-editorial mb-3">Checklist for Parents</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1e3835] font-serif">
              Required Documents for Admission
            </h2>
            <p className="text-black text-base font-normal mt-2 max-w-2xl leading-relaxed">
              Please keep self-attested photocopies ready for submission during campus interaction:
            </p>
          </div>

          {/* 6 Required Documents Cards: Full Width 3-Column Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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

          {/* Fee Guidelines & Campus Contact: Balanced 2-Column Row Below Checklist */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#fbf8f0] p-6 sm:p-7 rounded-2xl border border-[#ebdbb4] space-y-4 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#6d4f23] text-sm font-bold uppercase tracking-wider">
                  <AlertCircle className="w-4 h-4 text-[#c29b38]" />
                  <span>Fee Structure Policy</span>
                </div>
                <h3 className="font-serif font-bold text-2xl text-[#1e3835] mt-2">
                  Current Fee Details
                </h3>
                <p className="text-base font-normal text-black leading-relaxed mt-2">
                  Fee details for Academic Session 2027–28 are provided directly by contacting the school administrative office or during your campus visit.
                </p>
              </div>
              <div className="pt-4 border-t border-[#ebdbb4]/70 space-y-2.5">
                <a
                  href="tel:+919104399672"
                  className="flex items-center gap-2 text-base font-bold text-black hover:underline"
                >
                  <Phone className="w-4 h-4 text-[#6d4f23]" />
                  <span>Admissions Helpline: +91 9104399672</span>
                </a>
                <div className="flex items-center gap-2 text-base text-black font-medium">
                  <Clock className="w-4 h-4 text-[#6d4f23]" />
                  <span>Office Hours: Monday – Saturday (9:00 AM – 2:00 PM)</span>
                </div>
              </div>
            </div>

            <div className="bg-[#faf9f5] p-6 sm:p-7 rounded-2xl border border-[#e5e1d8] shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#1e3835] text-sm font-bold uppercase tracking-wider">
                  <MapPin className="w-4 h-4 text-[#c29b38]" />
                  <span>Campus Location</span>
                </div>
                <h3 className="font-serif font-bold text-2xl text-[#1e3835] mt-2">
                  Campus Address &amp; Directions
                </h3>
                <p className="text-base font-normal text-black mt-2 leading-relaxed">
                  Tapovan Sanskar Pith, Near Tapovan Circle, Amiyapur, Gandhinagar, Gujarat 382424.
                </p>
              </div>
              <div className="pt-4 border-t border-[#e5e1d8] flex flex-wrap items-center justify-between gap-2">
                <a
                  href="https://maps.google.com/?q=Tapovan+Sanskar+Pith,+Near+Tapovan+Circle,+Amiyapur,+Gandhinagar,+Gujarat+382424"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-bold text-[#6d4f23] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Open Google Maps</span>
                  <span>&rarr;</span>
                </a>
                <span className="text-sm text-black font-medium">Near Tapovan Circle, Ahmedabad</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Frequently Asked Questions */}
      <section id="faq-section" className="py-16 sm:py-20 bg-[#faf9f5] border-b border-[#e5e1d8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-xl mx-auto mb-12 space-y-2.5">
            <span className="badge-editorial">Parent Inquiries</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
              Frequently Asked Questions
            </h2>
            <p className="text-base font-normal text-black leading-relaxed">
              Clear answers regarding admissions, eligibility, bus transportation, and school timings.
            </p>
          </div>

          <FaqAccordion items={faqData} />

        </div>
      </section>

      {/* 6. Admission Enquiry Section */}
      <section id="form-section" className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#faf9f5] rounded-2xl p-8 sm:p-12 border border-[#e5e1d8] shadow-sm text-center">

            <div className="max-w-2xl mx-auto mb-8 space-y-2.5">
              <span className="badge-editorial">Preliminary Registration</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1e3835] font-serif">
                Admission Enquiry
              </h2>
              <p className="text-base text-black leading-relaxed font-medium">
                Academic Session 2027–28 • CBSE Boys Day School (Std 1 to 12 Commerce)
              </p>
            </div>

            {/* Direct Enquire Action */}
            <div className="flex flex-col items-center justify-center gap-4">
              <a
                href="https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent text-base sm:text-lg py-4 px-10 font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2.5 shadow-md hover:scale-[1.02] transition-transform"
              >
                <GraduationCap className="w-5 h-5" />
                <span>Enquire Now &rarr;</span>
              </a>

              {/* Direct Channels */}
              <div className="pt-3 flex flex-wrap items-center justify-center gap-4 text-base text-black">
                <a
                  href="https://wa.me/919104399672?text=Hello%20Tapovan%20School%2C%20I%20would%20like%20to%20enquire%20about%20Admissions%20for%20Session%202027-28."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#15803d] font-bold hover:underline"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-current" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <span className="text-black">•</span>
                <a
                  href="tel:+919104399672"
                  className="inline-flex items-center gap-1.5 text-black font-bold hover:underline"
                >
                  <Phone className="w-4 h-4 text-[#6d4f23]" />
                  <span>Helpline: +91 9104399672</span>
                </a>
              </div>
            </div>

            {/* Quick Criteria Strip */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-2xl mx-auto">
              <div className="p-4 bg-white rounded-xl border border-[#ebdcb8]">
                <span className="font-bold text-[#6d4f23] block text-sm uppercase tracking-wider">Grade Levels</span>
                <span className="text-base font-bold text-black mt-0.5 block">Std 1 to 12 (Commerce)</span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-[#ebdcb8]">
                <span className="font-bold text-[#6d4f23] block text-sm uppercase tracking-wider">Age Norm</span>
                <span className="text-base font-bold text-black mt-0.5 block">Min 6+ years for Class 1</span>
              </div>
              <div className="p-4 bg-white rounded-xl border border-[#ebdcb8]">
                <span className="font-bold text-[#6d4f23] block text-sm uppercase tracking-wider">School Category</span>
                <span className="text-base font-bold text-black mt-0.5 block">CBSE Boys Day School</span>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
