import { eq, inArray } from 'drizzle-orm';
import { SITE_URL } from '@/data/site';
import { blogPosts as usBlogPosts } from '@/data/blog';
import { getDb } from '../db';
import {
  contentArticles,
  programmaticPages,
  seoSitemapEntries,
} from '../db/schema';
import type { SupportedCountry } from '../types';
import { getMarketBlogPosts } from '@/data/markets/blog';
import { MARKET_SOLUTION_SLUGS } from '@/data/markets/market-modules';
import type { MarketCode } from '@/lib/markets/types';
import { getAllPublishedDbSlugs } from '../blog-repository';
import { getAllLocalErpParams } from '@/data/markets/local-erp-pages';
import { PROGRAMMATIC_INDUSTRIES, type SitemapType } from './types';

export const ACTIVE_SITEMAP_COUNTRIES: SupportedCountry[] = ['gn', 'sn', 'ci'];
const INACTIVE_COUNTRIES = ['ao', 'mz'];

function now(): string {
  return new Date().toISOString();
}

export interface SitemapUrl {
  url: string;
  lastmod: string;
  changefreq: string;
  priority: number;
}

function isCleanActiveSitemapUrl(url: string): boolean {
  if (url.includes('/getting-started')) return false;
  if (url.includes('/ao/') || url.endsWith('/ao')) return false;
  if (url.includes('/mz/') || url.endsWith('/mz')) return false;
  if (url.includes('?')) return false;
  return true;
}

function purgeInactiveSitemapEntries(): void {
  const db = getDb();
  db.delete(seoSitemapEntries)
    .where(inArray(seoSitemapEntries.country, INACTIVE_COUNTRIES))
    .run();
}

function upsertSitemapEntry(
  url: string,
  type: SitemapType,
  country: string | null,
  priority: number,
  changeFreq: string
): void {
  if (!isCleanActiveSitemapUrl(url)) return;
  const db = getDb();
  const timestamp = now();
  const existing = db.select().from(seoSitemapEntries).where(eq(seoSitemapEntries.url, url)).get();

  if (existing) {
    db.update(seoSitemapEntries)
      .set({ lastmod: timestamp, priority, changeFreq })
      .where(eq(seoSitemapEntries.url, url))
      .run();
  } else {
    db.insert(seoSitemapEntries)
      .values({
        url,
        type,
        country,
        priority,
        changeFreq,
        lastmod: timestamp,
        createdAt: timestamp,
      })
      .run();
  }
}

export function syncUsArticleSitemap(): number {
  let count = 0;
  for (const post of usBlogPosts) {
    const url = `${SITE_URL}/blog/${post.slug}`;
    upsertSitemapEntry(url, 'articles', 'us', 0.85, 'weekly');
    count++;
  }
  return count;
}

export function syncArticleSitemap(countryCode: SupportedCountry): number {
  if (!ACTIVE_SITEMAP_COUNTRIES.includes(countryCode)) return 0;
  const db = getDb();
  const articles = db
    .select()
    .from(contentArticles)
    .where(eq(contentArticles.countryCode, countryCode))
    .all()
    .filter((a) => a.status === 'published');

  let count = 0;

  for (const article of articles) {
    const url = `${SITE_URL}/${countryCode}/blog/${article.slug}`;
    upsertSitemapEntry(url, 'articles', countryCode, 0.8, 'weekly');
    count++;
  }

  const staticPosts = getMarketBlogPosts(countryCode as MarketCode);
  const seenSlugs = new Set(articles.map((a) => a.slug));

  for (const post of staticPosts) {
    if (seenSlugs.has(post.slug)) continue;
    const url = `${SITE_URL}/${countryCode}/blog/${post.slug}`;
    upsertSitemapEntry(url, 'articles', countryCode, 0.8, 'weekly');
    count++;
  }

  return count;
}

