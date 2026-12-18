import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'comment',
  title: 'Comment',
  type: 'document',
  fields: [
    defineField({
      name: 'target',
      title: 'Post or Video',
      type: 'reference',
      to: [{ type: 'post' }, { type: 'video' }],
      description: 'The respective post or video this comment belongs to.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'parentId',
      title: 'Parent Comment ID (if this is a reply)',
      type: 'string',
      readOnly: true,
    }),
    defineField({
      name: 'authorName',
      title: 'Reader Name',
      type: 'string',
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      name: 'body',
      title: 'Comment Text',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(1500),
    }),
    defineField({
      name: 'approved',
      title: 'Visible on Site',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'createdAt',
      title: 'Posted At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: 'authorName',
      subtitle: 'body',
      targetTitle: 'target.title',
    },
    prepare({ title, subtitle, targetTitle }) {
      return {
        title: `${title || 'Reader'} → ${targetTitle || 'Post/Video'}`,
        subtitle,
      };
    },
  },
});
