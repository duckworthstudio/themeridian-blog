import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'jobSubmission',
  title: 'Hiring Submission (Inbox)',
  type: 'document',
  fields: [
    defineField({
      name: 'status',
      title: 'Review Status',
      type: 'string',
      options: {
        list: [
          { title: 'New — Needs Review', value: 'new' },
          { title: 'Published to Jobs Board', value: 'published' },
          { title: 'Archived', value: 'archived' },
        ],
        layout: 'dropdown',
      },
      initialValue: 'new',
    }),
    defineField({ name: 'title', title: 'Job Title', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'company', title: 'Company Name', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'category', title: 'Department', type: 'string' }),
    defineField({ name: 'workMode', title: 'Work Arrangement', type: 'string' }),
    defineField({ name: 'location', title: 'Location', type: 'string' }),
    defineField({ name: 'salary', title: 'Salary Range', type: 'string' }),
    defineField({ name: 'applyUrl', title: 'Application Link or Email', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'summary', title: 'Role Summary & Requirements', type: 'text', rows: 4 }),
    defineField({
      name: 'submittedAt',
      title: 'Submitted At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'company' },
  },
});
