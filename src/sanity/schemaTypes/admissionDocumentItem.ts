import { defineField, defineType } from 'sanity';
import { FileCheck } from 'lucide-react';

export const admissionDocumentItem = defineType({
  name: 'admissionDocumentItem',
  title: 'Admission Document Checklist',
  type: 'document',
  icon: FileCheck,
  fields: [
    defineField({
      name: 'title',
      title: 'Document Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'desc',
      title: 'Instructions / Notes',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required(),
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
      subtitle: 'desc',
    },
  },
});
