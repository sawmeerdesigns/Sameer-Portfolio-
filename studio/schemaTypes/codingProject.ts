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
    defineField({name: 'summary', type: 'text', rows: 4, validation: (rule) => rule.required()}),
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
      description: 'Optional. Roles the product serves, shown as chips. Without them, a contribution graph illustration is shown.',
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
  ],
  preview: {select: {title: 'title', subtitle: 'status'}},
})
