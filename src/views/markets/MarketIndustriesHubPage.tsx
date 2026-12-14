'use client';

import { useMarket } from '@/contexts/market-context';
import MarketBreadcrumbs, { useMarketPageSeo } from '@/components/markets/MarketBreadcrumbs';
import LocalizedLink from '@/components/markets/LocalizedLink';
import MarketCTA from '@/components/markets/MarketCTA';
import ProductScreenshot from '@/components/modules/ProductScreenshot';
import { getModuleImages } from '@/data/module-images';
import { getMarketLocalCities } from '@/data/markets/local-cities';
import { PROGRAMMATIC_INDUSTRIES } from '@/lib/ai/seo-engine/types';
import type { MarketModuleSlug } from '@/data/markets/market-modules';
import { ArrowRight, Building2, MapPin } from 'lucide-react';

const INDUSTRY_MODULE_MAP: Record<string, MarketModuleSlug> = {
  retail: 'point-of-sale',
  restaurants: 'restaurant-pos',
  salons: 'customer-queue-management',
  pharmacies: 'inventory-management',
  logistics: 'logistics',
  services: 'invoicing',
};

const PROGRAMMATIC_LABELS_FR: Record<string, string> = {
  restaurants: 'Restaurants & Maquis',
  pharmacies: 'Pharmacies & Officines',
  'retail-stores': 'Boutiques & Commerces',
  salons: 'Salons de Coiffure & Beauté',
  clinics: 'Cliniques & Cabinets Médicaux',
  supermarkets: 'Supermarchés & Superettes',
};

export default function MarketIndustriesHubPage() {
  const { market, marketCode } = useMarket();
  const pageSeo = useMarketPageSeo();
  const cities = getMarketLocalCities(marketCode);

  return (
    <>
      <MarketBreadcrumbs />
      <section className="pt-8 pb-14 lg:pt-12 bg-brand-surface dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary dark:text-brand-accent mb-3">
            Solutions par Secteur · {market.flag} {market.countryNameLocal}
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {pageSeo?.h1 ?? `Logiciel ERP adapté à chaque métier en ${market.countryNameLocal}`}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Boutiques, restaurants & maquis, salons de coiffure, pharmacies, transporteurs et sociétés de services B2B : ZYVO adapte sa caisse, son stock, sa facturation {market.currencySymbol} et ses outils WhatsApp/IA aux réalités de votre secteur.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="flex items-center gap-2.5 mb-8">
            <Building2 className="w-6 h-6 text-brand-primary dark:text-brand-accent" />
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Nos 6 filières métiers principales
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {market.industries.map((ind) => {
              const modSlug = INDUSTRY_MODULE_MAP[ind.id] ?? 'point-of-sale';
              const images = getModuleImages(modSlug);
              return (
                <LocalizedLink
                  key={ind.id}
                  href={ind.href}
                  className="group flex flex-col rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:border-brand-primary hover:shadow-xl transition-all bg-gray-50/60 dark:bg-gray-800/40"
                >
                  <div className="p-3 pb-0">
                    <ProductScreenshot src={images.hero} alt={images.alt} variant="compact" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-brand-primary transition-colors">
                      {ind.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-5 flex-1 leading-relaxed">
                      {ind.description}
                    </p>
                    <span className="inline-flex items-center text-sm font-semibold text-brand-primary dark:text-brand-accent">
                      Voir le guide métier
                      <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </LocalizedLink>
              );
            })}
          </div>
        </div>
      </section>

      {cities.length > 0 && (
        <section className="py-16 bg-brand-surface dark:bg-gray-800/50">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <div className="max-w-3xl mb-10">
              <div className="flex items-center gap-2 text-brand-primary dark:text-brand-accent font-semibold text-sm mb-2">
                <MapPin className="w-4 h-4" />
                <span>Déploiement régional · {market.countryNameLocal}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
                Guides ERP par ville et par activité
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Consultez nos ressources dédiées aux commerçants et dirigeants dans chaque pôle économique de {market.countryNameLocal}.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROGRAMMATIC_INDUSTRIES.map((prog) => (
                <div
                  key={prog.slug}
                  className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700"
                >
                  <LocalizedLink
                    href={`/erp/${prog.slug}`}
                    className="text-lg font-bold text-gray-900 dark:text-white hover:text-brand-primary transition-colors block mb-3"
                  >
                    ERP {PROGRAMMATIC_LABELS_FR[prog.slug] ?? prog.slug} →
                  </LocalizedLink>
                  <div className="flex flex-wrap gap-2">
                    {cities.map((city) => (
                      <LocalizedLink
                        key={`${prog.slug}-${city.slug}`}
                        href={`/erp/${prog.slug}/${city.slug}`}
                        className="text-xs font-medium px-3 py-1.5 rounded-lg bg-brand-surface dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-brand-primary hover:text-white transition-colors"
                      >
                        {city.name}
                      </LocalizedLink>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <MarketCTA />
    </>
  );
}
