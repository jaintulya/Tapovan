'use client';

import React, { useState } from 'react';
import PageBanner from '@/components/PageBanner';
import { FileText, Search, Download, Eye } from 'lucide-react';
import type { ComplianceDocItem, SiteSettingsData } from '@/sanity/lib/types';

function getDownloadHref(href: string): string {
  if (href.includes('cdn.sanity.io') && !href.includes('?')) {
    return `${href}?dl=`;
  }
  return href;
}

export default function MandatoryDisclosureClient({
  docs,
  settings,
}: {
  docs: ComplianceDocItem[];
  settings: SiteSettingsData;
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const academicBadge = settings.academicDocsSession.replace(/^Session\s+/i, '');

  const docGroups = [
    { key: 'all', label: `All Documents (${docs.length})` },
    { key: 'B', label: 'Group B: Affiliation & Legal' },
    { key: 'C', label: 'Group C: Safety & Campus' },
    { key: 'D', label: `Group D: Academic (${academicBadge})` },
    { key: 'E', label: 'Group E: Staff & Committees' },
  ];

  const filteredDocs = docs.filter((doc) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      doc.title.toLowerCase().includes(term) || doc.category.toLowerCase().includes(term);
    const matchesGroup = selectedGroup === 'all' || doc.group === selectedGroup;
    return matchesSearch && matchesGroup;
  });

  const principalTel = `tel:${settings.principalPhone.replace(/[^+\d]/g, '')}`;
  const officeTel = `tel:${settings.officePhone.replace(/[^+\d]/g, '')}`;

  return (
    <>
      {/* Page Title Banner with Genuine School Photograph */}
      <PageBanner
        title="CBSE Mandatory Public Disclosure (Appendix IX)"
        description={`CBSE statutory compliance records for Affiliation No. ${settings.affiliationNumber} and School Code ${settings.schoolCode}.`}
        image={settings.disclosureBannerImage}
        alt="Tapovan Vatsalyadham School Campus Building"
        breadcrumbs={[{ label: 'CBSE Mandatory Disclosure' }]}
      />

      {/* Group A: General Institutional Information */}
      <section className="py-10 sm:py-16 bg-white border-b border-[#e5e1d8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4 sm:mb-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="badge-editorial">Group A</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1e3835] font-serif">
              General Institutional Information
            </h2>
          </div>

          {/* Phone: Clean Key-Value Directory Sheet (No Horizontal Table Panning) */}
          <div className="md:hidden bg-[#faf9f5] rounded-xl border border-[#e5e1d8] divide-y divide-[#e5e1d8] overflow-hidden text-sm">
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">1. School Name</div>
              <div className="font-bold text-[#1e3835] mt-0.5">{settings.schoolName}</div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">2. CBSE Affiliation</div>
              <div className="text-black mt-0.5">
                Affiliation No. <strong>{settings.affiliationNumber}</strong> • Code:{' '}
                <strong>{settings.schoolCode}</strong> ({settings.affiliationStatusText})
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">
                3. Category &amp; Grades
              </div>
              <div className="font-bold text-[#1e3835] mt-0.5">
                Boys Day School • English Medium • Std 1 to 12 (Commerce)
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">4. Managing Trust</div>
              <div className="font-bold text-[#1e3835] mt-0.5">{settings.trustName}</div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">5. Campus Address</div>
              <div className="text-black mt-0.5">{settings.campusAddress}</div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">6. Principal</div>
              <div className="text-black mt-0.5">
                {settings.principalName} •{' '}
                <a href={principalTel} className="font-bold">
                  {settings.principalPhone}
                </a>
              </div>
            </div>
            <div className="p-3.5 flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-bold text-[#6d4f23] uppercase">7. Office Helpline</div>
                <a href={officeTel} className="font-bold text-black mt-0.5 block">
                  {settings.officePhone}
                </a>
              </div>
              <div className="text-right">
                <div className="text-xs font-bold text-[#6d4f23] uppercase">9. Land Area</div>
                <div className="font-bold text-[#1e3835] mt-0.5">{settings.landAreaShort}</div>
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-xs font-bold text-[#6d4f23] uppercase">8. Official Email</div>
              <a
                href={`mailto:${settings.officialEmail}`}
                className="font-bold text-black break-all mt-0.5 block"
              >
                {settings.officialEmail}
              </a>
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
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">{settings.schoolName}</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">2</td>
                  <td className="py-3.5 px-4 font-bold">CBSE Affiliation Status</td>
                  <td className="py-3.5 px-4 font-semibold text-black">
                    Affiliation No. <strong>{settings.affiliationNumber}</strong> • School Code:{' '}
                    <strong>{settings.schoolCode}</strong> ({settings.affiliationStatusText})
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
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">{settings.trustName}</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">5</td>
                  <td className="py-3.5 px-4 font-bold">Campus Address</td>
                  <td className="py-3.5 px-4">{settings.campusAddress}</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">6</td>
                  <td className="py-3.5 px-4 font-bold">Principal Name &amp; Contact</td>
                  <td className="py-3.5 px-4">
                    {settings.principalName} •{' '}
                    <a href={principalTel} className="text-black font-bold hover:underline">
                      {settings.principalPhone}
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">7</td>
                  <td className="py-3.5 px-4 font-bold">School Office Contact</td>
                  <td className="py-3.5 px-4">
                    <a href={officeTel} className="text-black font-bold hover:underline">
                      {settings.officePhone}
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">8</td>
                  <td className="py-3.5 px-4 font-bold">Official Email</td>
                  <td className="py-3.5 px-4">
                    <a
                      href={`mailto:${settings.officialEmail}`}
                      className="text-black font-bold hover:underline"
                    >
                      {settings.officialEmail}
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">9</td>
                  <td className="py-3.5 px-4 font-bold">Registered Campus Land Area</td>
                  <td className="py-3.5 px-4 font-bold text-[#1e3835]">{settings.landAreaText}</td>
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
                Showing {filteredDocs.length} of {docs.length} official compliance records.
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
                          {doc.desc && (
                            <div className="text-sm text-black font-normal mt-0.5">{doc.desc}</div>
                          )}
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
                        href={doc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-slate-100 text-black border border-slate-300 hover:bg-[#2d524f] hover:text-white px-3.5 py-2 rounded text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Eye className="w-4 h-4" /> View
                      </a>
                      <a
                        href={getDownloadHref(doc.href)}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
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
                      <span className="badge-editorial text-xs py-0.5 px-2">{doc.category}</span>
                    </div>
                    <h3 className="font-bold text-base text-[#1e3835] leading-snug">
                      {doc.title}
                    </h3>
                    {doc.desc && (
                      <p className="text-sm text-black mt-1 leading-relaxed">{doc.desc}</p>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-[#e5e1d8] grid grid-cols-2 gap-2">
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-slate-100 text-black py-2.5 px-3 rounded-lg text-sm font-bold flex items-center justify-center gap-1.5 active:bg-slate-200"
                  >
                    <Eye className="w-4 h-4" /> View
                  </a>
                  <a
                    href={getDownloadHref(doc.href)}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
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
              <p className="text-base font-bold">
                No documents matched your search or group filter.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
