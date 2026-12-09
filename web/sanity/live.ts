import { cookies } from 'next/headers';
import { defineLive, resolvePerspectiveFromCookies, type LivePerspective, type StrictDefinedFetchType } from 'next-sanity/live';
import { client } from './client';

// Viewer-role read token (must stay Viewer: it can read drafts, never write).
// Public visitors never get it. In draft mode, which only a signed-in Studio can switch on, <SanityLive />
// receives it so the preview updates as the editor types. Without the token, the site serves published content only.
export const token = process.env.SANITY_API_READ_TOKEN;

export const { sanityFetch, SanityLive } = defineLive({ client, serverToken: token, browserToken: token, strict: true });

// The one shared 'use cache' boundary required by Cache Components. sanityFetch tags the
// cache entry, and <SanityLive /> revalidates those tags when content is published.
export const cachedSanity: StrictDefinedFetchType = async (options) => {
  'use cache';
  return sanityFetch(options);
};

// Options for every public read: published content, no Visual Editing markers.
export const PUBLISHED = { perspective: 'published', stega: false } as const;

// Draft mode only: the perspective the Presentation tool picked (drafts by default). Reads cookies, so call outside 'use cache'.
export async function previewPerspective(): Promise<LivePerspective> {
  return (await resolvePerspectiveFromCookies({ cookies: await cookies() })) ?? 'drafts';
}
