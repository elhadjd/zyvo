import { notFound } from 'next/navigation';
import { getProgrammaticPage } from '@/lib/ai/seo-engine/programmatic-pages';
import { PROGRAMMATIC_INDUSTRIES } from '@/lib/ai/seo-engine/types';
import { runMigrations } from '@/lib/ai/db/migrate';
import type { ProgrammaticPageRow } from '@/lib/ai/db/schema';
import type { SupportedCountry } from '@/lib/ai/types';
import type { MarketCode } from '@/lib/markets/types';
import { getMarket } from '@/lib/markets/registry';
import { getMarketLocalCities } from '@/data/markets/local-cities';
import { buildLocalErpPage } from '@/data/markets/local-erp-pages';
import MarketProgrammaticPage from '@/views/markets/MarketProgrammaticPage';

interface Props {
  countryCode: SupportedCountry;
  industry: string;
}

function buildFallbackProgrammaticRow(
  marketCode: MarketCode,
  industry: string
): {
  row: ProgrammaticPageRow;
  heroModuleSlug: string;
  recommendedModules: string[];
  cities: { slug: string; name: string }[];
} | null {
  const indDef = PROGRAMMATIC_INDUSTRIES.find((i) => i.slug === industry);
  if (!indDef) return null;

  const market = getMarket(marketCode);
  const cities = getMarketLocalCities(marketCode);
  const capitalCity = cities[0];
  const baseLocal = capitalCity ? buildLocalErpPage(marketCode, industry, capitalCity.slug) : null;
  if (!baseLocal) return null;

  const inCountry =
    marketCode === 'sn'
      ? 'au Sénégal'
      : marketCode === 'ci'
        ? "en Côte d'Ivoire"
        : 'en Guinée';

  const cityList = cities.map((c) => c.name).join(', ');
  const now = new Date().toISOString();

  const row: ProgrammaticPageRow = {
    id: 0,
    slug: industry,
    country: marketCode,
    industry,
    language: market.language,
    title: `ERP ${indDef.labels.fr} — ${market.countryNameLocal}`,
    metaTitle: `Logiciel ERP & Caisse POS ${indDef.labels.fr} ${inCountry} | ZYVO`,
    metaDescription: `Solution cloud ZYVO ERP pour ${indDef.labels.fr.toLowerCase()} ${inCountry} (${cityList}) : caisse POS, stock multi-sites, Mobile Money, WhatsApp CRM et TVA 18% SYSCOHADA.`,
    headline: `Logiciel ERP & Caisse POS pour ${indDef.labels.fr} ${inCountry}`,
    content: [
      `ZYVO accompagne les ${indDef.labels.fr.toLowerCase()} ${inCountry} — de ${capitalCity.name} jusqu'aux pôles régionaux (${cityList}) — avec une plateforme ERP cloud tout-en-un réunissant 22 modules métier connectés en temps réel.`,
      ...baseLocal.content.slice(1),
    ],
    faq: baseLocal.faq,
    cta: `Digitalisez votre activité (${indDef.labels.fr.toLowerCase()}) ${inCountry} dès aujourd'hui — essai gratuit 7 jours sans carte bancaire internationale.`,
    keywords: baseLocal.keywords,
    schemaData: null,
    status: 'published',
    createdAt: now,
    updatedAt: now,
    publishedAt: now,
  };

  return {
    row,
    heroModuleSlug: baseLocal.heroModuleSlug,
    recommendedModules: baseLocal.recommendedModules,
    cities: cities.map((c) => ({ slug: c.slug, name: c.name })),
  };
}

export default function ProgrammaticPageServer({ countryCode, industry }: Props) {
  const indDef = PROGRAMMATIC_INDUSTRIES.find((i) => i.slug === industry);
  if (!indDef || !['gn', 'sn', 'ci'].includes(countryCode)) {
    notFound();
  }

  const marketCode = countryCode as MarketCode;
  runMigrations();
  const dbPage = getProgrammaticPage(countryCode, industry);
  const fallback = buildFallbackProgrammaticRow(marketCode, industry);

  if ((!dbPage || dbPage.status !== 'published') && !fallback) {
    notFound();
  }

  const activePage = dbPage && dbPage.status === 'published' ? dbPage : fallback!.row;

  return (
    <MarketProgrammaticPage
      page={activePage}
      countryCode={countryCode}
      heroModuleSlug={fallback?.heroModuleSlug}
      recommendedModules={fallback?.recommendedModules}
      cities={fallback?.cities}
    />
  );
}
