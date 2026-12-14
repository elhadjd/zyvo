import type { MarketCode, MarketConfig } from '@/lib/markets/types';
import { SITE_URL } from '@/data/site';
import { gnMarket } from '@/data/markets/gn';
import { snMarket } from '@/data/markets/sn';
import { ciMarket } from '@/data/markets/ci';
import { usMarket } from '@/data/markets/us';
import { MARKET_SOLUTION_SLUGS } from '@/data/markets/market-modules';
import { PARTNERSHIP_PROGRAM_SLUGS } from '@/data/partnerships/programs';

export const MARKET_CODES: MarketCode[] = ['us', 'gn', 'sn', 'ci', 'ao'];

const markets: Record<MarketCode, MarketConfig> = {
  us: usMarket,
  gn: gnMarket,
  sn: snMarket,
  ci: ciMarket,
  ao: {
    ...gnMarket,
    code: 'ao',
    countryName: 'Angola',
    countryNameLocal: 'Angola',
    flag: '🇦🇴',
    locale: 'pt_AO',
    hreflang: 'pt-AO',
    language: 'pt',
    languageLabel: 'Português',
    routePrefix: '/ao',
    active: false,
    comingSoon: true,
    contact: {
      ...gnMarket.contact,
      phone: '+244 923 000 000',
      address: { street: 'Luanda', city: 'Luanda', country: 'AO' },
    },
    signup: {
      language: 'pt',
      country: { id: 6, name: 'Angola', code: 'ao' },
      currency: { code: 'AOA', currency: 'Angolan Kwanza', digits: 2, number: 973 },
    },
    pages: {},
    navigation: [],
  },
};

export function getMarket(code: MarketCode = 'us'): MarketConfig {
  return markets[code] ?? markets.us;
}

export function isValidMarketCode(code: string): code is MarketCode {
  return MARKET_CODES.includes(code as MarketCode);
}

export function getActiveMarkets(): MarketConfig[] {
  return MARKET_CODES.map((code) => markets[code]).filter((m) => m.active && !m.comingSoon);
}

export function getRoutableMarkets(): MarketConfig[] {
  return MARKET_CODES.map((code) => markets[code]).filter(
    (m) => m.active && !m.comingSoon && m.routePrefix && m.code !== 'us'
  );
}

/**
 * Bidirectional route mapping between US English root paths and Francophone market paths
 * (stripped of the `/gn`, `/sn`, `/ci` prefix).
 */
const US_TO_FR_PATH_PAIRS: Array<[string, string]> = [
  ['/', '/'],
  ['/features', '/features'],
  ['/pricing', '/pricing'],
  ['/about', '/about'],
  ['/contact', '/contact'],
  ['/faq', '/faq'],
  ['/demo', '/demo'],
  ['/solutions', '/solutions'],
  ['/industries', '/industries'],
  ['/industries/retail', '/industries/retail'],
  ['/blog', '/blog'],
  ['/partnerships', '/partnerships'],
  ...PARTNERSHIP_PROGRAM_SLUGS.map((p): [string, string] => [`/partnerships/${p}`, `/partnerships/${p}`]),
  ...MARKET_SOLUTION_SLUGS.map((s): [string, string] => [`/solutions/${s}`, `/solutions/${s}`]),
  // Translated tool & agency service routes
  ['/tools', '/outils'],
  ['/tools/qr-code-generator', '/outils/generateur-qr-code'],
  ['/tools/barcode-generator', '/outils/generateur-code-barres'],
  ['/tools/free-invoice-generator', '/outils/facture-gratuite'],
  ['/tools/invoice-receipt-templates', '/outils/modeles-facture-recu'],
  ['/tools/sales-tax-calculator', '/outils/calculateur-tva'],
  ['/tools/income-tax-calculator', '/outils/calculateur-impot-revenu'],
  ['/tools/corporate-tax-calculator', '/outils/calculateur-impot-societes'],
  ['/tools/paycheck-calculator', '/outils/calculateur-salaire-net'],
  ['/development-services', '/services'],
  ['/custom-website-development', '/services/custom-website-development'],
  ['/custom-software-development', '/services/custom-software-development'],
  ['/website-maintenance-services', '/services/website-maintenance-services'],
  // Industry landing cross-equivalents
  ['/restaurant-pos-system', '/industries/restaurants'],
  ['/salon-management-software', '/industries/salons'],
  ['/pharmacy-management-software', '/industries/pharmacies'],
];

const US_TO_FR_MAP = new Map<string, string>(US_TO_FR_PATH_PAIRS);
const FR_TO_US_MAP = new Map<string, string>(US_TO_FR_PATH_PAIRS.map(([us, fr]) => [fr, us]));

const FR_SHARED_ONLY_PATHS = new Set<string>([
  '/industries/logistics',
  '/industries/services',
  '/erp/restaurants',
  '/erp/pharmacies',
  '/erp/retail-stores',
  '/erp/salons',
  '/erp/clinics',
  '/erp/supermarkets',
]);

