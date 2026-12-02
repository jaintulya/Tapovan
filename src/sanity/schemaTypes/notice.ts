import { defineField, defineType } from 'sanity';
import { Bell } from 'lucide-react';

export const notice = defineType({
  name: 'notice',
  title: 'Announcement Ticker',
  type: 'document',
  icon: Bell,
  fields: [
    defineField({
      name: 'title',
      title: 'Bold Heading / Prefix',
      type: 'string',
      description: 'Example: Admissions 2027–28 Open: (optional)',
    }),
    defineField({
      name: 'message',
      title: 'Announcement Text',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'linkLabel',
      title: 'Action Link Text (Optional)',
      type: 'string',
      description: 'Example: Enquire Now',
    }),
    defineField({
      name: 'linkUrl',
      title: 'Action Link URL (Optional)',
      type: 'string',
      description: 'Full URL (https://...) or site path (/admissions)',
    }),
    defineField({
      name: 'isActive',
      title: 'Show on Website',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      initialValue: 1,
    }),
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'message',
      isActive: 'isActive',
    },
    prepare({ title, subtitle, isActive }) {
      return {
        title: title || subtitle || 'Announcement',
        subtitle: `${isActive === false ? '[Hidden] ' : ''}${title ? subtitle || '' : ''}`.trim(),
      };
    },
  },
});
