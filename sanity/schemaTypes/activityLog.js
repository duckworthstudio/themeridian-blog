import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'activityLog',
  title: 'Engagement Activity Log',
  type: 'document',
  fields: [
    defineField({
      name: 'action',
      title: 'Action',
      type: 'string',
      options: {
        list: [
          { title: 'Like 👍', value: 'Like' },
          { title: 'Love ❤️', value: 'Love' },
          { title: 'Dislike 👎', value: 'Dislike' },
          { title: 'Share ↗', value: 'Share' },
        ],
      },
    }),
    defineField({
      name: 'target',
      title: 'Post or Video',
      type: 'reference',
      to: [{ type: 'post' }, { type: 'video' }],
    }),
    defineField({
      name: 'targetTitle',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'happenedAt',
      title: 'Time',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      action: 'action',
      title: 'targetTitle',
      time: 'happenedAt',
    },
    prepare({ action, title, time }) {
      return {
        title: `${action || 'Action'} → ${title || 'Content'}`,
        subtitle: time ? new Date(time).toLocaleString() : '',
      };
    },
  },
});
