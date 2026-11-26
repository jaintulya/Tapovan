'use client';

import React, { useState } from 'react';
import PageBanner from '@/components/PageBanner';
import { FileText, Search, Download, Eye } from 'lucide-react';

interface DocItem {
  id: number;
  title: string;
  file: string;
  group: 'B' | 'C' | 'D' | 'E';
  category: string;
  desc?: string;
}

export default function MandatoryDisclosurePage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const docGroups = [
    { key: 'all', label: 'All Documents (19)' },
    { key: 'B', label: 'Group B: Affiliation & Legal' },
    { key: 'C', label: 'Group C: Safety & Campus' },
    { key: 'D', label: 'Group D: Academic (2026–27)' },
    { key: 'E', label: 'Group E: Staff & Committees' },
  ];

  const documents: DocItem[] = [
    // Group B: Affiliation & Legal
    { id: 1, title: 'CBSE Affiliation Certificate', file: 'cbse-affiliation-certificate.pdf', group: 'B', category: 'Affiliation', desc: 'Official CBSE Affiliation certificate grant' },
    { id: 2, title: 'CBSE Grant Letter', file: 'grant-letter.pdf', group: 'B', category: 'Affiliation', desc: 'Central Board sanction and school approval letter' },
    { id: 3, title: 'State No Objection Certificate (NOC)', file: 'noc-certificate.pdf', group: 'B', category: 'Affiliation', desc: 'Gujarat State Education Dept NOC' },
    { id: 4, title: 'Trust Registration Certificate (Jivan Jagruti Trust)', file: 'trust-certificate.pdf', group: 'B', category: 'Legal Trust', desc: 'Public Charitable Trust Deed registration' },

    // Group C: Safety & Infrastructure
    { id: 5, title: 'Building Safety Certificate', file: 'building-safety-certificate.pdf', group: 'C', category: 'Campus Safety', desc: 'Structural stability & building fitness report' },
    { id: 6, title: 'Fire Safety Certificate (School Campus)', file: 'fire-safety-certificate.pdf', group: 'C', category: 'Fire Safety', desc: 'Fire & Emergency Services safety approval' },
    { id: 7, title: 'Registered Land Certificate', file: 'land-certificate.pdf', group: 'C', category: 'Land Record', desc: '19,525.28 sq. m (~4.82 acres) registered campus title' },
    { id: 8, title: 'Potable Drinking Water Testing Report', file: 'water-testing-report.pdf', group: 'C', category: 'Water Hygiene', desc: 'Public health laboratory potable water test' },
    { id: 9, title: 'Health and Sanitary Inspection Certificate', file: 'health-sanitary-certificate.pdf', group: 'C', category: 'Sanitary & Health', desc: 'Campus hygiene and sanitary condition certificate' },

    // Group D: Academic Policies & Details (Session 2026-27)
    { id: 10, title: 'Approved Fee Structure (Session 2026-27)', file: 'fee-structure-2025-26.pdf', group: 'D', category: 'Fee Schedule', desc: 'Fee Regulatory Committee approved fee matrix (Session 2027–28 fee details available from the school office)' },
    { id: 11, title: 'Annual Academic Calendar (Session 2026-27)', file: 'academic-calendar-2025-26.pdf', group: 'D', category: 'Calendar', desc: 'Term dates, exams & schedule for 2026–27' },
    { id: 12, title: 'Annual Holiday List (Session 2026-27)', file: 'annual-holiday-list-2025-26.pdf', group: 'D', category: 'Holidays', desc: 'Official holiday and vacation schedule' },
    { id: 13, title: 'Prescribed NCERT Book List (Session 2026-27)', file: 'book-list-2025-26.pdf', group: 'D', category: 'Textbooks', desc: 'NCERT book declarations Std 1 to 12' },

    // Group E: Staff & Committee Governance
    { id: 14, title: 'Staff Matrix & Teaching Faculty Details', file: 'staff-details.pdf', group: 'E', category: 'Faculty Matrix', desc: 'Teacher qualifications and designations' },
    { id: 15, title: 'School Management Committee (SMC)', file: 'smc-committee.pdf', group: 'E', category: 'Governance SMC', desc: 'SMC member roster and constitution' },
    { id: 16, title: 'Parents Teachers Association (PTA) Members', file: 'pta-members.pdf', group: 'E', category: 'PTA Committee', desc: 'Elected PTA member representatives' },
    { id: 17, title: 'CBSE Mandatory Public Disclosure (Appendix IX)', file: 'mandatory-disclosure-2025-26.pdf', group: 'E', category: 'Compliance', desc: 'Official CBSE Appendix IX format declaration' },
    { id: 18, title: 'Institutional Self-Certification Document', file: 'self-certification.pdf', group: 'E', category: 'Self-Certification', desc: 'Principal & Manager statutory affirmation' },
    { id: 19, title: 'Public Disclosure Compliance Document', file: 'public-disclosure.pdf', group: 'E', category: 'Compliance', desc: 'Public statutory compliance record' },
  ];

  const filteredDocs = documents.filter((doc) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = doc.title.toLowerCase().includes(term) || doc.category.toLowerCase().includes(term);
    const matchesGroup = selectedGroup === 'all' || doc.group === selectedGroup;
    return matchesSearch && matchesGroup;
  });

  return (
    <>
      {/* Page Title Banner with Genuine School Photograph */}
      <PageBanner
        title="CBSE Mandatory Public Disclosure (Appendix IX)"
        description="CBSE statutory compliance records for Affiliation No. 430592 and School Code 11722."
        image="/assets/images/school_building.jpg"
        alt="Tapovan Vatsalyadham School Campus Building"
        breadcrumbs={[{ label: 'CBSE Mandatory Disclosure' }]}
      />

      {/* Group A: General Institutional Information */}
      <section className="py-10 sm:py-16 bg-white border-b border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4 sm:mb-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="badge-editorial">Group A</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1e3835] font-serif">General Institutional Information</h2>
          </div>

          {/* Phone: Clean Key-Value Directory Sheet (No Horizontal Table Panning) */}
          <div className="md:hidden bg-[#faf9f5] rounded-xl border border-[#e5e1d8] divide-y divide-[#e5e1d8] overflow-hidden text-sm">
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">1. School Name</div>
              <div className="font-bold text-[#1e3835] mt-0.5">TAPOVAN VATSALYADHAM SCHOOL (ENGLISH MEDIUM)</div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">2. CBSE Affiliation</div>
              <div className="text-black mt-0.5">Affiliation No. <strong>430592</strong> • Code: <strong>11722</strong> (Est. 2025)</div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">3. Category &amp; Grades</div>
              <div className="font-bold text-[#1e3835] mt-0.5">Boys Day School • English Medium • Std 1 to 12 (Commerce)</div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">4. Managing Trust</div>
              <div className="font-bold text-[#1e3835] mt-0.5">JIVAN JAGRUTI TRUST</div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">5. Campus Address</div>
              <div className="text-black mt-0.5">Tapovan Sanskar Pith, Near Tapovan Circle, Amiyapur, Gandhinagar, Gujarat 382424</div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">6. Principal</div>
              <div className="text-black mt-0.5">Mrs. Rupa Chirag Shah (M.Sc., M.Ed.) • <a href="tel:+919574523601" className="font-bold">+91 9574523601</a></div>
            </div>
            <div className="p-3.5 flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-[#6d4f23] uppercase">7. Office Helpline</div>
                <a href="tel:+919104399672" className="font-bold text-black mt-0.5 block">+91 9104399672</a>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-[#6d4f23] uppercase">9. Land Area</div>
                <div className="font-bold text-[#1e3835] mt-0.5">~4.82 acres</div>
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">8. Official Email</div>
              <a href="mailto:officetvds@tapovanvatsalyadham.com" className="font-bold text-black break-all mt-0.5 block">officetvds@tapovanvatsalyadham.com</a>
            </div>
          </div>

          {/* Desktop: Full Statutory Table */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-[#e5e1d8] bg-white shadow-sm">
            <table className="w-full text-sm sm:text-base text-left border-collapse">
              <thead className="bg-[#faf9f5] text-black font-bold uppercase text-xs sm:text-sm border-b border-[#e5e1d8]">
                <tr>
                  <th className="py-3.5 px-4 w-20">Sr. No</th>
                  <th className="py-3.5 px-4 w-1/3">Statutory Item</th>
                  <th className="py-3.5 px-4">Institutional Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e1d8] text-black">
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">1</td>
                  <td className="py-3.5 px-4 font-bold">Name of the School</td>
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">TAPOVAN VATSALYADHAM SCHOOL (ENGLISH MEDIUM)</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">2</td>
                  <td className="py-3.5 px-4 font-bold">CBSE Affiliation Status</td>
                  <td className="py-3.5 px-4 font-semibold text-black">
                    Affiliation No. <strong>430592</strong> • School Code: <strong>11722</strong> (Affiliated since 2025)
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">3</td>
                  <td className="py-3.5 px-4 font-bold">School Category &amp; Medium</td>
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">
                    Boys Day School • English Medium • Std 1 to 12 (Commerce Stream Only)
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">4</td>
                  <td className="py-3.5 px-4 font-bold">Managing Trust</td>
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">JIVAN JAGRUTI TRUST</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">5</td>
                  <td className="py-3.5 px-4 font-bold">Campus Address</td>
                  <td className="py-3.5 px-4">
                    Tapovan Sanskar Pith, Near Tapovan Circle, Amiyapur, Gandhinagar, Gujarat 382424
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">6</td>
                  <td className="py-3.5 px-4 font-bold">Principal Name &amp; Contact</td>
                  <td className="py-3.5 px-4">
                    Mrs. Rupa Chirag Shah (M.Sc., M.Ed.) • <a href="tel:+919574523601" className="text-black font-bold hover:underline">+91 9574523601</a>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">7</td>
                  <td className="py-3.5 px-4 font-bold">School Office Contact</td>
                  <td className="py-3.5 px-4">
                    <a href="tel:+919104399672" className="text-black font-bold hover:underline">+91 9104399672</a>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">8</td>
                  <td className="py-3.5 px-4 font-bold">Official Email</td>
                  <td className="py-3.5 px-4">
                    <a href="mailto:officetvds@tapovanvatsalyadham.com" className="text-black font-bold hover:underline">officetvds@tapovanvatsalyadham.com</a>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">9</td>
                  <td className="py-3.5 px-4 font-bold">Registered Campus Land Area</td>
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">
                    19,525.28 sq. m (~4.82 acres) — Single contiguous campus
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Groups B, C, D, E: Statutory Documents Section */}
      <section className="py-10 sm:py-16 bg-[#faf9f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-4 sm:mb-6 gap-3 sm:gap-4">
            <div>
              <span className="badge-editorial">Groups B, C, D &amp; E</span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1e3835] font-serif mt-1">
                Statutory Compliance Documents &amp; Certificates
              </h2>
              <p className="text-sm sm:text-base text-black mt-1 font-medium">
                Showing {filteredDocs.length} of {documents.length} official compliance records.
              </p>
            </div>

            {/* Instant Real-Time Search */}
            <div className="w-full md:w-80 relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search documents (e.g. fire, fee)..."
                className="w-full pl-10 pr-4 py-2.5 text-sm sm:text-base text-black placeholder:text-black/60 rounded-lg border border-[#d6d0c4] bg-white focus:outline-none focus:ring-2 focus:ring-[#2d524f]/20 focus:border-[#2d524f] shadow-sm"
              />
              <Search className="w-4 h-4 text-black absolute left-3.5 top-3.5" />
            </div>
          </div>

          {/* Group Filter Tabs: Horizontal Single-Row Scroll on Phone, Wrapped on Desktop */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 pb-1 sm:mx-0 sm:px-0 sm:flex-wrap mb-5 sm:mb-6">
            {docGroups.map((g) => (
              <button
                key={g.key}
                type="button"
                onClick={() => setSelectedGroup(g.key)}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedGroup === g.key
                    ? 'bg-[#2d524f] text-white shadow-sm'
                    : 'bg-white text-black border border-[#d6d0c4] hover:bg-slate-100'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          {/* 1. Desktop Presentation: Elegant Table Rows (Visible on md and above) */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-[#e5e1d8] bg-white shadow-sm">
            <table className="w-full text-base text-left border-collapse">
              <thead className="bg-[#2d524f] text-white text-sm uppercase tracking-wider font-bold">
                <tr>
                  <th className="py-3.5 px-4 w-12 text-center">#</th>
                  <th className="py-3.5 px-4">Document Title</th>
                  <th className="py-3.5 px-4 w-28">Group</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e1d8] text-black">
                {filteredDocs.map((doc, idx) => (
                  <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4 text-center font-bold text-[#1e3835]">{idx + 1}</td>
                    <td className="py-3.5 px-4 font-bold text-[#1e3835]">
                      <div className="flex items-center gap-2.5">
                        <FileText className="w-4 h-4 text-[#6d4f23] shrink-0" />
                        <div>
                          <div>{doc.title}</div>
                          {doc.desc && <div className="text-sm text-black font-normal mt-0.5">{doc.desc}</div>}
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-sm font-bold text-black">
                      Group {doc.group}
                    </td>
                    <td className="py-3.5 px-4 text-sm">
                      <span className="badge-editorial">{doc.category}</span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap space-x-2">
                      <a
                        href={`/assets/docs/${doc.file}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-slate-100 text-black border border-slate-300 hover:bg-[#2d524f] hover:text-white px-3.5 py-2 rounded text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Eye className="w-4 h-4" /> View
                      </a>
                      <a
                        href={`/assets/docs/${doc.file}`}
                        download
                        className="bg-[#fbf8f0] text-[#6d4f23] border border-[#ebdbb4] hover:bg-[#c29b38] hover:text-white px-3.5 py-2 rounded text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Download className="w-4 h-4" /> Download
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 2. Mobile Presentation: Touch-Friendly Responsive Cards (Visible on mobile only) */}
          <div className="md:hidden space-y-3">
            {filteredDocs.map((doc, idx) => (
              <div
                key={doc.id}
                className="bg-white p-4 rounded-xl border border-[#e5e1d8] shadow-xs flex flex-col justify-between space-y-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#fbf8f0] text-[#6d4f23] border border-[#ebdbb4] flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-black uppercase">
                        #{idx + 1} • Group {doc.group}
                      </span>
                      <span className="badge-editorial text-xs py-0.5 px-2">
                        {doc.category}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-[#1e3835] leading-snug">
                      {doc.title}
                    </h3>
                    {doc.desc && (
                      <p className="text-sm text-black mt-1 leading-relaxed">
                        {doc.desc}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#e5e1d8] grid grid-cols-2 gap-2">
                  <a
                    href={`/assets/docs/${doc.file}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-slate-100 text-black py-2.5 px-3 rounded-lg text-sm font-bold flex items-center justify-center gap-1.5 active:bg-slate-200"
                  >
                    <Eye className="w-4 h-4" /> View
                  </a>
                  <a
                    href={`/assets/docs/${doc.file}`}
                    download
                    className="w-full bg-[#fbf8f0] text-[#6d4f23] border border-[#ebdbb4] py-2.5 px-3 rounded-lg text-sm font-bold flex items-center justify-center gap-1.5 active:bg-[#ebdbb4]"
                  >
                    <Download className="w-4 h-4" /> Download
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredDocs.length === 0 && (
            <div className="p-8 text-center text-black bg-white rounded-xl border border-[#e5e1d8]">
              <p className="text-base font-bold">No documents matched your search or group filter.</p>
            </div>
          )}

        </div>
      </section>
    </>
  );
}
