import { NextResponse } from 'next/server';
import { getMarket, isValidMarketCode } from '@/lib/markets/registry';
import type { MarketCode } from '@/lib/markets/types';
import { getMergedMarketBlogPosts } from '@/lib/markets/blog-server';
import { SITE_NAME, SITE_URL } from '@/data/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ country: string }> }
) {
  const { country } = await context.params;
  if (!isValidMarketCode(country) || country === 'us') {
    return new NextResponse('Not Found', { status: 404 });
  }

  const marketCode = country as MarketCode;
  const market = getMarket(marketCode);
  if (!market.active || market.comingSoon) {
    return new NextResponse('Not Found', { status: 404 });
  }

  const posts = getMergedMarketBlogPosts(marketCode);
  const items = posts
    .slice(0, 50)
    .map((post) => {
      const link = `${SITE_URL}/${marketCode}/blog/${post.slug}`;
      const pubDate = new Date(post.date).toUTCString();
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escapeXml(post.excerpt)}</description>
      <category>${escapeXml(post.category)}</category>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`Blog ${SITE_NAME} ${market.countryNameLocal} — ERP, Caisse POS, Fiscalité & Croissance PME`)}</title>
    <link>${SITE_URL}/${marketCode}/blog</link>
    <description>${escapeXml(market.description)}</description>
    <language>${market.hreflang.toLowerCase()}</language>
    <atom:link href="${SITE_URL}/${marketCode}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
