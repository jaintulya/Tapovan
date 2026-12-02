import { defineField, defineType } from 'sanity';
import { Building2 } from 'lucide-react';

export const facility = defineType({
  name: 'facility',
  title: 'Campus Facilities',
  type: 'document',
  icon: Building2,
  fields: [
    defineField({
      name: 'facilityKey',
      title: 'Facility Key (Matches Existing Card)',
      type: 'string',
      description: 'Select an existing facility to replace/update it, or leave blank for a new facility.',
      options: {
        list: [
          { title: 'Composite, Computer & Math Labs', value: 'laboratories' },
          { title: 'Computer Laboratory (40+ Workstations)', value: 'computer-lab' },
          { title: 'School Library & Reading Center', value: 'library' },
          { title: 'Ahinsa Pavilion (Multipurpose Hall)', value: 'ahinsa-pavilion' },
          { title: 'Sports Facilities & Athletics Ground', value: 'sports-ground' },
          { title: 'Special Activities (Music, Art & AI)', value: 'special-activities' },
          { title: 'Transport Facilities (School Bus Fleet)', value: 'transport' },
        ],
      },
    }),
    defineField({
      name: 'title',
      title: 'Facility Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category Badge',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Facility Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'imageNote',
      title: 'Image Note Below Photo (Optional)',
      type: 'string',
      description: 'Example: AI-Generated Image (leave empty for genuine school photos)',
    }),
    defineField({
      name: 'desc',
      title: 'Description',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'specs',
      title: 'Key Highlights / Specs',
      type: 'array',
      of: [{ type: 'string' }],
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
      initialValue: 1,
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'image',
    },
  },
});