export function syncProgrammaticSitemap(countryCode: SupportedCountry): number {
  if (!ACTIVE_SITEMAP_COUNTRIES.includes(countryCode)) return 0;
  const db = getDb();
  const pages = db
    .select()
    .from(programmaticPages)
    .where(eq(programmaticPages.country, countryCode))
    .all()
    .filter((p) => p.status === 'published');

  const seenIndustryUrls = new Set<string>();
  let count = 0;

  for (const page of pages) {
    const url = `${SITE_URL}/${countryCode}/erp/${page.slug}`;
    seenIndustryUrls.add(url);
    upsertSitemapEntry(url, 'programmatic', countryCode, 0.85, 'monthly');
    count++;
  }

  for (const ind of PROGRAMMATIC_INDUSTRIES) {
    const url = `${SITE_URL}/${countryCode}/erp/${ind.slug}`;
    if (!seenIndustryUrls.has(url)) {
      upsertSitemapEntry(url, 'programmatic', countryCode, 0.85, 'monthly');
      count++;
    }
  }

  return count;
}

export function syncLocalErpSitemap(countryCode: SupportedCountry): number {
  if (!ACTIVE_SITEMAP_COUNTRIES.includes(countryCode)) return 0;

  const params = getAllLocalErpParams(countryCode as MarketCode);
  for (const { industry, city } of params) {
    const url = `${SITE_URL}/${countryCode}/erp/${industry}/${city}`;
    upsertSitemapEntry(url, 'local_erp', countryCode, 0.85, 'monthly');
  }

  return params.length;
}

export function syncCountrySitemap(): number {
  const paths = [
    '',
    '/solutions',
    '/industries',
    '/features',
    '/pricing',
    '/blog',
    '/outils',
    '/partnerships',
    '/services',
    '/demo',
    '/contact',
    '/faq',
    '/about',
    ...MARKET_SOLUTION_SLUGS.map((slug) => `/solutions/${slug}`),
  ];

  let count = 0;
  for (const country of ACTIVE_SITEMAP_COUNTRIES) {
    for (const path of paths) {
      const url = `${SITE_URL}/${country}${path}`;
      const priority = path === '' ? 0.95 : path.startsWith('/solutions/') ? 0.9 : 0.82;
      upsertSitemapEntry(url, 'countries', country, priority, 'weekly');
      count++;
    }
  }
  return count;
}

export function syncAllSitemaps(): {
  articles: number;
  programmatic: number;
  localErp: number;
  countries: number;
} {
  purgeInactiveSitemapEntries();

  let articles = syncUsArticleSitemap();
  let programmatic = 0;
  let localErp = 0;

  for (const country of ACTIVE_SITEMAP_COUNTRIES) {
    articles += syncArticleSitemap(country);
    programmatic += syncProgrammaticSitemap(country);
    localErp += syncLocalErpSitemap(country);
  }

  const countriesCount = syncCountrySitemap();
  return { articles, programmatic, localErp, countries: countriesCount };
}

export function getSitemapEntries(type?: SitemapType): SitemapUrl[] {
  const db = getDb();
  const entries = type
    ? db.select().from(seoSitemapEntries).where(eq(seoSitemapEntries.type, type)).all()
    : db.select().from(seoSitemapEntries).all();

  return entries
    .filter((e) => isCleanActiveSitemapUrl(e.url))
    .map((e) => ({
      url: e.url,
      lastmod: e.lastmod,
      changefreq: e.changeFreq,
      priority: e.priority,
    }));
}

