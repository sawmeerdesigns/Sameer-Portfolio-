import {defineArrayMember, defineField, defineType} from 'sanity'
import {CodeIcon} from '@sanity/icons/Code'

// Something designed and built in code. The order on the homepage is set in Homepage → Builds.
export const codingProject = defineType({
  name: 'codingProject',
  title: 'Build',
  type: 'document',
  icon: CodeIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'hidden',
      title: 'Hide from site',
      type: 'boolean',
      description: 'On: the build leaves the homepage, its page returns 404, and it drops out of the sitemap. Content is kept',
      initialValue: false,
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      description: 'Optional. With one, the homepage card links to a write-up page at /builds/your-slug',
      options: {source: 'title'},
    }),
    defineField({name: 'summary', type: 'text', rows: 4, validation: (rule) => rule.required()}),
    defineField({
      name: 'seoDescription',
      title: 'SEO description',
      type: 'text',
      rows: 2,
      description: 'Optional. Shorter text for search results and share previews (up to 160 characters). Without it, the summary is used',
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: 'status',
      type: 'string',
      options: {list: ['Open source', 'Prototype', 'Experiment', 'Archived']},
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'year', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'language', type: 'string', description: 'Main language, e.g. TypeScript'}),
    defineField({name: 'stack', type: 'array', of: [defineArrayMember({type: 'string'})], validation: (rule) => rule.unique()}),
    defineField({
      name: 'roles',
      title: 'User roles',
      type: 'array',
      description: 'Optional. Roles the product serves. Not shown on the site at the moment.',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: 'repositoryUrl',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live demo URL',
      type: 'url',
      validation: (rule) => rule.uri({scheme: ['https']}),
    }),
    defineField({
      name: 'story',
      title: 'Why I built it',
      type: 'text',
      rows: 10,
      description: 'The write-up. Separate blocks with a blank line. Start a line with "## " for a section heading and "- " for a bullet',
    }),
    defineField({
      name: 'demoVideo',
      type: 'file',
      description: 'MP4 or WebM, kept short. Plays on the write-up page',
      options: {accept: 'video/mp4,video/webm'},
    }),
    defineField({
      name: 'demoVideoSeconds',
      title: 'Demo video length (seconds)',
      type: 'number',
      description: 'Optional. Tells search engines how long the demo is, e.g. 55',
      hidden: ({document}) => !document?.demoVideo,
      validation: (rule) => rule.positive(),
    }),
    defineField({
      name: 'screenshots',
      title: 'What I built',
      type: 'array',
      description: 'Screenshots of the build, shown in order',
      of: [
        defineArrayMember({
          type: 'image',
          fields: [
            defineField({name: 'alt', title: 'Alt text', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'caption', type: 'string'}),
          ],
        }),
      ],
    }),
  ],
  preview: {select: {title: 'title', subtitle: 'status'}},
})
