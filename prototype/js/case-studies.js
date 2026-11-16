// Case study content and renderer for work.html?p=<slug>.
// ponytail: content lives here until Phase 2 moves it to Sanity; covers are copies of the index card mocks.
(function () {
  'use strict';

  const studies = [
    {
      slug: 'global-payroll',
      title: 'Global payroll, simplified',
      summary: 'A payroll overview for teams that pay people in several countries, designed so the person running payroll can see what’s due, what changed and what needs review before a pay run closes.',
      meta: [['Role', 'Product design, design system'], ['Type', 'SaaS · Concept project'], ['Platform', 'Web, desktop first'], ['Year', '2026']],
      cover: "<div class=\"mock payroll\"><div class=\"pr-side\"><div class=\"pr-logo\">Payroll</div><div class=\"pr-nav is-active\">Overview</div><div class=\"pr-nav\">People</div><div class=\"pr-nav\">Pay runs</div><div class=\"pr-nav\">Reports</div></div><div class=\"pr-main\"><div class=\"pr-head\"><div><div class=\"pr-title\">October 2026</div><div class=\"pr-sub\">Pay run closes 28 October</div></div><span class=\"pr-btn\">Review run</span></div><div class=\"pr-stats\"><div><div class=\"pr-label\">Employees</div><div class=\"pr-fig\">124</div><div class=\"pr-delta\">+6 vs September</div></div><div><div class=\"pr-label\">Gross pay</div><div class=\"pr-fig\">$84,210</div><div class=\"pr-delta\">+3.1% vs September</div></div><div class=\"pr-stat-3\"><div class=\"pr-label\">Countries</div><div class=\"pr-fig\">9</div><div class=\"pr-delta pr-flat\">Same as September</div></div></div><div class=\"rl-gap\" style=\"--h:24px\"><span class=\"redline\">24</span></div><div class=\"pr-chart\"><div class=\"pr-label\">Gross pay, last six months</div><svg viewBox=\"0 0 400 120\" role=\"presentation\"><g class=\"grid\"><line x1=\"0\" x2=\"400\" y1=\"10\" y2=\"10\"/><line x1=\"0\" x2=\"400\" y1=\"43\" y2=\"43\"/><line x1=\"0\" x2=\"400\" y1=\"76\" y2=\"76\"/><line x1=\"0\" x2=\"400\" y1=\"110\" y2=\"110\"/></g><polyline class=\"line\" points=\"20,90 92,77.5 164,66.7 236,53.3 308,46.7 380,25\"/><circle class=\"now\" cx=\"380\" cy=\"25\" r=\"4\"/></svg><div class=\"pr-months\"><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span></div></div></div></div>",
      context: [
        'Payroll for a distributed team usually lives across a provider dashboard, a spreadsheet and a chat thread. The person running it answers the same questions every month: who is being paid, how much changed since last month, and what is blocking the run.',
        'Most payroll dashboards answer with a wall of equal-weight cards. Nothing tells you where to look first, and every number needs a second click to understand.'
      ],
      goals: ['Make the state of the current pay run readable at a glance', 'Show every change with what it is compared to', 'Keep the review action one step away from the overview'],
      constraints: ['Figures in several currencies on one screen', 'Dense data on a 13-inch laptop', 'Built from tokens and components so it can ship'],
      process: [
        ['Map the monthly run', 'Wrote out every step from first draft to approval and marked the moments where someone stops to check a number'],
        ['Rank the questions', 'Sorted those checks by how often they come up. The ranking became the order of the overview.'],
        ['Test the density', 'Compared three densities of the overview at 1280px wide before settling on three stats above one chart'],
        ['Build the system', 'Set colour, type and spacing tokens, then the stat card, chart and table components the screens are made from']
      ],
      decisions: [
        ['The period is the title', 'The page is titled with the pay period and its close date instead of a greeting, because that is the first thing anyone needs to know'],
        ['Every change names its baseline', '“+6 vs September” instead of a bare “+6”, so nobody has to guess what a number is compared to'],
        ['One chart, one accent', 'The six-month line is neutral and only the current month is gold, so the eye lands on now']
      ],
      detail: {
        caption: 'Stat card · padding 12 · label to figure 4',
        html: '<div class="spec-card spec-light"><div class="pr-label">Gross pay</div><div class="pr-fig">$84,210</div><div class="pr-delta">+3.1% vs September</div><span class="spec-pad" style="--h:12px">12</span></div>'
      },
      solution: [
        ['Overview', 'The pay period, three stats with their baselines, the six-month trend and one primary action, Review run'],
        ['People', 'Everyone in the run, grouped by country, with changes since last month marked in the row'],
        ['Pay runs', 'Past and upcoming runs with their status and who approved them'],
        ['Reports', 'Exports for finance, built from the same table component']
      ],
      measure: ['Time to answer “is this run ready?” in a first-look test', 'How often people open a row to check a change', 'Errors caught before approval instead of after'],
      learned: 'Ranking the questions did more for the layout than any visual choice. Once the order was right, the screen needed far less decoration to read clearly.'
    },
    {
      slug: 'designing-with-ai',
      title: 'Designing with AI',
      summary: 'A research workspace where an assistant suggests next steps from your notes, and every suggestion shows the sources it came from.',
      meta: [['Role', 'Interaction design, UX writing'], ['Type', 'AI workflows · Concept project'], ['Platform', 'Web'], ['Year', '2026']],
      cover: "<div class=\"mock ai\"><div class=\"ai-top\"><span>Research synthesis</span><span class=\"mono\">Workspace 4</span></div><div class=\"ai-q\">What should move forward this week?</div><div class=\"rl-gap\" style=\"--h:16px\"><span class=\"redline\">16</span></div><div class=\"ai-row\"><span>Review research findings</span><span class=\"mono\">12 notes</span></div><div class=\"ai-row\"><span>Map the next workflow</span><span class=\"mono\">4 flows</span></div><div class=\"ai-row\"><span>Turn notes into decisions</span><span class=\"mono\">7 notes</span></div></div>",
      context: [
        'Research piles up as notes, recordings and screenshots. Turning it into a decision is slow, and AI summaries are hard to trust when you can’t see where they came from.',
        'Many AI tools also perform their intelligence with gradients, sparkles and chat bubbles. That makes the assistant feel like a separate product instead of part of the work.'
      ],
      goals: ['Ground every suggestion in sources people can see', 'Keep the person in control: the assistant suggests, never acts alone', 'Make the AI look like the rest of the tool'],
      constraints: ['Model output varies between runs', 'Source counts must always be accurate', 'Everything works from the keyboard'],
      process: [
        ['Audit AI patterns', 'Collected how other tools present suggestions, citations and uncertainty, and noted where trust broke down'],
        ['Define trust cues', 'Decided what every suggestion must show: what it is, what it is based on, and how to open the sources'],
        ['Prototype the states', 'Designed loading, empty, low-confidence and error states before the happy path'],
        ['Write the copy', 'Wrote suggestions as plain actions, like “Map the next workflow”, rather than chat replies']
      ],
      decisions: [
        ['Questions, not prompts', 'The workspace opens with one question about the week instead of an empty prompt box'],
        ['Sources on every row', 'Each suggestion shows how many notes or flows it draws on, and opens them in one step'],
        ['No AI decoration', 'No gradients or sparkles. The assistant uses the same type, colour and components as everything else.']
      ],
      detail: {
        caption: 'Suggestion row · height 44 · inset 12',
        html: '<div class="spec-card spec-dark"><div class="ai-row"><span>Review research findings</span><span class="mono">12 notes</span></div><span class="spec-pad" style="--h:12px">12</span></div>'
      },
      solution: [
        ['Workspace', 'A weekly question, three suggested next steps and their sources'],
        ['Sources', 'The notes and flows behind a suggestion, with the relevant passages marked'],
        ['Decisions', 'Accepted suggestions become decisions with a link back to their evidence']
      ],
      measure: ['Share of suggestions opened versus dismissed', 'How often people check the sources before accepting', 'Time from raw notes to a recorded decision'],
      learned: 'Trust came from small, boring details: an accurate count, a source that opens, a clear way to say no. None of it needed to look like AI.'
    },
    {
      slug: 'independent-sound',
      title: 'A home for independent sound',
      summary: 'A listening platform built around artists rather than playlists, with a player that keeps the record, the artist and the next action close together.',
      meta: [['Role', 'Platform UX, responsive UI'], ['Type', 'Music · Concept project'], ['Platform', 'Web and mobile web'], ['Year', '2025']],
      cover: "<div class=\"mock music\"><div class=\"record\"><i></i></div><div class=\"mu-info\"><div class=\"mu-label\">Now playing</div><div class=\"mu-title\">Monsoon, side A</div><div class=\"mu-artist\">The Lowland Hours</div><div class=\"rl-gap\" style=\"--h:20px\"><span class=\"redline\">20</span></div><div class=\"mu-bar\"><i></i></div><div class=\"mu-times mono\"><span>1:42</span><span>3:58</span></div><span class=\"mu-play\"><svg class=\"icon\" aria-hidden=\"true\"><use href=\"#i-pause\"/></svg></span></div></div>",
      context: [
        'Streaming apps are organised around algorithmic playlists. Independent artists get lost in them, and listeners who want to follow an artist end up switching between apps.',
        'The brief was a platform where the artist is the starting point of every view, and where the player stays simple enough to use with one hand.'
      ],
      goals: ['Put the artist first in every view', 'A player that works one-handed', 'One layout that holds from phone to desktop'],
      constraints: ['Artwork varies wildly in colour and quality', 'A small catalogue at launch', 'Playback on slow connections'],
      process: [
        ['Listen with people', 'Watched how a few listeners find and follow new artists, and where they leave the app to do it'],
        ['Structure around artists', 'Built the information architecture from artist to release to track, with playlists as a secondary layer'],
        ['Design the player', 'Worked through every player state: playing, paused, buffering and offline'],
        ['Make it responsive', 'Set one grid that rearranges from a single column on phones to a split layout on desktop']
      ],
      decisions: [
        ['The record is the artwork', 'The release is shown as a physical record, so even plain artwork reads as music at a glance'],
        ['One primary control', 'Play and pause is the only large control. Everything else is secondary and stays out of the thumb’s way.'],
        ['Warm paper, not black glass', 'A light, warm surface lets each release’s artwork carry the colour instead of the interface']
      ],
      detail: {
        caption: 'Player progress · padding 24 · track 4',
        html: '<div class="spec-card spec-paper"><div class="mu-bar"><i></i></div><div class="mu-times mono"><span>1:42</span><span>3:58</span></div><span class="spec-pad" style="--h:24px">24</span></div>'
      },
      solution: [
        ['Artist page', 'Releases, upcoming shows and a follow action above the fold'],
        ['Player', 'The record, title, artist and a single play control, with the queue one swipe away'],
        ['Discover', 'New releases from followed artists first, recommendations second']
      ],
      measure: ['Follows per listening session', 'Return listens to the same artist within a week', 'Completed plays on mobile connections'],
      learned: 'Taking the interface’s colour away made the music more visible. The quieter the player, the more each release looked like itself.'
    },
    {
      slug: 'everyday-mobile',
      title: 'Everyday, made simpler',
      summary: 'A mobile planner that leads with one focus block for the day, then the few lists people actually come back to.',
      meta: [['Role', 'UX strategy, UI design'], ['Type', 'Mobile · Concept project'], ['Platform', 'iOS and Android'], ['Year', '2025']],
      cover: "<div class=\"mock phone\"><div class=\"ph-screen\"><div class=\"ph-status mono\"><span>9:41</span><span>100%</span></div><div class=\"ph-title\">Today</div><div class=\"ph-focus\"><div class=\"ph-k\">Focus block</div><div class=\"ph-v\">Make room</div><div class=\"ph-t mono\">2:00\u20134:00 pm</div></div><div class=\"rl-gap\" style=\"--h:12px\"><span class=\"redline\">12</span></div><div class=\"ph-row\"><span>Saved ideas</span><span class=\"mono\">14</span></div><div class=\"ph-row\"><span>Recently viewed</span><span class=\"mono\">6</span></div><div class=\"ph-row\"><span>Notes</span><span class=\"mono\">23</span></div></div></div>",
      context: [
        'Productivity apps tend to grow into dashboards: streaks, badges, charts and a dozen lists. People open them for a few seconds between other things, and most of that never gets seen.',
        'The question was what someone needs in those few seconds, and how little the screen can show while still answering it.'
      ],
      goals: ['Today first, every time the app opens', 'One focus block visible without scrolling', 'Lists that show counts, not badges'],
      constraints: ['Small screens and one-handed use', 'Readable in a few seconds', 'Type and tap targets that stay accessible at large text sizes'],
      process: [
        ['Map the moments', 'Listed the moments someone opens a planner, from the morning check to a quick capture on the go'],
        ['Cut the home screen', 'Removed everything that wasn’t needed in the first few seconds, then added back only what was missed'],
        ['Prototype on the phone', 'Tested layouts on a real device at arm’s length, not on a desktop canvas'],
        ['Tune type and targets', 'Set the type scale and 44px rows so the screen still works at large accessibility sizes']
      ],
      decisions: [
        ['Today is the home screen', 'The app always opens on today, with the date-picking and planning views one step away'],
        ['The focus block inverts', 'The day’s focus block is the only dark element, so it reads first without any extra colour'],
        ['Counts, not badges', 'Lists show a quiet number instead of red badges, so the screen informs without nagging']
      ],
      detail: {
        caption: 'List row · height 44 · count 12 mono',
        html: '<div class="spec-card spec-paper spec-wide"><div class="ph-row"><span>Saved ideas</span><span class="mono">14</span></div><div class="ph-row"><span>Recently viewed</span><span class="mono">6</span></div><span class="spec-pad" style="--t:8px;--h:44px">44</span></div>'
      },
      solution: [
        ['Today', 'The date, one focus block and three lists with counts'],
        ['Focus block', 'A time-boxed block with a single label, set the night before or in the morning'],
        ['Lists', 'Saved ideas, recently viewed and notes, each one tap from today']
      ],
      measure: ['Time from opening the app to seeing today’s focus', 'Share of focus blocks completed', 'How often people open the app per day, and for how long'],
      learned: 'The hardest part was leaving things out. Every feature removed from the home screen made the one that stayed easier to find.'
    }
  ];

  const main = document.querySelector('[data-case]');
  if (!main) return;
  const index = studies.findIndex((s) => s.slug === new URLSearchParams(location.search).get('p'));

  if (index === -1) {
    document.title = 'Case study not found · Sameer Acharya';
    main.innerHTML = `<section class="wrap cs-missing"><p class="section-label">404</p><h1>This case study doesn’t exist</h1><p>It may have moved or been renamed.</p><a class="button" href="index.html#work">Back to selected work</a></section>`;
    return;
  }

  const s = studies[index];
  const next = studies[(index + 1) % studies.length];
  const num = (i) => String(i + 1).padStart(2, '0');
  const list = (items) => `<ul class="cs-list">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
  const block = (label, body) => `<section class="cs-block"><h2 class="cs-label">${label}</h2><div class="cs-body">${body}</div></section>`;

  document.title = `${s.title} · Sameer Acharya`;
  document.querySelector('meta[name="description"]').setAttribute('content', s.summary);

  main.innerHTML = `
    <section class="wrap cs-hero">
      <a class="cs-back" href="index.html#work"><svg class="icon" aria-hidden="true"><use href="#i-back"/></svg>Selected work</a>
      <p class="section-label">Case study ${num(index)} / ${num(studies.length - 1)}</p>
      <h1>${s.title}</h1>
      <p class="cs-summary">${s.summary}</p>
      <dl class="cs-meta">${s.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </section>
    <div class="wrap"><div class="project-art cs-cover" aria-hidden="true">${s.cover}</div></div>
    <div class="wrap cs-content">
      ${block('Context', s.context.map((p) => `<p>${p}</p>`).join(''))}
      ${block('Goals and constraints', `<div class="cs-two"><div><h3>Goals</h3>${list(s.goals)}</div><div><h3>Constraints</h3>${list(s.constraints)}</div></div>`)}
      ${block('Process', `<ol class="cs-steps">${s.process.map(([t, d], i) => `<li><span class="mono">${num(i)}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>`)}
      ${block('Key decisions', `<figure class="cs-detail"><div class="cs-detail-stage">${s.detail.html}</div><figcaption class="mono">${s.detail.caption}</figcaption></figure><div class="cs-decisions">${s.decisions.map(([t, d], i) => `<article><span class="mono">${num(i)}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>`)}
      ${block('The solution', `<dl class="cs-screens">${s.solution.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`)}
      ${block('Outcomes and learnings', `<div class="cs-two"><div><h3>What I’d measure</h3>${list(s.measure)}</div><div><h3>What I learned</h3><p>${s.learned}</p></div></div><p class="cs-note">This is a concept project, so there are no shipped results yet.</p>`)}
    </div>
    <section class="wrap cs-next">
      <a href="work.html?p=${next.slug}"><span class="section-label">Next case study</span><span class="cs-next-title">${next.title}<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></span></a>
    </section>`;
})();
