import { defineField, defineType } from 'sanity';
import { FileText } from 'lucide-react';

export const complianceDocument = defineType({
  name: 'complianceDocument',
  title: 'CBSE & Academic PDFs',
  type: 'document',
  icon: FileText,
  fields: [
    defineField({
      name: 'title',
      title: 'Document Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'docKey',
      title: 'Document Key (To Replace Existing Website Document)',
      type: 'string',
      description:
        'Select which existing website document this replaces, or leave blank to add a brand-new document.',
      options: {
        list: [
          { title: '1. CBSE Affiliation Certificate', value: 'cbse-affiliation' },
          { title: '2. CBSE Grant Letter', value: 'grant-letter' },
          { title: '3. State NOC Certificate', value: 'noc' },
          { title: '4. Trust Registration Certificate', value: 'trust-certificate' },
          { title: '5. Building Safety Certificate', value: 'building-safety' },
          { title: '6. Fire Safety Certificate', value: 'fire-safety' },
          { title: '7. Registered Land Certificate', value: 'land-certificate' },
          { title: '8. Potable Drinking Water Report', value: 'water-report' },
          { title: '9. Health & Sanitary Certificate', value: 'sanitary-certificate' },
          { title: '10. Approved Fee Structure (Also linked in Footer)', value: 'fee-structure' },
          { title: '11. Annual Academic Calendar (Also linked on Academics & Footer)', value: 'academic-calendar' },
          { title: '12. Annual Holiday List (Also linked on Academics & Footer)', value: 'holiday-list' },
          { title: '13. Prescribed Book List (Also linked on Academics)', value: 'book-list' },
          { title: '14. Staff Matrix & Faculty Details (Also linked on Academics)', value: 'staff-details' },
          { title: '15. School Management Committee (Also linked on About)', value: 'smc-committee' },
          { title: '16. PTA Members List', value: 'pta-members' },
          { title: '17. CBSE Mandatory Disclosure (Appendix IX)', value: 'mandatory-disclosure' },
          { title: '18. Self-Certification Document', value: 'self-certification' },
          { title: '19. Public Disclosure Compliance Document', value: 'public-disclosure' },
        ],
      },
    }),
    defineField({
      name: 'group',
      title: 'CBSE Disclosure Group',
      type: 'string',
      options: {
        list: [
          { title: 'Group B: Affiliation & Legal', value: 'B' },
          { title: 'Group C: Safety & Campus', value: 'C' },
          { title: 'Group D: Academic', value: 'D' },
          { title: 'Group E: Staff & Committees', value: 'E' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category Badge',
      type: 'string',
      description: 'Example: Affiliation, Fire Safety, Fee Schedule, Calendar',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Short Description',
      type: 'string',
    }),
    defineField({
      name: 'pdfFile',
      title: 'Upload PDF File',
      type: 'file',
      options: {
        accept: 'application/pdf',
      },
    }),
    defineField({
      name: 'externalUrl',
      title: 'Or External PDF URL (Optional)',
      type: 'string',
      description: 'Only needed if not uploading a PDF file above.',
    }),
    defineField({
      name: 'isVisible',
      title: 'Show on Website',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 20,
    }),
  ],
  orderings: [
    {
      title: 'Order (Low to High)',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      group: 'group',
      category: 'category',
    },
    prepare({ title, group, category }) {
      return {
        title,
        subtitle: `Group ${group || '?'} • ${category || 'Document'}`,
      };
    },
  },
});
