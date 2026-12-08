import type { MetadataRoute } from 'next';

// Web app manifest: name and icons for "Add to Home Screen" and for browsers that read it.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Sameer Acharya, product designer',
    short_name: 'Sameer Acharya',
    description: 'Portfolio of Sameer Acharya, product designer in Kathmandu.',
    start_url: '/',
    display: 'browser',
    background_color: '#121110',
    theme_color: '#121110',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
