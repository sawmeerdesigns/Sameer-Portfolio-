import {defineArrayMember, defineField, defineType} from 'sanity'
import {HomeIcon} from '@sanity/icons/Home'

// Singleton: edited through Structure only (fixed id "homePage").
export const homePage = defineType({
  name: 'homePage',
  title: 'Homepage',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({name: 'heroEyebrow', title: 'Hero eyebrow', type: 'string'}),
    defineField({
      name: 'heroHeadline',
      title: 'Hero headline',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroHighlight',
      title: 'Hero headline, muted end',
      type: 'string',
      description: 'Continues the headline in the muted colour',
    }),
    defineField({name: 'heroIntro', title: 'Hero intro', type: 'text', rows: 3, validation: (rule) => rule.required()}),
    defineField({
      name: 'selectedWork',
      type: 'array',
      description: 'Case studies in the order they appear',
      of: [defineArrayMember({type: 'reference', to: [{type: 'project'}]})],
      validation: (rule) => rule.unique(),
    }),
    defineField({name: 'processSteps', title: 'How I work', type: 'array', of: [defineArrayMember({type: 'titledItem'})]}),
    defineField({name: 'services', title: 'What I do', type: 'array', of: [defineArrayMember({type: 'titledItem'})]}),
    defineField({
      name: 'builds',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'codingProject'}]})],
      validation: (rule) => rule.unique(),
    }),
    defineField({name: 'showcaseLabel', title: 'Designs strip: label', type: 'string', description: 'Small label above the heading, e.g. Designed by me', initialValue: 'Designed by me'}),
    defineField({name: 'showcaseTitle', title: 'Designs strip: heading', type: 'string', initialValue: 'A few things I designed'}),
    defineField({name: 'showcaseNote', title: 'Designs strip: note', type: 'string', description: 'Short line beside the heading'}),
    defineField({name: 'showcaseCaption', title: 'Designs strip: caption', type: 'string', description: 'Small line under the strip, e.g. Selected UI details, 2025–26'}),
    defineField({
      name: 'showcase',
      title: 'In the details',
      type: 'array',
      description: 'UI detail images for the sideways strip. Leave empty to show the built-in coded tiles',
      of: [
        defineArrayMember({
          type: 'image',
          validation: (rule) => rule.required(),
          fields: [
            defineField({name: 'alt', title: 'Alt text', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'caption', type: 'string'}),
          ],
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Homepage'})},
})
