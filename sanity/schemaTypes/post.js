import { defineArrayMember, defineField, defineType } from 'sanity';

// Edit this list to change the category dropdown in the Studio.
const CATEGORIES = [
  { title: 'Technology', value: 'Technology' },
  { title: 'Business', value: 'Business' },
  { title: 'Fashion', value: 'Fashion' },
  { title: 'Culture', value: 'Culture' },
];

const LANGUAGES = [
  { title: 'JavaScript', value: 'javascript' },
  { title: 'TypeScript', value: 'typescript' },
  { title: 'HTML', value: 'html' },
  { title: 'CSS', value: 'css' },
  { title: 'JSON', value: 'json' },
  { title: 'Bash', value: 'bash' },
  { title: 'Python', value: 'python' },
  { title: 'Plain text', value: 'text' },
];

const TAG_KINDS = [
  { title: 'Person', value: 'person' },
  { title: 'Company or organisation', value: 'organisation' },
  { title: 'Place', value: 'place' },
  { title: 'Topic', value: 'topic' },
];

// Reusable image fields: alt text is required, caption and credit are optional.
const imageFields = [
  defineField({
    name: 'alt',
    title: 'Alt text',
    type: 'string',
    description: 'Describe the image for people using screen readers.',
    validation: (Rule) => Rule.required().max(160),
  }),
  defineField({ name: 'caption', title: 'Caption', type: 'string' }),
  defineField({ name: 'credit', title: 'Credit', type: 'string', description: 'For example: Photo: Jane Doe / Reuters' }),
];