function normalizeCleanPath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const withSlash = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  return withSlash.length > 1 ? withSlash.replace(/\/+$/, '') : '/';
}

/**
 * Returns valid, 100% reciprocal absolute hreflang URLs (+ x-default) for a given page.
 * Never emits 404 URLs for country-exclusive pages (such as city pages or US legal pages).
 */
export function getMarketAlternates(
  pathWithoutCountryPrefix: string,
  sourceMarket: MarketCode = 'us'
): Record<string, string> {
  const clean = normalizeCleanPath(pathWithoutCountryPrefix);
  const routable = getRoutableMarkets();

  if (sourceMarket === 'us') {
    const frEquivalent = US_TO_FR_MAP.get(clean);
    const usUrl = `${SITE_URL}${clean === '/' ? '' : clean}`;
    if (!frEquivalent) {
      return {
        'en-US': usUrl,
        'x-default': usUrl,
      };
    }

    const alternates: Record<string, string> = {
      'en-US': usUrl,
      'x-default': usUrl,
    };
    for (const market of routable) {
      alternates[market.hreflang] =
        frEquivalent === '/'
          ? `${SITE_URL}${market.routePrefix}`
          : `${SITE_URL}${market.routePrefix}${frEquivalent}`;
    }
    return alternates;
  }

  // Source is a Francophone market (gn | sn | ci)
  const usEquivalent = FR_TO_US_MAP.get(clean);
  if (usEquivalent) {
    const usUrl = `${SITE_URL}${usEquivalent === '/' ? '' : usEquivalent}`;
    const alternates: Record<string, string> = {
      'en-US': usUrl,
      'x-default': usUrl,
    };
    for (const market of routable) {
      alternates[market.hreflang] =
        clean === '/'
          ? `${SITE_URL}${market.routePrefix}`
          : `${SITE_URL}${market.routePrefix}${clean}`;
    }
    return alternates;
  }

  // Shared across gn/sn/ci (e.g. /erp/restaurants or /industries/logistics) without direct US counterpart
  if (FR_SHARED_ONLY_PATHS.has(clean)) {
    const alternates: Record<string, string> = {};
    for (const market of routable) {
      alternates[market.hreflang] = `${SITE_URL}${market.routePrefix}${clean}`;
    }
    const sourceCfg = getMarket(sourceMarket);
    alternates['x-default'] = `${SITE_URL}${sourceCfg.routePrefix}${clean}`;
    return alternates;
  }

  // Country-exclusive page (e.g. /gn/erp/restaurants/conakry or /gn/blog/...)
  const sourceCfg = getMarket(sourceMarket);
  const selfUrl =
    clean === '/'
      ? `${SITE_URL}${sourceCfg.routePrefix}`
      : `${SITE_URL}${sourceCfg.routePrefix}${clean}`;
  return {
    [sourceCfg.hreflang]: selfUrl,
    'x-default': selfUrl,
  };
}

/**
 * Safe navigation resolver used by CountrySwitcher so switching countries never hits a 404.
 */
export function resolveCountrySwitchHref(
  currentMarket: MarketCode,
  targetMarket: MarketCode,
  strippedPath: string
): string {
  const clean = normalizeCleanPath(strippedPath);

  if (targetMarket === 'us') {
    if (currentMarket === 'us') return clean;
    const mapped = FR_TO_US_MAP.get(clean);
    if (mapped) return mapped;
    if (clean.startsWith('/erp/') || clean.startsWith('/industries/')) return '/industries';
    if (clean.startsWith('/blog/')) return '/blog';
    if (clean.startsWith('/outils/')) return '/tools';
    return '/';
  }

  const prefix = getMarket(targetMarket).routePrefix ?? `/${targetMarket}`;

  if (currentMarket === 'us') {
    const mapped = US_TO_FR_MAP.get(clean);
    if (mapped) return mapped === '/' ? prefix : `${prefix}${mapped}`;
    if (clean.startsWith('/industries/')) return `${prefix}/industries`;
    if (clean.startsWith('/blog/')) return `${prefix}/blog`;
    if (clean.startsWith('/tools/')) return `${prefix}/outils`;
    return prefix;
  }

  // Switching between two Francophone markets (e.g. gn -> sn)
  if (FR_TO_US_MAP.has(clean) || FR_SHARED_ONLY_PATHS.has(clean)) {
    return clean === '/' ? prefix : `${prefix}${clean}`;
  }
  // City-specific /erp/:industry/:city -> fall back to /:target/erp/:industry
  const erpMatch = clean.match(/^\/erp\/([^/]+)\/[^/]+$/);
  if (erpMatch) {
    return `${prefix}/erp/${erpMatch[1]}`;
  }
  if (clean.startsWith('/blog/')) {
    return `${prefix}/blog`;
  }
  return prefix;
}
