import {defineField, defineType} from 'sanity'

// A short title with one line of explanation: process steps, key decisions, screens, services.
export const titledItem = defineType({
  name: 'titledItem',
  type: 'object',
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({name: 'description', type: 'text', rows: 2, validation: (rule) => rule.required()}),
  ],
  preview: {select: {title: 'title', subtitle: 'description'}},
})
