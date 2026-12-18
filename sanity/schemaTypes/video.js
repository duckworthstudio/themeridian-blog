import { defineField, defineType } from 'sanity';

const CATEGORIES = [
  { title: 'Technology', value: 'Technology' },
  { title: 'Business', value: 'Business' },
  { title: 'Fashion', value: 'Fashion' },
  { title: 'Culture', value: 'Culture' },
];

export default defineType({
  name: 'video',
  title: 'Video',
  type: 'document',
  fields: [
    defineField({
      name: 'featured',
      title: 'Featured Video (Play first on Watch page)',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'title',
      title: 'Video Title',
      type: 'string',
      validation: (Rule) => Rule.required().max(140),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (Direct Watch Link)',
      type: 'slug',
      description: 'Creates /watch/your-slug so you can share it on Facebook or social media.',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'author',
      title: 'Posted By (Creator / Channel Name)',
      type: 'string',
      initialValue: 'theMeridian Studio',
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: { list: CATEGORIES, layout: 'dropdown' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'duration',
      title: 'Duration Label (optional)',
      type: 'string',
      description: 'e.g. 3:45:10 or 14:20',
    }),
    defineField({
      name: 'sourceName',
      title: 'Video Source / Origin (optional)',
      type: 'string',
      description: 'e.g. YouTube, Vimeo, Original Documentary (auto-detected if left blank).',
    }),
    defineField({
      name: 'videoUrl',
      title: 'Video Link (Recommended for long 3–6+ hr videos)',
      type: 'url',
      description: 'Paste a YouTube (Public or Unlisted), Vimeo, or direct .mp4/.m3u8 URL. Unlimited length & fast streaming.',
      validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'videoFile',
      title: 'OR Upload Video File Directly (Best for clips under 200 MB)',
      type: 'file',
      options: { accept: 'video/*' },
      description: 'Drag and drop an .mp4 or .webm file directly into Sanity.',
    }),
    defineField({
      name: 'thumbnail',
      title: 'Video Thumbnail (Cover Photo)',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'description',
      title: 'Video Description',
      type: 'text',
      rows: 5,
      description: 'Shown below the video player.',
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
      title: 'Published At',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'thumbnail',
    },
  },
});
