// One-time seed: moves the dummy content that used to live in web/ into the dataset.
// Run from studio/: npx sanity exec scripts/seed.ts --with-user-token
// Refuses to run twice (checks for existing projects) so it can't create duplicates.
import {createReadStream, readFileSync} from 'node:fs'
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2026-11-16'})
const key = (i: number) => `k${i}`
const items = (pairs: [string, string][]) =>
  pairs.map(([title, description], i) => ({_type: 'titledItem', _key: key(i), title, description}))
const refs = (ids: string[]) => ids.map((_ref, i) => ({_type: 'reference', _ref, _key: key(i)}))

type SeedProject = {
  title: string
  slug: string
  process: [string, string][]
  decisions: [string, string][]
  solution: [string, string][]
  [field: string]: unknown
}

async function main() {
  if (await client.fetch('count(*[_type in ["project", "codingProject"]])')) {
    throw new Error('Content already exists; not seeding again.')
  }

  const projects: SeedProject[] = JSON.parse(readFileSync('seed-projects.tmp.json', 'utf8'))
  const projectIds: string[] = []
  for (const {slug, process, decisions, solution, ...rest} of projects) {
    const doc = await client.create({
      _type: 'project',
      ...rest,
      slug: {_type: 'slug', current: slug},
      process: items(process),
      decisions: items(decisions),
      solution: items(solution),
      isConcept: true,
    })
    projectIds.push(doc._id)
  }

  const builds = await Promise.all([
    client.create({
      _type: 'codingProject',
      title: 'Figma Contributions',
      summary:
        'GitHub’s contribution graph, for Figma. A local-first app that turns your files’ version history into a heatmap with streaks and per-project stats. Your token and data never leave your machine.',
      status: 'Open source',
      year: '2026',
      language: 'TypeScript',
      stack: ['Next.js', 'TypeScript', 'Figma REST API'],
      repositoryUrl: 'https://github.com/sawmeerdesigns/Figma-Contributions',
      liveUrl: 'https://figma-contributions.vercel.app',
    }),
    client.create({
      _type: 'codingProject',
      title: 'Clinica',
      summary:
        'A clickable prototype of a patient appointment and hospital management system for City Hospital. One shared day plays out across every role: a visit the doctor completes shows up on the patient’s phone, and a walk-in the front desk registers lands in the doctor’s queue.',
      status: 'Prototype',
      year: '2026',
      language: 'JavaScript',
      stack: ['React 19', 'Vite', 'Playwright flow checks'],
      roles: ['Patient', 'Doctor', 'Reception', 'HR', 'Management'],
      repositoryUrl: 'https://github.com/sawmeerdesigns/Clinica',
    }),
  ])

  const resume = await client.assets.upload('file', createReadStream('../web/public/SameerAcharyaCV.pdf'), {
    filename: 'SameerAcharyaCV.pdf',
  })

  await client.createOrReplace({
    _id: 'siteSettings',
    _type: 'siteSettings',
    contactEmail: 'sawmeeracharya@gmail.com',
    availability: '//Open to Problems',
    resume: {_type: 'file', asset: {_type: 'reference', _ref: resume._id}},
    socialLinks: [
      ['Instagram', 'https://www.instagram.com/sawmeer_acharya/'],
      ['LinkedIn', 'https://www.linkedin.com/in/sameer-acharya-905136217/'],
      ['GitHub', 'https://github.com/sawmeerdesigns'],
      ['Facebook', 'https://www.facebook.com/sameer.acharya.94174/'],
    ].map(([platform, url], i) => ({_type: 'socialLink', _key: key(i), platform, url})),
    seoDescription:
      'Sameer Acharya, product designer in Kathmandu. Flows, interfaces and design systems for complex products, prototyped in code.',
  })

  await client.createOrReplace({
    _id: 'homePage',
    _type: 'homePage',
    heroEyebrow: 'Product designer in Kathmandu',
    heroHeadline: 'Clear interfaces for complex products,',
    heroHighlight: 'designed through to code',
    heroIntro:
      'I’m Sameer. I shape flows, interfaces and design systems for products with a lot going on, and I prototype in code so the handoff holds up.',
    selectedWork: refs(projectIds),
    processSteps: items([
      ['Understand the real problem', 'Get close to users, business context and the friction behind the brief before jumping to solutions'],
      ['Find the simplest path', 'Make the complexity visible, explore alternatives and turn the strongest direction into a clear flow'],
      ['Design, test, refine', 'Prototype the important moments, validate assumptions and polish the details that build trust'],
    ]),
    services: items([
      ['Product and UX design', 'Flows, journeys, wireframes'],
      ['Interface design', 'Responsive, considered UI'],
      ['Design systems', 'Tokens, components, governance'],
      ['AI product experiences', 'Human-centred AI workflows'],
      ['Prototyping and validation', 'Test ideas before they scale'],
      ['Design collaboration', 'Clear handoff, shared decisions'],
    ]),
    builds: refs(builds.map((b) => b._id)),
  })

  console.log(`Seeded ${projectIds.length} case studies, ${builds.length} builds, homepage and site settings.`)
}

main().catch((error) => {
  console.error(error.message)
  process.exit(1)
})
