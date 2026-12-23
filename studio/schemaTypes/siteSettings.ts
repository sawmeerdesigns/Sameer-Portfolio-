import {defineArrayMember, defineField, defineType} from 'sanity'
import {CogIcon} from '@sanity/icons/Cog'

// Singleton: edited through Structure only (fixed id "siteSettings").
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'contactEmail',
      type: 'string',
      validation: (rule) => rule.required().email(),
    }),
    defineField({
      name: 'availability',
      type: 'string',
      description: 'Short status in the header, e.g. //Open to Problems. Leave empty to hide it.',
    }),
    defineField({name: 'contactLabel', title: 'Contact: label', type: 'string', description: 'Small label above the contact heading (the homepage adds the section number)', initialValue: 'Contact'}),
    defineField({name: 'contactHeading', title: 'Contact: heading', type: 'string', initialValue: 'Have a good problem?'}),
    defineField({name: 'contactHighlight', title: 'Contact: heading, muted end', type: 'string', description: 'Continues the heading in the muted colour', initialValue: 'Let’s make it clearer'}),
    defineField({name: 'contactIntro', title: 'Contact: intro', type: 'text', rows: 3, initialValue: 'I’m interested in thoughtful teams, ambitious products and conversations about making digital products easier to use.'}),
    defineField({name: 'resume', type: 'file', options: {accept: 'application/pdf'}}),
    defineField({
      name: 'socialLinks',
      type: 'array',
      description: 'Footer icons, in order. Email is added automatically from the contact email.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'socialLink',
          fields: [
            defineField({
              name: 'platform',
              type: 'string',
              options: {list: ['Instagram', 'LinkedIn', 'GitHub', 'Facebook']},
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'URL',
              type: 'url',
              validation: (rule) => rule.required().uri({scheme: ['https']}),
            }),
          ],
          preview: {select: {title: 'platform', subtitle: 'url'}},
        }),
      ],
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO description',
      type: 'text',
      rows: 2,
      description: 'Default description for search results and share previews',
      validation: (rule) => rule.max(160),
    }),
  ],
  preview: {prepare: () => ({title: 'Site settings'})},
})
