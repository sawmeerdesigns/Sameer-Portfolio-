import { defineLive, type StrictDefinedFetchType } from 'next-sanity/live';
import { client } from './client';

// Published content only: no tokens, so nothing secret reaches the browser.
// Add serverToken/browserToken (and draft mode) when previews or Visual Editing are needed.
export const { sanityFetch, SanityLive } = defineLive({ client, strict: true });

// The one shared 'use cache' boundary required by Cache Components. sanityFetch tags the
// cache entry, and <SanityLive /> revalidates those tags when content is published.
export const cachedSanity: StrictDefinedFetchType = async (options) => {
  'use cache';
  return sanityFetch(options);
};
