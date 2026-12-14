import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getMarket } from '@/lib/markets/registry';
import { parseMarketFromPathname } from '@/lib/markets/routing';
import { buildExternalSignupUrl } from '@/lib/external-signup';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isGettingStarted =
    pathname === '/getting-started' ||
    /^\/(gn|sn|ci|ao)\/getting-started\/?$/.test(pathname);

  const marketCode = parseMarketFromPathname(pathname);
  const market = getMarket(marketCode);

  if (isGettingStarted) {
    const destination = buildExternalSignupUrl(market.countryName);
    return NextResponse.redirect(destination);
  }

  const requestHeaders = new Headers(request.headers);
  const activeMarket = market.active && !market.comingSoon ? market.code : 'us';
  const activeLang = activeMarket === 'us' ? 'en' : market.language;

  requestHeaders.set('x-zyvo-market', activeMarket);
  requestHeaders.set('x-zyvo-lang', activeLang);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|images|favicon|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp|txt|json|xml|webmanifest)$).*)',
  ],
};
