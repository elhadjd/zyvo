import { NextResponse } from 'next/server';
import {
  buildSitemapXml,
  getSitemapEntries,
  syncAllSitemaps,
  buildFallbackArticleSitemapEntries,
} from '@/lib/ai/seo-engine';
import { runMigrations } from '@/lib/ai/db/migrate';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  runMigrations();
  syncAllSitemaps();
  const dbEntries = getSitemapEntries('articles');
  const fallbackEntries = buildFallbackArticleSitemapEntries();
  const xml = buildSitemapXml([...fallbackEntries, ...dbEntries]);
  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
