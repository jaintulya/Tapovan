import { defineArrayMember, defineField, defineType } from 'sanity';
import { Settings } from 'lucide-react';

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'School Settings & Info',
  type: 'document',
  icon: Settings,
  groups: [
    { name: 'identity', title: 'School Info', default: true },
    { name: 'contact', title: 'Contact & Links' },
    { name: 'texts', title: 'Homepage & Core Values' },
    { name: 'pages', title: 'About, School Life & Admissions' },
    { name: 'media', title: 'Page Photos & Banners' },
  ],
  fields: [
    // Group 1: School Identity & Institutional Info
    defineField({
      name: 'schoolName',
      title: 'School Full Name',
      type: 'string',
      group: 'identity',
      initialValue: 'TAPOVAN VATSALYADHAM SCHOOL (ENGLISH MEDIUM)',
    }),
    defineField({
      name: 'affiliationNumber',
      title: 'CBSE Affiliation Number',
      type: 'string',
      group: 'identity',
      initialValue: '430592',
    }),
    defineField({
      name: 'schoolCode',
      title: 'CBSE School Code',
      type: 'string',
      group: 'identity',
      initialValue: '11722',
    }),
    defineField({
      name: 'affiliationStatusText',
      title: 'Affiliation Year / Foundation Note',
      type: 'string',
      group: 'identity',
      description: 'Shown on About Us and Mandatory Disclosure (e.g. Affiliated since 2025)',
      initialValue: 'Affiliated since 2025',
    }),
    defineField({
      name: 'trustName',
      title: 'Managing Trust Name',
      type: 'string',
      group: 'identity',
      initialValue: 'JIVAN JAGRUTI TRUST',
    }),
    defineField({
      name: 'principalName',
      title: 'Principal Name & Qualification',
      type: 'string',
      group: 'identity',
      initialValue: 'Mrs. Rupa Chirag Shah (M.Sc., M.Ed.)',
    }),
    defineField({
      name: 'principalPhone',
      title: 'Principal Contact Number',
      type: 'string',
      group: 'identity',
      initialValue: '+91 9574523601',
    }),
    defineField({
      name: 'landAreaText',
      title: 'Registered Campus Land Area (Full)',
      type: 'string',
      group: 'identity',
      initialValue: '19,525.28 sq. m (~4.82 acres) — Single contiguous campus',
    }),
    defineField({
      name: 'landAreaShort',
      title: 'Campus Land Area (Short Label)',
      type: 'string',
      group: 'identity',
      initialValue: '~4.82 acres',
    }),
    defineField({
      name: 'admissionsSession',
      title: 'Admissions Session Year',
      type: 'string',
      group: 'identity',
      description: 'Displayed on Admissions page, Footer, Contact, and WhatsApp enquiry text',
      initialValue: '2027–28',
    }),
    defineField({
      name: 'academicDocsSession',
      title: 'Academic Documents Session',
      type: 'string',
      group: 'identity',
      description: 'Displayed on Academics and Mandatory Disclosure Group D',
      initialValue: 'Session 2026–27',
    }),
    defineField({
      name: 'manageCatalogFromSanity',
      title: 'Manage Full Gallery / PDFs / Facilities Only in Studio',
      type: 'boolean',
      group: 'identity',
      description:
        'Keep ON once all existing PDFs, Gallery photos, and Facilities are imported so deleting items in Studio removes them from the website too.',
      initialValue: false,
    }),

    // Group 2: Contact, Hours & Links
    defineField({
      name: 'officePhone',
      title: 'School Office / Admissions Helpline',
      type: 'string',
      group: 'contact',
      initialValue: '+91 9104399672',
    }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp Number (digits with country code)',
      type: 'string',
      group: 'contact',
      description: 'Example: 919104399672 (without + or spaces)',
      initialValue: '919104399672',
    }),
    defineField({
      name: 'officialEmail',
      title: 'Official Email Address',
      type: 'string',
      group: 'contact',
      initialValue: 'officetvds@tapovanvatsalyadham.com',
    }),
    defineField({
      name: 'campusAddress',
      title: 'Campus Address',
      type: 'text',
      rows: 2,
      group: 'contact',
      initialValue:
        'Tapovan Sanskar Pith, Near Tapovan Circle, Amiyapur, Gandhinagar, Gujarat 382424',
    }),
    defineField({
      name: 'officeHours',
      title: 'Office & Visiting Hours',
      type: 'string',
      group: 'contact',
      initialValue: 'Monday – Saturday, 9:00 AM – 2:00 PM',
    }),
    defineField({
      name: 'enquiryUrl',
      title: 'Online Admission Enquiry URL',
      type: 'url',
      group: 'contact',
      initialValue:
        'https://sclcampus.com/admission_module/admission_inquiry_website.aspx?p1=TVDSEng',
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Instagram URL',
      type: 'url',
      group: 'contact',
      initialValue: 'https://www.instagram.com/tapovan_dayschool',
    }),
    defineField({
      name: 'facebookUrl',
      title: 'Facebook URL',
      type: 'url',
      group: 'contact',
      initialValue: 'https://www.facebook.com/share/1GsNtBJVV6/',
    }),
    defineField({
      name: 'mapsUrl',
      title: 'Google Maps Directions Link',
      type: 'url',
      group: 'contact',
      initialValue:
        'https://maps.google.com/?q=Tapovan+Sanskar+Pith,+Near+Tapovan+Circle,+Amiyapur,+Gandhinagar,+Gujarat+382424',
    }),

    // Group 3: Homepage & Core Values
    defineField({
      name: 'heroBadge',
      title: 'Homepage Hero Badge',
      type: 'string',
      group: 'texts',
      initialValue: 'CBSE Boys Day School • Std 1 to 12 Commerce',
    }),
    defineField({
      name: 'heroHeadline',
      title: 'Homepage Hero Headline (Line 1)',
      type: 'string',
      group: 'texts',
      initialValue: 'A Place to Learn, Grow',
    }),
    defineField({
      name: 'heroAccentLine',
      title: 'Homepage Hero Headline (Gold Line 2)',
      type: 'string',
      group: 'texts',
      initialValue: 'and Excel.',
    }),
    defineField({
      name: 'heroSubtitle',
      title: 'Homepage Hero Subtitle',
      type: 'text',
      rows: 2,
      group: 'texts',
      initialValue:
        'CBSE Boys Day School (English Medium) from Classes 1 to 12 (Commerce) near Tapovan Circle, Ahmedabad. Managed by Jivan Jagruti Trust.',
    }),
    defineField({
      name: 'heroHighlights',
      title: 'Hero Quick Fact Highlights (4 Items)',
      type: 'array',
      group: 'texts',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Desktop Heading', type: 'string' }),
            defineField({ name: 'subtitle', title: 'Desktop Subtitle', type: 'string' }),
            defineField({
              name: 'mobileTitle',
              title: 'Mobile Short Heading (Optional)',
              type: 'string',
            }),
            defineField({
              name: 'mobileSubtitle',
              title: 'Mobile Short Subtitle (Optional)',
              type: 'string',
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'subtitle' },
          },
        }),
      ],
    }),
    defineField({
      name: 'visionHeading',
      title: 'Homepage Vision Heading',
      type: 'string',
      group: 'texts',
      initialValue: 'Academics Backed by Values',
    }),
    defineField({
      name: 'visionSummary',
      title: 'Homepage Vision Summary',
      type: 'text',
      rows: 2,
      group: 'texts',
      initialValue:
        'Managed by JIVAN JAGRUTI TRUST ("धर्मो रक्षति रक्षितः"), we combine CBSE academics with discipline, character, and sports.',
    }),
    defineField({
      name: 'coreValues',
      title: '4 Core Values (Bhakti, Maitri, Shuddhi, Shaurya)',
      description: 'Synced across both Homepage and About Us pages.',
      type: 'array',
      group: 'texts',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'homeTitle', title: 'Homepage Label', type: 'string' }),
            defineField({ name: 'homeSubtitle', title: 'Homepage Subtitle', type: 'string' }),
            defineField({ name: 'aboutTitle', title: 'About Page Heading', type: 'string' }),
            defineField({ name: 'aboutSubtitle', title: 'About Page Subtitle', type: 'string' }),
            defineField({ name: 'desc', title: 'Description (About Page)', type: 'text', rows: 2 }),
          ],
          preview: {
            select: { title: 'aboutTitle', subtitle: 'aboutSubtitle' },
          },
        }),
      ],
    }),
    defineField({
      name: 'homeFacilityHighlights',
      title: 'Homepage Campus Facility Summary Cards (4 Cards)',
      type: 'array',
      group: 'texts',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Card Title', type: 'string' }),
            defineField({ name: 'spec', title: 'Badge / Spec', type: 'string' }),
            defineField({ name: 'desc', title: 'Short Description', type: 'text', rows: 2 }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'spec' },
          },
        }),
      ],
    }),
    defineField({
      name: 'facilitiesHeading',
      title: 'Facilities Page Main Heading',
      type: 'string',
      group: 'texts',
      initialValue: 'Campus Infrastructure & Facilities',
    }),

    // Group 4: About, School Life & Admissions Text
    defineField({
      name: 'aboutIntroHeadline',
      title: 'About Page Intro Heading',
      type: 'string',
      group: 'pages',
      initialValue: 'Quality Education Grounded in Values',
    }),
    defineField({
      name: 'aboutMottoQuote',
      title: 'About Page Highlight Quote',
      type: 'text',
      rows: 2,
      group: 'pages',
      initialValue:
        'Shaping confident, capable young men who live Bhakti, Maitri, Shuddhi, and Shaurya every day.',
    }),
    defineField({
      name: 'aboutPillars',
      title: 'About Page Pillars (Mission, Vision, Philosophy)',
      type: 'array',
      group: 'pages',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string' }),
            defineField({ name: 'desc', title: 'Description', type: 'text', rows: 2 }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'desc' },
          },
        }),
      ],
    }),
    defineField({
      name: 'aboutGovernanceDesc',
      title: 'About Page Management / Trust Description',
      type: 'text',
      rows: 2,
      group: 'pages',
      initialValue:
        'Operated by JIVAN JAGRUTI TRUST as a non-profit institution focused on quality facilities, sports, and dedicated faculty.',
    }),
    defineField({
      name: 'schoolTimings',
      title: 'School Life — School & Office Hours Rows',
      type: 'array',
      group: 'pages',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string' }),
            defineField({ name: 'value', title: 'Timing / Hours', type: 'string' }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'value' },
          },
        }),
      ],
    }),
    defineField({
      name: 'schoolHouses',
      title: 'School Life — Four Houses',
      type: 'array',
      group: 'pages',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'House Name', type: 'string' }),
            defineField({ name: 'virtue', title: 'Virtue / Motto', type: 'string' }),
          ],
          preview: {
            select: { title: 'name', subtitle: 'virtue' },
          },
        }),
      ],
    }),
    defineField({
      name: 'schoolActivityPillars',
      title: 'School Life — 3 Activity Pillars',
      type: 'array',
      group: 'pages',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Pillar Title', type: 'string' }),
            defineField({ name: 'desc', title: 'Description', type: 'text', rows: 2 }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'desc' },
          },
        }),
      ],
    }),
    defineField({
      name: 'admissionEligibility',
      title: 'Admissions — 3 Eligibility Cards',
      type: 'array',
      group: 'pages',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Top Label', type: 'string' }),
            defineField({ name: 'value', title: 'Highlight Value', type: 'string' }),
            defineField({ name: 'desc', title: 'Details', type: 'text', rows: 2 }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'value' },
          },
        }),
      ],
    }),
    defineField({
      name: 'admissionSteps',
      title: 'Admissions — 4-Step Enrollment Process',
      type: 'array',
      group: 'pages',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({ name: 'num', title: 'Step Number (01..04)', type: 'string' }),
            defineField({ name: 'title', title: 'Step Title', type: 'string' }),
            defineField({ name: 'desc', title: 'Description', type: 'text', rows: 2 }),
            defineField({
              name: 'ctaType',
              title: 'Link Button Type',
              type: 'string',
              options: {
                list: [
                  { title: 'Enquire Now Link', value: 'enquiry' },
                  { title: 'View Campus Map Link', value: 'map' },
                  { title: 'None', value: 'none' },
                ],
              },
              initialValue: 'none',
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'num' },
          },
        }),
      ],
    }),
    defineField({
      name: 'admissionFeeHeading',
      title: 'Admissions — Fee Policy Heading',
      type: 'string',
      group: 'pages',
      initialValue: 'Current Fee Details',
    }),
    defineField({
      name: 'admissionFeePolicy',
      title: 'Admissions — Fee Policy Note',
      type: 'text',
      rows: 2,
      group: 'pages',
      initialValue:
        'Fee details for 2027–28 are shared by the school office or during your visit.',
    }),

    // Group 5: Key Website Photos & Banners
    defineField({
      name: 'homeHeroPoster',
      title: 'Homepage Hero Video Poster / Background Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'homeVisionImage',
      title: 'Homepage Vision Section Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'aboutBannerImage',
      title: 'About Page Banner Background Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'aboutCampusImage',
      title: 'About Page Main Campus Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'academicsBannerImage',
      title: 'Academics Page Banner Background Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'academicsMentorshipImage',
      title: 'Academics Page Faculty & Science Project Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'academicsReadingImage',
      title: 'Academics Page Reading Card Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'academicsPresentationImage',
      title: 'Academics Page Presentations Card Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'facilitiesBannerImage',
      title: 'Facilities Page Banner Background Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'schoolLifeBannerImage',
      title: 'School Life Page Banner Background Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'schoolLifeYogaImage',
      title: 'School Life Morning Yoga Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'schoolLifeParadeImage',
      title: 'School Life Parade Card Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'schoolLifePrayerImage',
      title: 'School Life Assembly Card Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'galleryBannerImage',
      title: 'Gallery Page Banner Background Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'disclosureBannerImage',
      title: 'CBSE Mandatory Disclosure Banner Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'admissionsBannerImage',
      title: 'Admissions Page Banner Background Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
    defineField({
      name: 'contactBannerImage',
      title: 'Contact Page Banner Background Photo',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: {
      title: 'schoolName',
      subtitle: 'affiliationNumber',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'School Settings & Info',
        subtitle: subtitle ? `CBSE Affiliation #${subtitle}` : 'Global site settings',
      };
    },
  },
});
