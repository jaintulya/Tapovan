import { defineField, defineType } from 'sanity';
import { MessageSquareQuote } from 'lucide-react';

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Parent Testimonials',
  type: 'document',
  icon: MessageSquareQuote,
  fields: [
    defineField({
      name: 'name',
      title: 'Parent Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role / Student Wing',
      type: 'string',
      description: 'Example: Parent of Secondary Student',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'quote',
      title: 'Feedback Quote',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'initials',
      title: 'Avatar Initials (Optional)',
      type: 'string',
      description: '2 letters like SB. Leave blank to auto-generate from name.',
    }),
    defineField({
      name: 'avatarBg',
      title: 'Avatar Color',
      type: 'string',
      options: {
        list: [
          { title: 'Forest Green (#2d524f)', value: '#2d524f' },
          { title: 'Warm Gold (#c29b38)', value: '#c29b38' },
          { title: 'Plum (#5f4c5f)', value: '#5f4c5f' },
        ],
      },
      initialValue: '#2d524f',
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
      title: 'name',
      subtitle: 'role',
    },
  },
});
