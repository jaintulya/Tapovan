import { defineField, defineType } from 'sanity';
import { Clock } from 'lucide-react';

export const dailyScheduleItem = defineType({
  name: 'dailyScheduleItem',
  title: 'Daily Timetable',
  type: 'document',
  icon: Clock,
  fields: [
    defineField({
      name: 'time',
      title: 'Time Slot',
      type: 'string',
      description: 'Example: 07:30 AM or 07:40 AM – 08:00 AM',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Session Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'desc',
      title: 'Details',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tag',
      title: 'Optional Tag (e.g. Std 12 ends 1:00 PM)',
      type: 'string',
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
      subtitle: 'time',
    },
  },
});
