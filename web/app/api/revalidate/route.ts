import { revalidateTag } from 'next/cache';
import type { NextRequest } from 'next/server';
import { parseBody } from 'next-sanity/webhook';
import { SANITY_TAG } from '@/sanity/live';

// Called by a Sanity webhook on publish/unpublish/delete (K-011). The signature is checked with
// SANITY_REVALIDATE_SECRET, the same secret set on the webhook in sanity.io/manage.
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ error: 'not configured' }, { status: 503 });

  // `true` waits for the Content Lake to catch up, so the next read sees the new content.
  const { isValidSignature } = await parseBody(req, secret, true);
  if (!isValidSignature) return Response.json({ error: 'invalid signature' }, { status: 401 });

  // Expire now (not stale-while-revalidate): the next visitor gets the published content.
  revalidateTag(SANITY_TAG, { expire: 0 });
  return Response.json({ revalidated: SANITY_TAG });
}
