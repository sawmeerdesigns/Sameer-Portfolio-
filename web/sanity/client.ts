import { createClient } from 'next-sanity';

// Project id and dataset are public values; read tokens (if ever needed) stay server-only and unprefixed.
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? 'svgtaqnl',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  apiVersion: '2026-11-16',
  useCdn: true,
});