export function buildSitemapXml(urls: SitemapUrl[]): string {
  const deduped: SitemapUrl[] = [];
  const seen = new Set<string>();
  for (const u of urls) {
    if (!isCleanActiveSitemapUrl(u.url) || seen.has(u.url)) continue;
    seen.add(u.url);
    deduped.push(u);
  }

  const items = deduped
    .map(
      (u) => `  <url>
    <loc>${u.url}</loc>
    <lastmod>${u.lastmod.split('T')[0]}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority.toFixed(1)}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</urlset>`;
}

export function buildSitemapIndexXml(sitemaps: { loc: string; lastmod: string }[]): string {
  const items = sitemaps
    .map(
      (s) => `  <sitemap>
    <loc>${s.loc}</loc>
    <lastmod>${s.lastmod.split('T')[0]}</lastmod>
  </sitemap>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items}
</sitemapindex>`;
}

export function getPublishedArticleUrls(countryCode: SupportedCountry): string[] {
  if (!ACTIVE_SITEMAP_COUNTRIES.includes(countryCode)) return [];
  const dbSlugs = getAllPublishedDbSlugs(countryCode);
  const staticPosts = getMarketBlogPosts(countryCode as MarketCode);
  const seen = new Set(dbSlugs);
  const allSlugs = [...dbSlugs];

  for (const post of staticPosts) {
    if (!seen.has(post.slug)) {
      seen.add(post.slug);
      allSlugs.push(post.slug);
    }
  }

  return allSlugs.map((slug) => `${SITE_URL}/${countryCode}/blog/${slug}`);
}

export function buildFallbackArticleSitemapEntries(): SitemapUrl[] {
  const countries: MarketCode[] = ['gn', 'sn', 'ci'];
  const timestamp = now();
  const entries: SitemapUrl[] = [];

  for (const post of usBlogPosts) {
    entries.push({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastmod: post.date || timestamp,
      changefreq: 'weekly',
      priority: 0.85,
    });
  }

  for (const country of countries) {
    const dbSlugs = getAllPublishedDbSlugs(country);
    const staticPosts = getMarketBlogPosts(country);
    const seen = new Set<string>();

    for (const slug of dbSlugs) {
      if (seen.has(slug)) continue;
      seen.add(slug);
      entries.push({
        url: `${SITE_URL}/${country}/blog/${slug}`,
        lastmod: timestamp,
        changefreq: 'weekly',
        priority: 0.8,
      });
    }

    for (const post of staticPosts) {
      if (seen.has(post.slug)) continue;
      seen.add(post.slug);
      entries.push({
        url: `${SITE_URL}/${country}/blog/${post.slug}`,
        lastmod: post.date,
        changefreq: 'weekly',
        priority: 0.8,
      });
    }
  }

  return entries;
}

export function buildFallbackCountrySitemapEntries(): SitemapUrl[] {
  const timestamp = now();
  const paths = [
    '',
    '/solutions',
    '/industries',
    '/features',
    '/pricing',
    '/blog',
    '/outils',
    '/partnerships',
    '/services',
    '/demo',
    '/contact',
    '/faq',
    '/about',
    ...MARKET_SOLUTION_SLUGS.map((slug) => `/solutions/${slug}`),
  ];

  const entries: SitemapUrl[] = [];
  for (const country of ACTIVE_SITEMAP_COUNTRIES) {
    for (const path of paths) {
      entries.push({
        url: `${SITE_URL}/${country}${path}`,
        lastmod: timestamp,
        changefreq: 'weekly',
        priority: path === '' ? 0.95 : path.startsWith('/solutions/') ? 0.9 : 0.82,
      });
    }
  }
  return entries;
}

export function buildFallbackProgrammaticSitemapEntries(): SitemapUrl[] {
  const timestamp = now();
  const entries: SitemapUrl[] = [];

  for (const country of ['gn', 'sn', 'ci'] as MarketCode[]) {
    for (const ind of PROGRAMMATIC_INDUSTRIES) {
      entries.push({
        url: `${SITE_URL}/${country}/erp/${ind.slug}`,
        lastmod: timestamp,
        changefreq: 'monthly',
        priority: 0.85,
      });
    }
    for (const { industry, city } of getAllLocalErpParams(country)) {
      entries.push({
        url: `${SITE_URL}/${country}/erp/${industry}/${city}`,
        lastmod: timestamp,
        changefreq: 'monthly',
        priority: 0.85,
      });
    }
  }

  return entries;
}
