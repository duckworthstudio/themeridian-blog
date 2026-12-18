import { defineArrayMember, defineField, defineType } from 'sanity';

const CATEGORIES = [
  { title: 'Technology', value: 'Technology' },
  { title: 'Business', value: 'Business' },
  { title: 'Fashion', value: 'Fashion' },
  { title: 'Culture', value: 'Culture' },
];

const JOB_TYPES = [
  { title: 'Full-time', value: 'Full-time' },
  { title: 'Part-time', value: 'Part-time' },
  { title: 'Contract', value: 'Contract' },
  { title: 'Freelance', value: 'Freelance' },
  { title: 'Internship', value: 'Internship' },
];

const WORK_MODES = [
  { title: 'Remote (Worldwide)', value: 'Remote' },
  { title: 'Hybrid', value: 'Hybrid' },
  { title: 'On-site', value: 'On-site' },
];

export default defineType({
  name: 'job',
  title: 'Job Listing',
  type: 'document',
  fields: [
    defineField({
      name: 'featured',
      title: 'Featured Role (Pin to top)',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'title',
      title: 'Job Title',
      type: 'string',
      description: 'e.g. Senior Frontend Engineer, Editorial Fashion Stylist',
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'company',
      title: 'Company / Organization Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'companyLogo',
      title: 'Company Logo (optional)',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'category',
      title: 'Department / Pillar',
      type: 'string',
      options: { list: CATEGORIES, layout: 'dropdown' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'jobType',
      title: 'Employment Type',
      type: 'string',
      options: { list: JOB_TYPES, layout: 'dropdown' },
      initialValue: 'Full-time',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'workMode',
      title: 'Work Arrangement',
      type: 'string',
      options: { list: WORK_MODES, layout: 'dropdown' },
      initialValue: 'Remote',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'e.g. Remote (Worldwide), London, New York, Nairobi, Singapore',
      initialValue: 'Remote (Worldwide)',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'salary',
      title: 'Compensation / Salary Range',
      type: 'string',
      description: 'e.g. $80,000 – $110,000 / yr or Competitive',
    }),
    defineField({
      name: 'experienceLevel',
      title: 'Experience Level',
      type: 'string',
      description: 'e.g. Entry-level, Mid-level (2–4 yrs), Senior (5+ yrs)',
    }),
    defineField({
      name: 'summary',
      title: 'Short Role Summary',
      type: 'text',
      rows: 3,
      description: 'Two sentences summarizing the role and ideal candidate.',
      validation: (Rule) => Rule.required().max(260),
    }),
    defineField({
      name: 'responsibilities',
      title: 'Key Responsibilities & Requirements',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
    }),
    defineField({
      name: 'applyUrl',
      title: 'Application Link or Email (mailto:)',
      type: 'string',
      description: 'Paste the direct careers URL (https://...) or mailto:careers@company.com',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'deadline',
      title: 'Application Deadline (optional)',
      type: 'date',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Posted Date',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'company',
      media: 'companyLogo',
    },
  },
});
