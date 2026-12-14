import { NextResponse } from 'next/server';
import { SITE_URL } from '@/data/site';
import { buildSitemapXml } from '@/lib/ai/seo-engine';
import { solutions } from '@/data/solutions';
import { industries } from '@/data/industries';
import { MARKET_SOLUTION_SLUGS } from '@/data/markets/market-modules';
import { getMarket } from '@/lib/markets/registry';
import type { MarketCode } from '@/lib/markets/types';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  const timestamp = new Date().toISOString();
  const usCategoryPaths = [
    '/solutions',
    '/industries',
    '/features',
    '/integrations',
    '/tools',
    '/partnerships',
    '/development-services',
    '/blog',
    '/help-center',
    ...solutions.map((s) => `/solutions/${s.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
  ];

  const activeMarkets: MarketCode[] = ['gn', 'sn', 'ci'];
  const marketCategoryPaths = activeMarkets.flatMap((code) => {
    const market = getMarket(code);
    return [
      `/${code}/solutions`,
      `/${code}/industries`,
      `/${code}/features`,
      `/${code}/outils`,
      `/${code}/partnerships`,
      `/${code}/services`,
      `/${code}/blog`,
      ...MARKET_SOLUTION_SLUGS.map((slug) => `/${code}/solutions/${slug}`),
      ...market.industries.map((ind) => `/${code}/industries/${ind.id}`),
    ];
  });

  const urls = [...usCategoryPaths, ...marketCategoryPaths].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastmod: timestamp,
    changefreq: 'weekly',
    priority: path.includes('/solutions/') ? 0.9 : 0.85,
  }));

  const xml = buildSitemapXml(urls);
  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
