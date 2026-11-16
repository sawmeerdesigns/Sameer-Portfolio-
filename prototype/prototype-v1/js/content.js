/*
 * All editable prototype content lives here. Each block mirrors a Sanity
 * document type from technical.md so it can be migrated field-for-field.
 *
 * Empty strings mean "not configured": the UI omits the link or shows a
 * visible "pending" marker instead of inventing a destination.
 */
const PORTFOLIO_CONTENT = {
  siteSettings: {
    ownerName: 'Sameer Acharya',
    contactEmail: '', // TODO: real address, e.g. 'name@example.com'
    githubProfileUrl: '', // TODO: e.g. 'https://github.com/<username>'
    footerNote: 'Prototype built with HTML, CSS and JavaScript from my design system tokens.',
  },

  socialLinks: [
    { platform: 'linkedin', label: 'LinkedIn', url: '' }, // TODO
  ],

  // Design work: `project` documents. Order = array order.
  projects: [
    {
      slug: 'token-driven-design-system',
      title: 'A token-driven design system for a CRM and its AI assistant',
      shortTitle: 'Sameer’s Design System',
      projectType: 'Design system',
      role: 'Design system author', // TODO: confirm wording
      tags: ['Design tokens', 'Light + Dark', 'Accessibility', 'AI interaction layer'],
      art: 'system',
      summary:
        'A dual-mode, token-driven system — antique gold on warm neutrals — built and stress-tested against the screens of a CRM, with a separate interaction layer for an in-product AI assistant.',
      context:
        'The system was built alongside the screens of a sample CRM (“Sameer CRM”) that includes an in-product AI assistant. It had to hold up in Light and Dark across dense data screens, forms and a conversational interface — without the brand colour taking over the interface.',
      constraints:
        'Text at 4.5:1 and non-text at 3:1 or better, verified in both modes. Components bind to semantic tokens only, never raw primitives, so one change flows everywhere.',
      approach:
        'Four token layers. Brand primitives hold raw ramps with no UI meaning. Alias names each ramp by role. Mapped tokens are what components bind to — Surface, Text, Icon, Border, Action, Focus, Status, Data and AI — with state in the name, such as Action/Primary/Hover. A Responsive layer carries the heading scale, section spacing and grid per breakpoint.',
      keyDecisions: [
        { title: 'Separate warning from brand', body: 'The original Yellow ramp shared four byte-identical steps with the gold brand, so warnings read as brand emphasis. Warning moved to a dedicated Amber ramp at hue 62.' },
        { title: 'Fix contrast at the token', body: 'Light-mode Text/Link moved from Brand/700 to Brand/800 (3.99:1 → 6.14:1). Border/Focus moved from Brand/500 to Brand/700 (2.28:1 → 3.99:1). Every component inherited the fix.' },
        { title: 'Keep gold scarce', body: '60/30/10: warm neutral surfaces, supporting neutrals and text, and gold only for primary actions, focus and selection — never large surfaces or body text.' },
        { title: 'Contain the AI gradient', body: 'The violet → magenta → teal gradient is reserved for the moment of generation. Everywhere else the assistant uses flat AI tokens so it stays restrained.' },
        { title: 'Accept a deliberate asymmetry', body: 'Raised surfaces separate from the page by lightness in Dark, but cannot in Light (1.12 difference), so Light adds an elevation shadow.' },
      ],
      solution:
        '243 brand primitives, 118 alias roles, 125 mapped semantic tokens and 37 responsive tokens feed a base library — actions, inputs, navigation, data display, feedback and overlays — and an AI library covering conversation, response states and AI actions.',
      outcome: '',
      learnings: '',
      links: [],
    },
    {
      slug: 'payroll-operations-dashboard',
      placeholder: true,
      title: 'Payroll operations dashboard',
      shortTitle: 'Payroll operations dashboard',
      projectType: 'Product design',
      role: 'Role to be added',
      tags: ['SaaS', 'Dashboard', 'Placeholder'],
      art: 'dashboard',
      summary: 'Placeholder case study. Replace with a real project: one or two sentences on the problem and what changed.',
      context: 'Placeholder. Describe the product, the people using it and why the work started.',
      constraints: 'Placeholder. Technical, business or time constraints that shaped the solution.',
      approach: 'Placeholder. How the problem was explored and narrowed down.',
      keyDecisions: [
        { title: 'Decision placeholder', body: 'What was chosen, what was rejected, and why.' },
      ],
      solution: 'Placeholder. The final solution and selected screens.',
      outcome: '',
      learnings: '',
      links: [],
    },
    {
      slug: 'ai-research-assistant',
      placeholder: true,
      title: 'AI research assistant',
      shortTitle: 'AI research assistant',
      projectType: 'Interaction design',
      role: 'Role to be added',
      tags: ['AI workflows', 'Conversation UI', 'Placeholder'],
      art: 'assistant',
      summary: 'Placeholder case study. Replace with a real project: one or two sentences on the problem and what changed.',
      context: 'Placeholder. Describe the product, the people using it and why the work started.',
      constraints: '',
      approach: 'Placeholder. How the problem was explored and narrowed down.',
      keyDecisions: [],
      solution: 'Placeholder. The final solution and selected screens.',
      outcome: '',
      learnings: '',
      links: [],
    },
  ],

  // `processStep` documents.
  processSteps: [
    { title: 'Understand the problem', description: 'Start with the people, the business context and the constraint behind the brief before proposing screens.', detail: 'Early questions: who is blocked today, what would success look like, and what can’t change.' },
    { title: 'Explore evidence', description: 'Look at what already exists — research, the current product, and the code it runs on.' },
    { title: 'Frame options', description: 'Lay out a few directions with their trade-offs so the team chooses deliberately rather than by default.' },
    { title: 'Prototype', description: 'Make the important moments real enough to react to, in Figma or in code — whichever answers the question faster.' },
    { title: 'Validate', description: 'Test the riskiest assumptions with people and with engineering before polishing.' },
    { title: 'Hand off and build with engineering', description: 'Specs, states and tokens that map to the codebase — then stay involved while it gets built.', detail: 'Shared token names mean a design decision and its CSS variable are the same thing, not a translation.' },
    { title: 'Learn from outcomes', description: 'Check what happened after release and feed it into the next decision.' },
  ],

  // `capability` documents.
  capabilities: [
    { group: 'Strategy', title: 'Product Strategy & Discovery', description: 'Framing the problem, aligning on goals and deciding what is worth building first.' },
    { group: 'Strategy', title: 'UX Research & Flows', description: 'Turning research and requirements into journeys, flows and information architecture.' },
    { group: 'Design', title: 'Interface & Interaction Design', description: 'Responsive UI with every state accounted for: hover, focus, pressed, empty, error and loading.' },
    { group: 'Design', title: 'Design Systems', description: 'Token-driven libraries with semantic layers, Light and Dark modes, and contrast verified rather than assumed.' },
    { group: 'Build', title: 'Prototyping', description: 'Clickable prototypes in Figma, and working ones in HTML, CSS and JavaScript when behaviour matters.' },
    { group: 'Build', title: 'Design-to-Code Collaboration', description: 'Specs that map to code, token names shared with engineering, and reviewing what actually got built.' },
  ],

  // `showcaseItem` documents. Each tile is a real artifact from design.md.
  showcaseItems: [
    { art: 'ramp', title: 'Brand ramp', caption: 'Antique gold, 50–950', relatedProject: 'token-driven-design-system' },
    { art: 'type', title: 'Type scale', caption: 'Manrope + Roboto Mono', relatedProject: 'token-driven-design-system' },
    { art: 'buttons', title: 'Button tones', caption: 'Brand Ghost is intentionally invalid', relatedProject: 'token-driven-design-system' },
    { art: 'focus', title: 'Focus ≠ hover', caption: '2px Border/Focus ring', relatedProject: 'token-driven-design-system' },
    { art: 'status', title: 'Status with a label', caption: 'Never colour alone', relatedProject: 'token-driven-design-system' },
    { art: 'layers', title: 'Token layers', caption: 'Brand → Alias → Mapped', relatedProject: 'token-driven-design-system' },
    { art: 'contrast', title: 'Contrast fix', caption: 'Text/Link 3.99 → 6.14:1', relatedProject: 'token-driven-design-system' },
    { art: 'spacing', title: 'Spacing scale', caption: '4px base, 2px half step', relatedProject: 'token-driven-design-system' },
    { art: 'ai', title: 'AI accent', caption: 'Gradient only for Generate', relatedProject: 'token-driven-design-system' },
  ],

  // `codingProject` documents. contributionType: built | prototype | contributed | explored
  codingProjects: [
    {
      title: 'This portfolio prototype',
      contributionType: 'Built',
      status: 'In progress',
      summary: 'A static HTML, CSS and JavaScript prototype built straight from my design system’s tokens, before migrating to Next.js and Sanity.',
      designContribution: 'Mapped the semantic tokens — colour, type, spacing, radius and motion — to CSS custom properties, and designed the showcase to pause on hover, focus and an explicit control.',
      stack: ['HTML', 'CSS', 'JavaScript'],
      repositoryUrl: '',
      liveDemoUrl: '',
    },
    {
      placeholder: true,
      title: 'Coding project placeholder',
      contributionType: 'Prototype',
      status: 'Placeholder',
      summary: 'Replace with a real repository or demo: what it does and why it exists.',
      designContribution: 'What you designed versus what you built, stated plainly.',
      stack: [],
      repositoryUrl: '',
      liveDemoUrl: '',
    },
    {
      placeholder: true,
      title: 'Coding project placeholder',
      contributionType: 'Explored',
      status: 'Placeholder',
      summary: 'Replace with a real repository or demo: what it does and why it exists.',
      designContribution: 'What you designed versus what you built, stated plainly.',
      stack: [],
      repositoryUrl: '',
      liveDemoUrl: '',
    },
  ],
};
