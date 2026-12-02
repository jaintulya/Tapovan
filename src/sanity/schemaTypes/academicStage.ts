import { defineField, defineType } from 'sanity';
import { BookOpen } from 'lucide-react';

export const academicStage = defineType({
  name: 'academicStage',
  title: 'Academic Stages (Std 1–12)',
  type: 'document',
  icon: BookOpen,
  fields: [
    defineField({
      name: 'tabLabel',
      title: 'Short Tab Label',
      type: 'string',
      description: 'Example: Primary, Middle, Secondary, Commerce',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'range',
      title: 'Grade Range',
      type: 'string',
      description: 'Example: Std 1–5',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'classes',
      title: 'Stage Heading (Academics Page)',
      type: 'string',
      description: 'Example: Primary Wing (Std 1 to 5)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'homeTitle',
      title: 'Short Heading (Homepage)',
      type: 'string',
      description: 'Example: Primary Wing',
    }),
    defineField({
      name: 'age',
      title: 'Age / Board Note',
      type: 'string',
      description: 'Example: Age 6+ on 31st March or CBSE Board',
    }),
    defineField({
      name: 'focus',
      title: 'Key Focus',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'desc',
      title: 'Description',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'subjects',
      title: 'Subjects List',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'accentGold',
      title: 'Highlight with Gold Accent (e.g. Commerce Stream)',
      type: 'boolean',
      initialValue: false,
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
      title: 'classes',
      subtitle: 'range',
    },
  },
});
