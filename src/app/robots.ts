import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/site';

const DISALLOWED_PATHS = [
  '/api/',
  '/admin/',
  '/getting-started',
  '/gn/getting-started',
  '/sn/getting-started',
  '/ci/getting-started',
  '/ao/',
  '/mz/',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED_PATHS,
      },
      {
        userAgent: [
          'GPTBot',
          'ChatGPT-User',
          'OAI-SearchBot',
          'Google-Extended',
          'ClaudeBot',
          'PerplexityBot',
          'Applebot-Extended',
        ],
        allow: [
          '/',
          '/llms.txt',
          '/llms-full.txt',
          '/ai.txt',
          '/brand.txt',
          '/identity.json',
        ],
        disallow: DISALLOWED_PATHS,
      },
    ],
    host: SITE_URL,
    sitemap: [
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/sitemap-articles.xml`,
      `${SITE_URL}/sitemap-countries.xml`,
      `${SITE_URL}/sitemap-categories.xml`,
      `${SITE_URL}/sitemap-programmatic.xml`,
    ],
  };
}
