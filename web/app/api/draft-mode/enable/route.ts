import { defineEnableDraftMode } from 'next-sanity/draft-mode';
import { client } from '@/sanity/client';
import { token } from '@/sanity/live';

// The Studio's Presentation tool calls this with a short-lived secret, which is checked against Sanity using the token.
export const { GET } = defineEnableDraftMode({ client: client.withConfig({ token }) });
