import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'errorLog',
  title: 'Site Issues & Error Log',
  type: 'document',
  fields: [
    defineField({ name: 'errorType', title: 'Issue Type', type: 'string' }),
    defineField({ name: 'message', title: 'Error Message', type: 'text', rows: 3 }),
    defineField({ name: 'path', title: 'Page URL / Path', type: 'string' }),
    defineField({ name: 'device', title: 'Device & Browser', type: 'string' }),
    defineField({ name: 'country', title: 'Country', type: 'string' }),
    defineField({
      name: 'occurredAt',
      title: 'Occurred At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      type: 'errorType',
      message: 'message',
      path: 'path',
    },
    prepare({ type, message, path }) {
      return {
        title: `[${type || 'Error'}] ${path || '/'}`,
        subtitle: message,
      };
    },
  },
});
