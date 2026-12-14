import { NextResponse } from 'next/server';
import {
  buildSitemapXml,
  getSitemapEntries,
  syncAllSitemaps,
  buildFallbackProgrammaticSitemapEntries,
} from '@/lib/ai/seo-engine';
import { runMigrations } from '@/lib/ai/db/migrate';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  runMigrations();
  syncAllSitemaps();
  const programmaticEntries = getSitemapEntries('programmatic');
  const localErpEntries = getSitemapEntries('local_erp');
  const fallbackEntries = buildFallbackProgrammaticSitemapEntries();
  const xml = buildSitemapXml([...fallbackEntries, ...programmaticEntries, ...localErpEntries]);
  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
