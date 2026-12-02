import { defineField, defineType } from 'sanity';
import { Images } from 'lucide-react';

export const galleryPhoto = defineType({
  name: 'galleryPhoto',
  title: 'Photo Gallery',
  type: 'document',
  icon: Images,
  fields: [
    defineField({
      name: 'title',
      title: 'Photo Caption / Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'photoKey',
      title: 'Existing Photo Key (Optional)',
      type: 'string',
      description:
        'Used automatically for existing default photos (c1..e9) so renaming or replacing avoids duplicates. Leave blank when adding a brand-new photo.',
    }),
    defineField({
      name: 'category',
      title: 'Gallery Category',
      type: 'string',
      options: {
        list: [
          { title: 'Campus & Architecture', value: 'campus' },
          { title: 'Academics & Labs', value: 'academics' },
          { title: 'Sports & Athletics', value: 'sports' },
          { title: 'Events & Celebrations', value: 'events' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Photo',
      type: 'image',
      options: {
        hotspot: true,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'imageNote',
      title: 'Caption Note Below Title (Optional)',
      type: 'string',
      description: 'Optional small note (e.g., AI-Generated Image)',
    }),
    defineField({
      name: 'showOnHomepage',
      title: 'Feature on Homepage Gallery Preview',
      type: 'boolean',
      initialValue: false,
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
      category: 'category',
      media: 'image',
      showOnHomepage: 'showOnHomepage',
      isVisible: 'isVisible',
    },
    prepare({ title, category, media, showOnHomepage, isVisible }) {
      const labels: Record<string, string> = {
        campus: 'Campus',
        academics: 'Academics',
        sports: 'Sports',
        events: 'Events',
      };
      const flags = [
        labels[category] || category,
        showOnHomepage ? 'Featured on Home' : '',
        isVisible === false ? 'Hidden' : '',
      ].filter(Boolean);
      return {
        title,
        subtitle: flags.join(' • '),
        media,
      };
    },
  },
});