export default defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  groups: [
    { name: 'headline', title: 'Headline', default: true },
    { name: 'story', title: 'Story' },
    { name: 'media', title: 'Pictures and video' },
    { name: 'tags', title: 'Tags' },
  ],
  fields: [
    // ---------- HEADLINE ----------
    defineField({
      name: 'kicker',
      title: 'Kicker (small label above the headline)',
      type: 'string',
      group: 'headline',
      description: 'Optional. For example: Analysis, Explainer, Opinion, Live.',
      validation: (Rule) => Rule.max(30),
    }),
    defineField({
      name: 'title',
      title: 'Headline',
      type: 'string',
      group: 'headline',
      validation: (Rule) => Rule.required().max(120),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'headline',
      description: 'The URL of the post: /blog/your-slug. Click Generate.',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Standfirst (summary)',
      type: 'text',
      rows: 3,
      group: 'headline',
      description: 'Two or three sentences. Shown under the headline, on post cards and in search results.',
      validation: (Rule) => Rule.required().min(40).max(220),
    }),
    defineField({
      name: 'author',
      title: 'Author (byline)',
      type: 'string',
      group: 'headline',
      description: 'Optional. Shown as "By ..." under the headline.',
    }),
    defineField({
      name: 'featured',
      title: 'Pin to Homepage Featured Hero',
      type: 'boolean',
      group: 'headline',
      initialValue: false,
      description: 'Turn on to feature this story in the top magazine hero section.',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'headline',
      options: { list: CATEGORIES, layout: 'dropdown' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'likes',
      title: 'Likes Count',
      type: 'number',
      initialValue: 0,
    }),
    defineField({
      name: 'dislikes',
      title: 'Dislikes Count',
      type: 'number',
      initialValue: 0,
    }),
    defineField({
      name: 'loves',
      title: 'Loves Count',
      type: 'number',
      initialValue: 0,
    }),
    defineField({
      name: 'shares',
      title: 'Shares Count',
      type: 'number',
      initialValue: 0,
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      group: 'headline',
      description: 'Posts dated in the future stay hidden until the next site build after that date.',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'estimatedReadTime',
      title: 'Estimated read time (minutes)',
      type: 'number',
      group: 'headline',
      initialValue: 5,
      validation: (Rule) => Rule.required().integer().min(1).max(120),
    }),

    // ---------- STORY ----------
    defineField({
      name: 'faqs',
      title: 'People Also Ask (Google FAQ Rich Snippets)',
      type: 'array',
      description: 'Add 3–5 common questions readers search on Google about this topic. Appears below the article and in Google Search dropdowns.',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'question', title: 'Question', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({ name: 'answer', title: 'Clear Direct Answer', type: 'text', rows: 3, validation: (Rule) => Rule.required() }),
          ],
          preview: {
            select: { title: 'question', subtitle: 'answer' },
          },
        },
      ],
    }),
    defineField({
      name: 'keyPoints',
      title: 'Key points (optional)',
      type: 'array',
      group: 'story',
      description: 'Up to five short bullets shown in a "Key points" box before the story starts.',
      of: [defineArrayMember({ type: 'string', validation: (Rule) => Rule.max(160) })],
      validation: (Rule) => Rule.max(5),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      group: 'story',
      description:
        'Write the story here. The first paragraph is shown larger as the lead. Add images, video, pull quotes, code and callouts wherever you want them to appear.',
      validation: (Rule) => Rule.required(),
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'Heading 2 (section)', value: 'h2' },
            { title: 'Heading 3 (sub-section)', value: 'h3' },
            { title: 'Heading 4', value: 'h4' },
            { title: 'Quote', value: 'blockquote' },
          ],
          lists: [
            { title: 'Bulleted', value: 'bullet' },
            { title: 'Numbered', value: 'number' },
          ],
          marks: {
            decorators: [
              { title: 'Bold', value: 'strong' },
              { title: 'Italic', value: 'em' },
              { title: 'Underline', value: 'underline' },
              { title: 'Strikethrough', value: 'strike-through' },
              { title: 'Inline code', value: 'code' },
            ],
            annotations: [
              {
                name: 'link',
                title: 'Link',
                type: 'object',
                fields: [
                  defineField({
                    name: 'href',
                    title: 'URL',
                    type: 'url',
                    validation: (Rule) =>
                      Rule.required().uri({
                        allowRelative: true,
                        scheme: ['http', 'https', 'mailto', 'tel'],
                      }),
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: 'image',
          name: 'image',
          title: 'Inline image',
          options: { hotspot: true },
          fields: imageFields,
        }),
        defineArrayMember({
          type: 'object',
          name: 'videoBlock',
          title: 'Video',
          fields: [
            defineField({
              name: 'url',
              title: 'Video URL',
              type: 'url',
              description: 'Direct https link to an .mp4 or .webm file.',
              validation: (Rule) => Rule.required().uri({ scheme: ['https'] }),
            }),
            defineField({ name: 'caption', title: 'Caption', type: 'string' }),
          ],
          preview: {
            select: { title: 'caption', subtitle: 'url' },
            prepare: ({ title, subtitle }) => ({ title: `Video: ${title || 'No caption'}`, subtitle }),
          },
        }),
        defineArrayMember({
          type: 'object',
          name: 'pullQuote',
          title: 'Pull quote',
          fields: [
            defineField({
              name: 'quote',
              title: 'Quote',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required().max(220),
            }),
            defineField({ name: 'attribution', title: 'Who said it (optional)', type: 'string' }),
          ],
          preview: {
            select: { title: 'quote', subtitle: 'attribution' },
            prepare: ({ title, subtitle }) => ({ title: `"${title}"`, subtitle }),
          },
        }),
        defineArrayMember({
          type: 'object',
          name: 'codeBlock',
          title: 'Code block',
          fields: [
            defineField({
              name: 'language',
              title: 'Language',
              type: 'string',
              options: { list: LANGUAGES },
              initialValue: 'javascript',
            }),
            defineField({
              name: 'code',
              title: 'Code',
              type: 'text',
              rows: 12,
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { title: 'language', subtitle: 'code' },
            prepare: ({ title, subtitle }) => ({
              title: `Code (${title || 'text'})`,
              subtitle: (subtitle || '').slice(0, 80),
            }),
          },
        }),
        defineArrayMember({
          type: 'object',
          name: 'callout',
          title: 'Callout',
          fields: [
            defineField({
              name: 'tone',
              title: 'Tone',
              type: 'string',
              options: {
                list: [
                  { title: 'Info', value: 'info' },
                  { title: 'Tip', value: 'tip' },
                  { title: 'Warning', value: 'warning' },
                ],
                layout: 'radio',
              },
              initialValue: 'info',
            }),
            defineField({ name: 'title', title: 'Title (optional)', type: 'string' }),
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 3,
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'text', tone: 'tone' },
            prepare: ({ title, subtitle, tone }) => ({
              title: `Callout (${tone || 'info'})${title ? `: ${title}` : ''}`,
              subtitle,
            }),
          },
        }),
      ],
    }),

    // ---------- PICTURES AND VIDEO ----------
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'image',
      group: 'media',
      options: { hotspot: true },
      fields: imageFields,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'videoUrl',
      title: 'Lead video (optional)',
      type: 'url',
      group: 'media',
      description:
        'Direct https link to an .mp4 or .webm file. It replaces the cover image at the top of the story (the cover is used as the poster).',
      validation: (Rule) => Rule.uri({ scheme: ['https'] }),
    }),
    defineField({ name: 'videoCaption', title: 'Lead video caption', type: 'string', group: 'media' }),
    defineField({
      name: 'closingImage',
      title: 'Closing image (appears last)',
      type: 'image',
      group: 'media',
      description:
        'Optional. This picture always appears LAST in the story, after the body and before the tags, whatever else is in the body.',
      options: { hotspot: true },
      fields: imageFields,
    }),

    // ---------- TAGS ----------
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      group: 'tags',
      description: 'People, companies, places and topics in this story. They are grouped on the page.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'tag',
          fields: [
            defineField({ name: 'label', title: 'Name', type: 'string', validation: (Rule) => Rule.required() }),
            defineField({
              name: 'kind',
              title: 'Type',
              type: 'string',
              options: { list: TAG_KINDS, layout: 'radio' },
              initialValue: 'topic',
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'kind' },
          },
        }),
      ],
    }),
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: { title: 'title', subtitle: 'category', media: 'coverImage' },
  },
});