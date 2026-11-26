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
      <PageBanner
        title="Privacy Policy & Parent Data Protection"
        description="How Tapovan Vatsalyadham School collects and protects parent and student information."
        image="/assets/images/campus_walk.jpg"
        alt="Tapovan Vatsalyadham Campus Walkway"
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="py-10 sm:py-16 bg-[#faf9f5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl border border-[#e5e1d8] p-5 sm:p-10 shadow-xs space-y-6 sm:space-y-8 text-black text-sm sm:text-base leading-relaxed">

            <div>
              <span className="badge-editorial mb-2">Institutional Commitment</span>
              <h2 className="text-xl sm:text-3xl font-bold text-[#1e3835] font-serif mt-1 mb-2.5">
                1. Overview &amp; Commitment to Privacy
              </h2>
              <p>
                <strong>Tapovan Vatsalyadham School (English Medium)</strong>, run by <strong>Jivan Jagruti Trust</strong>, respects parent and student privacy. This site has no tracking forms — online enquiries go straight to our admission portal, alongside phone, WhatsApp, and email.
              </p>
            </div>

            <div className="border-t border-[#e5e1d8] pt-5 sm:pt-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#1e3835] font-serif mb-2.5 flex items-center gap-2">
                <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-[#c29b38]" /> 2. Information We Receive
              </h2>
              <p className="mb-2.5">
                When you submit an enquiry or contact our office, we may receive:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-black">
                <li>Student&apos;s name and target class (Std 1 to 12 Commerce)</li>
                <li>Parent or guardian&apos;s name, mobile / WhatsApp number, and email</li>
                <li>Residential locality to verify school bus coverage</li>
                <li>Queries or documents shared during campus visits</li>
              </ul>
            </div>

            <div className="border-t border-[#e5e1d8] pt-5 sm:pt-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#1e3835] font-serif mb-2.5 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#c29b38]" /> 3. How We Use Your Details
              </h2>
              <p className="mb-2.5">
                Your details are used strictly for school admissions and communication:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-black">
                <li>To answer enquiries and schedule Amiyapur campus visits</li>
                <li>To share fee details, bus routes, and admission eligibility</li>
                <li>To maintain records for the active admission cycle</li>
              </ul>
              <div className="mt-4 p-3.5 sm:p-4 bg-[#fcf8ee] border border-[#ebdcb8] rounded text-[#6d4f23] font-bold text-xs sm:text-sm">
                Strict Non-Disclosure: We never sell, rent, or share parent contact details with third parties or coaching centres.
              </div>
            </div>

            <div className="border-t border-[#e5e1d8] pt-5 sm:pt-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#1e3835] font-serif mb-2 flex items-center gap-2">
                <Eye className="w-4 h-4 sm:w-5 sm:h-5 text-[#c29b38]" /> 4. Data Security &amp; Retention
              </h2>
              <p>
                Enquiry records are accessed only by authorised staff for the active admission cycle and safely archived afterwards.
              </p>
            </div>

            <div className="border-t border-[#e5e1d8] pt-5 sm:pt-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#1e3835] font-serif mb-2">
                5. External Links
              </h2>
              <p>
                Links to our admission portal, Google Maps, WhatsApp, and CBSE pages follow their own privacy policies.
              </p>
            </div>

            <div className="border-t border-[#e5e1d8] pt-5 sm:pt-6">
              <h2 className="text-lg sm:text-xl font-bold text-[#1e3835] font-serif mb-2">
                6. Contact the School Office
              </h2>
              <p className="mb-3">
                Questions or requests to update or remove an enquiry? Contact us:
              </p>
              <div className="p-4 sm:p-5 bg-[#faf9f5] rounded-lg border border-[#e5e1d8] space-y-2 text-sm sm:text-base text-black">
                <p className="font-bold text-[#1e3835]">Tapovan Vatsalyadham School (English Medium)</p>
                <p className="flex items-start gap-2"><MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#c29b38] shrink-0 mt-0.5" /> Tapovan Sanskar Pith, Near Tapovan Circle, Amiyapur, Gandhinagar, Gujarat 382424</p>
                <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#1e3835] shrink-0" /> Helpline: +91 9104399672</p>
                <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#1e3835] shrink-0" /> Email: officetvds@tapovanvatsalyadham.com</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
