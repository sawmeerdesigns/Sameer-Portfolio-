import type { NextConfig } from 'next';
import { sanity } from 'next-sanity/live/cache-life';

const isDev = process.env.NODE_ENV === 'development';
// The Studio's Presentation tool shows the site in an iframe, so only the Studio may frame it.
const studioUrl = process.env.NEXT_PUBLIC_SANITY_STUDIO_URL ?? 'http://localhost:3333';

// ponytail: 'unsafe-inline' scripts, because nonces would force every page to render dynamically.
// Move to experimental SRI (next.config `experimental.sri`) if a stricter policy is ever needed.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://cdn.sanity.io",
  "media-src 'self' https://cdn.sanity.io",
  "font-src 'self'",
  // <SanityLive /> listens for published changes on the Sanity API.
  "connect-src 'self' https://*.api.sanity.io https://*.apicdn.sanity.io wss://*.api.sanity.io",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  `frame-ancestors 'self' ${studioUrl}`,
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Sanity content is cached until <SanityLive /> revalidates it on publish.
  cacheLife: { default: sanity },
  poweredByHeader: false,
  headers: async () => [{ source: '/(.*)', headers: securityHeaders }],
  // One public hostname: the project's default vercel.app address sends visitors and crawlers to the
  // real domain, keeping the path and query. Preview and dev URLs use other hostnames and are untouched.
  redirects: async () => [
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'sawmeeracharya.vercel.app' }],
      destination: 'https://sameeracharya.com.np/:path*',
      permanent: true,
    },
  ],
};

export default nextConfig;
