import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'jobSeeker',
  title: 'Job Seeker (Alerts)',
  type: 'document',
  fields: [
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'category',
      title: 'Preferred Department',
      type: 'string',
      options: {
        list: [
          { title: 'All Categories', value: 'All' },
          { title: 'Technology', value: 'Technology' },
          { title: 'Business', value: 'Business' },
          { title: 'Fashion & Style', value: 'Fashion' },
          { title: 'Culture', value: 'Culture' },
        ],
      },
      initialValue: 'All',
    }),
    defineField({
      name: 'active',
      title: 'Active Alerts',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'source',
      title: 'Signup Source',
      type: 'string',
      initialValue: '7min_career_popup',
    }),
    defineField({
      name: 'subscribedAt',
      title: 'Registered At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'email',
      subtitle: 'category',
    },
  },
});
