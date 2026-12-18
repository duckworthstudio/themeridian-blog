import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'visitorLog',
  title: 'Visitor & Traffic Log',
  type: 'document',
  fields: [
    defineField({ name: 'path', title: 'Page Visited', type: 'string' }),
    defineField({ name: 'country', title: 'Country', type: 'string' }),
    defineField({ name: 'city', title: 'City / Region', type: 'string' }),
    defineField({ name: 'device', title: 'Device Type', type: 'string' }),
    defineField({ name: 'browser', title: 'Browser / OS', type: 'string' }),
    defineField({ name: 'referrer', title: 'Traffic Source / Referrer', type: 'string' }),
    defineField({
      name: 'visitedAt',
      title: 'Visited At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      path: 'path',
      country: 'country',
      city: 'city',
      device: 'device',
      time: 'visitedAt',
    },
    prepare({ path, country, city, device, time }) {
      const loc = [city, country].filter(Boolean).join(', ') || 'Unknown location';
      return {
        title: `${path || '/'} — ${loc}`,
        subtitle: `${device || 'Device'} · ${time ? new Date(time).toLocaleString() : ''}`,
      };
    },
  },
});
