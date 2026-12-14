import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/site';
import { blogPosts } from '@/data/blog';
import { developmentServices } from '@/data/development-services';
import { industries } from '@/data/industries';
import { industryLandings } from '@/data/industry-landings';
import { solutions } from '@/data/solutions';
import { getMarketStaticParams } from '@/lib/markets/pages';
import { getMarket } from '@/lib/markets/registry';
import { getTaxConfig } from '@/data/tax-calculators/config';
import { getCodeConfig } from '@/data/code-generators/config';
import { getInvoiceConfig } from '@/data/invoice-generator/config';
import { getTemplateLibraryConfig } from '@/data/invoice-templates/config';
import { PARTNERSHIP_PROGRAM_SLUGS } from '@/data/partnerships/programs';
import type { MarketCode } from '@/lib/markets/types';

const staticPaths = [
  '/',
  '/features',
  '/pricing',
  '/security',
  '/demo',
  '/faq',
  '/development-services',
  '/about',
  '/contact',
  '/solutions',
  '/industries',
  '/blog',
  '/integrations',
  '/help-center',
  '/privacy-policy',
  '/terms-of-service',
  '/refund-policy',
  '/cookie-policy',
  '/partnerships',
  '/tools',
  ...getTaxConfig('us').content.calculators.map((c) => `/tools/${c.slug}`),
  ...getCodeConfig('us').content.generators.map((g) => `/tools/${g.slug}`),
  `/tools/${getInvoiceConfig('us').slug}`,
  `/tools/${getTemplateLibraryConfig('us').slug}`,
  ...PARTNERSHIP_PROGRAM_SLUGS.map((p) => `/partnerships/${p}`),
  ...developmentServices.map((s) => s.path),
  ...industryLandings.map((l) => l.path),
  ...solutions.map((s) => `/solutions/${s.slug}`),
  ...industries.map((i) => `/industries/${i.slug}`),
  ...blogPosts.map((p) => `/blog/${p.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const seenUrls = new Set<string>();
  const allEntries: MetadataRoute.Sitemap = [];

  for (const path of staticPaths) {
    const url = `${SITE_URL}${path === '/' ? '' : path}`;
    if (seenUrls.has(url)) continue;
    seenUrls.add(url);
    allEntries.push({
      url,
      lastModified,
      changeFrequency: path === '/' || path === '/blog' ? 'weekly' : 'monthly',
      priority:
        path === '/'
          ? 1
          : path.startsWith('/solutions') || path.startsWith('/development')
            ? 0.9
            : path.startsWith('/blog/')
              ? 0.8
              : 0.75,
    });
  }

  const activeMarkets: MarketCode[] = ['gn', 'sn', 'ci'];

  for (const code of activeMarkets) {
    const market = getMarket(code);
    const params = getMarketStaticParams(code);

    for (const { slug } of params) {
      if (slug.length === 1 && slug[0] === 'getting-started') continue;
      const path = slug.length > 0 ? `${market.routePrefix}/${slug.join('/')}` : market.routePrefix;
      const url = `${SITE_URL}${path}`;
      if (seenUrls.has(url)) continue;
      seenUrls.add(url);

      const isHome = slug.length === 0;
      const isSolution = slug[0] === 'solutions';
      const isErp = slug[0] === 'erp';

      allEntries.push({
        url,
        lastModified,
        changeFrequency: isHome || slug[0] === 'blog' ? 'weekly' : 'monthly',
        priority: isHome ? 0.95 : isSolution ? 0.9 : isErp ? 0.85 : 0.8,
      });
    }
  }

  return allEntries;
}
