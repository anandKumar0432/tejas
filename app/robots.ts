import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/solutions',
          '/industries',
          '/robotics-labs',
          '/robotics-labs/trainers',
          '/robotics-labs/curriculum',
          '/blog',
          '/contact',
        ],
        disallow: ['/api/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
