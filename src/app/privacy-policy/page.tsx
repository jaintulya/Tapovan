import React from 'react';
import PageBanner from '@/components/PageBanner';
import { ShieldCheck, Lock, Eye, Mail, Phone, MapPin } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy | Tapovan Vatsalyadham School (English Medium)',
  description: 'Privacy Policy and parent data protection guidelines for Tapovan Vatsalyadham School, Ahmedabad.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* Page Title Banner with Genuine School Photograph */}
      <PageBanner
        title="Privacy Policy & Parent Data Protection"
        description="Our institutional commitment to protecting student and parent information in accordance with educational records standards."
        image="/assets/images/campus_walk.jpg"
        alt="Tapovan Vatsalyadham Campus Walkway"
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      {/* Content Section */}
      <section className="py-16 bg-[#faf9f5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl border border-[#e5e1d8] p-6 sm:p-10 shadow-sm space-y-8 text-black text-base leading-relaxed">

            <div>
              <span className="badge-editorial mb-2">Institutional Commitment</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1e3835] font-serif mt-1 mb-3">
                1. Overview &amp; Commitment to Parent Privacy
              </h2>
              <p>
                <strong>Tapovan Vatsalyadham School (English Medium)</strong>, managed by <strong>Jivan Jagruti Trust</strong>, is committed to respecting the privacy of students, parents, guardians, and website visitors. This informational website does not host local tracking forms; online admission enquiries navigate directly to our official admission portal, alongside direct phone, WhatsApp, and email channels.
              </p>
            </div>

            <div className="border-t border-[#e5e1d8] pt-6">
              <h2 className="text-xl font-bold text-[#1e3835] font-serif mb-3 flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#c29b38]" /> 2. Information You Share During Enquiries
              </h2>
              <p className="mb-3">
                When you submit an admission enquiry via our connected online admission system or contact the school office via WhatsApp, phone, or email, we may receive the following preliminary details:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-black">
                <li>Student&apos;s full name and grade seeking admission (Std 1 to 12 Commerce)</li>
                <li>Parent or legal guardian&apos;s full name</li>
                <li>Primary contact phone / WhatsApp number and email address</li>
                <li>Residential locality or city for assessing transportation and bus routes</li>
                <li>Voluntary queries or specific academic requirements shared with the admissions office</li>
              </ul>
            </div>

            <div className="border-t border-[#e5e1d8] pt-6">
              <h2 className="text-xl font-bold text-[#1e3835] font-serif mb-3 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#c29b38]" /> 3. How We Use Your Information
              </h2>
              <p className="mb-3">
                Information shared with the school is strictly utilized for educational and institutional administrative purposes:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-black">
                <li>To contact prospective parents regarding admission procedures, age eligibility, and campus visit scheduling</li>
                <li>To provide accurate information regarding fee structure, bus routes, and academic documentation</li>
                <li>To maintain institutional enquiry records for the relevant academic session</li>
              </ul>
              <div className="mt-4 p-4 bg-[#fcf8ee] border border-[#ebdcb8] rounded text-[#6d4f23] font-bold">
                Strict Non-Disclosure Policy: We do not sell, rent, monetize, or disclose parent contact information to third-party marketing agencies, commercial coaching centers, or unauthorized entities.
              </div>
            </div>

            <div className="border-t border-[#e5e1d8] pt-6">
              <h2 className="text-xl font-bold text-[#1e3835] font-serif mb-3 flex items-center gap-2">
                <Eye className="w-5 h-5 text-[#c29b38]" /> 4. Data Security &amp; Retention
              </h2>
              <p>
                Admission enquiry records are accessed only by authorized school admissions staff and administrative personnel, retained solely for the active admission session cycle, and safely archived or purged thereafter.
              </p>
            </div>

            <div className="border-t border-[#e5e1d8] pt-6">
              <h2 className="text-xl font-bold text-[#1e3835] font-serif mb-3">
                5. Third-Party Links &amp; External Portals
              </h2>
              <p>
                Our website provides links to external services including our external admission enquiry portal, Google Maps for campus navigation, WhatsApp for direct messaging, and CBSE statutory portals. Once you navigate to these external services, their respective privacy policies govern your interactions.
              </p>
            </div>

            <div className="border-t border-[#e5e1d8] pt-6">
              <h2 className="text-xl font-bold text-[#1e3835] font-serif mb-3">
                6. Contact the School Office
              </h2>
              <p className="mb-4">
                If you have questions regarding this Privacy Policy or wish to modify or withdraw a submitted enquiry, please contact the administrative office:
              </p>
              <div className="p-5 bg-[#faf9f5] rounded-lg border border-[#e5e1d8] space-y-2.5 text-sm sm:text-base text-black">
                <p className="font-bold text-[#1e3835]">Tapovan Vatsalyadham School (English Medium)</p>
                <p className="flex items-start gap-2"><MapPin className="w-5 h-5 text-[#c29b38] shrink-0 mt-0.5" /> Tapovan Sanskar Pith, Near Tapovan Circle, Amiyapur, Gandhinagar, Gujarat 382424</p>
                <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#1e3835] shrink-0" /> Admissions Helpline &amp; Reception: +91 9104399672</p>
                <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#1e3835] shrink-0" /> Email: officetvds@tapovanvatsalyadham.com</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
