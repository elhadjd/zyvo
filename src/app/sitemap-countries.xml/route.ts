import { NextResponse } from 'next/server';
import {
  buildSitemapXml,
  getSitemapEntries,
  syncAllSitemaps,
  buildFallbackCountrySitemapEntries,
} from '@/lib/ai/seo-engine';
import { runMigrations } from '@/lib/ai/db/migrate';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  runMigrations();
  syncAllSitemaps();
  const dbEntries = getSitemapEntries('countries');
  const fallbackEntries = buildFallbackCountrySitemapEntries();
  const xml = buildSitemapXml([...fallbackEntries, ...dbEntries]);
  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
