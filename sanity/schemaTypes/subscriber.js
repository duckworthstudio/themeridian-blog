import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'subscriber',
  title: 'Subscriber',
  type: 'document',
  fields: [
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: 'listType',
      title: 'Subscription Type',
      type: 'string',
      options: {
        list: [
          { title: 'Weekly Magazine Newsletter', value: 'newsletter' },
          { title: 'Job Notifications Only', value: 'job_alerts' },
        ],
        layout: 'radio',
      },
      initialValue: 'newsletter',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Preferred Category',
      type: 'string',
      initialValue: 'All',
    }),
    defineField({
      name: 'source',
      title: 'Signup Source',
      type: 'string',
    }),
    defineField({
      name: 'subscribedAt',
      title: 'Subscribed At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: { title: 'email', subtitle: 'listType' },
  },
});
