import {defineArrayMember, defineField, defineType} from 'sanity'
import {CaseIcon} from '@sanity/icons/Case'

const stringList = (name: string, description?: string) =>
  defineField({name, type: 'array', description, of: [defineArrayMember({type: 'string'})]})

const titledList = (name: string, title?: string) =>
  defineField({name, title, type: 'array', of: [defineArrayMember({type: 'titledItem'})]})

// A design case study. The order on the homepage is set in Homepage → Selected work.
export const project = defineType({
  name: 'project',
  type: 'document',
  icon: CaseIcon,
  groups: [
    {name: 'overview', title: 'Overview', default: true},
    {name: 'story', title: 'Case study'},
  ],
  fields: [
    defineField({name: 'title', type: 'string', group: 'overview', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'overview',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      type: 'text',
      rows: 3,
      group: 'overview',
      description: 'One or two sentences under the case study title, also used for search and share previews',
      validation: (rule) => rule.required().max(300),
    }),
    defineField({
      name: 'disciplines',
      type: 'array',
      group: 'overview',
      description: 'Shown under the title on the homepage card, e.g. SaaS, Product design',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({name: 'year', type: 'string', group: 'overview', validation: (rule) => rule.required()}),
    defineField({name: 'role', type: 'string', group: 'overview'}),
    defineField({name: 'projectType', title: 'Type', type: 'string', group: 'overview', description: 'e.g. SaaS · Concept project'}),
    defineField({name: 'platform', type: 'string', group: 'overview'}),
    defineField({
      name: 'coverImage',
      type: 'image',
      group: 'overview',
      description: 'Optional. Without one, the coded illustration below is shown. Covers are decorative, so no alt text is needed',
      options: {hotspot: true},
    }),
    defineField({
      name: 'illustration',
      type: 'string',
      group: 'overview',
      description: 'Coded product mock used as the cover and key-decision detail when there is no cover image',
      options: {
        list: [
          {title: 'Payroll dashboard', value: 'payroll'},
          {title: 'AI workspace', value: 'ai'},
          {title: 'Music player', value: 'music'},
          {title: 'Phone planner', value: 'phone'},
        ],
      },
    }),
    defineField({
      name: 'context',
      type: 'text',
      rows: 6,
      group: 'story',
      description: 'Separate paragraphs with a blank line',
    }),
    {...stringList('goals'), group: 'story'},
    {...stringList('constraints'), group: 'story'},
    {...titledList('process'), group: 'story'},
    {...titledList('decisions', 'Key decisions'), group: 'story'},
    defineField({
      name: 'detailCaption',
      type: 'string',
      group: 'story',
      description: 'Spec caption under the key-decision detail, e.g. Stat card · padding 12',
    }),
    {...titledList('solution', 'The solution'), group: 'story'},
    {...stringList('measures'), title: 'What I’d measure', group: 'story'},
    defineField({name: 'learnings', title: 'What I learned', type: 'text', rows: 3, group: 'story'}),
    defineField({
      name: 'isConcept',
      title: 'Concept project',
      type: 'boolean',
      group: 'story',
      initialValue: true,
      description: 'Adds a note that there are no shipped results yet',
    }),
  ],
  // Without either, the card and case study show an empty art frame.
  validation: (rule) =>
    rule.custom((doc) => (doc?.coverImage as {asset?: unknown} | undefined)?.asset || doc?.illustration ? true : 'Add a cover image or pick an illustration'),
  preview: {select: {title: 'title', subtitle: 'year', media: 'coverImage'}},
})
