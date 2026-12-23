import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Tejas Fort Tech',
    short_name: 'Tejas Fort',
    description:
      'Business software, AI automation, custom website engineering, and school AI & robotics labs by Tejas Fort Tech.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#c6410e',
    icons: [
      {
        src: '/icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/assets/tejas-emblem.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
