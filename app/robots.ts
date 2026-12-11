import type { MetadataRoute } from 'next';
import { siteUrl } from './data/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/dashboard', '/analytics', '/appointments', '/meetings', '/settings', '/ai', '/api/'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
