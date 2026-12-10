import type { ComponentType } from 'react';
import { createElement } from 'react';
import type { HOME_QUERY_RESULT, SETTINGS_QUERY_RESULT } from '@/sanity.types';
// Imported in page order, so each section's CSS loads in the same order as before.
export { Hero } from './Hero/Hero';
import { Process } from './Process/Process';
import { Services } from './Services/Services';
import { Builds } from './Builds/Builds';
import { Showcase } from './Showcase/Showcase';
import { Contact } from './Contact/Contact';

type Home = NonNullable<HOME_QUERY_RESULT>;
// settings follows the page's perspective (drafts in preview); publishedSettings is always the published version.
type SectionProps = { home: Home; settings: SETTINGS_QUERY_RESULT; publishedSettings: SETTINGS_QUERY_RESULT; n: string };

// The numbered homepage sections, in page order. Each can be switched off in Studio
// (Homepage → Show or hide sections); the visible ones are numbered 01, 02… in order.
const SECTIONS: { key: string; show: (home: Home) => boolean | null; Component: ComponentType<SectionProps> }[] = [
  { key: 'process', show: (h) => h.showProcess, Component: Process },
  { key: 'services', show: (h) => h.showServices, Component: Services },
  { key: 'builds', show: (h) => h.showBuilds, Component: Builds },
  { key: 'showcase', show: (h) => h.showShowcase, Component: Showcase },
  { key: 'contact', show: (h) => h.showContact, Component: ({ n, publishedSettings }) => createElement(Contact, { label: `${n} / Contact`, settings: publishedSettings }) },
];

export function visibleSections(home: Home) {
  return SECTIONS.filter((s) => s.show(home) !== false).map((s, i) => ({ ...s, n: String(i + 1).padStart(2, '0') }));
}
