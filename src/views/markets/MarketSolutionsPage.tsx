'use client';

import { MarketIndustriesSection } from '@/components/markets/MarketPricingSection';
import MarketCTA from '@/components/markets/MarketCTA';
import LocalizedLink from '@/components/markets/LocalizedLink';
import MarketBreadcrumbs, { useMarketPageSeo } from '@/components/markets/MarketBreadcrumbs';
import ProductScreenshot from '@/components/modules/ProductScreenshot';
import {
  getMarketModuleLabels,
  MODULE_CATEGORY_LABELS,
  type MarketModuleLabel,
} from '@/data/markets/market-modules';
import { getModuleImages } from '@/data/module-images';
import { ArrowRight, Sparkles } from 'lucide-react';

function groupModulesByCategory(modules: MarketModuleLabel[]) {
  const groups = new Map<MarketModuleLabel['category'], MarketModuleLabel[]>();
  for (const mod of modules) {
    const list = groups.get(mod.category) ?? [];
    list.push(mod);
    groups.set(mod.category, list);
  }
  return groups;
}

const CATEGORY_ORDER: MarketModuleLabel['category'][] = [
  'vente',
  'marketing',
  'operations',
  'finance',
  'rh',
  'plateforme',
];

export default function MarketSolutionsPage() {
  const pageSeo = useMarketPageSeo();
  const modules = getMarketModuleLabels();
  const grouped = groupModulesByCategory(modules);

  return (
    <>
      <MarketBreadcrumbs />
      <section className="pt-8 pb-12 lg:pt-12 bg-brand-surface dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary dark:text-brand-accent mb-3">
            22 Modules ERP Unifiés · Captures Réelles
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            {pageSeo?.h1 ?? 'Solutions ERP complètes'}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Caisse POS, Restaurant KDS, WhatsApp Business Hub, Studio IA, Facebook Shopping, CRM 360°, Stock, Facturation TVA, Trésorerie, RH, Téléphonie Cloud, Dropshipping, Marketplace et API REST.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8 space-y-16">
          {CATEGORY_ORDER.map((category) => {
            const items = grouped.get(category);
            if (!items?.length) return null;
            return (
              <div key={category}>
                <div className="flex items-center justify-between mb-6 border-b border-gray-100 dark:border-gray-800 pb-3">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {MODULE_CATEGORY_LABELS[category]}
                  </h2>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                    {items.length} modules
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((mod) => {
                    const images = getModuleImages(mod.slug);
                    return (
                      <LocalizedLink
                        key={mod.slug}
                        href={`/solutions/${mod.slug}`}
                        className="group flex flex-col rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:border-brand-primary/40 dark:hover:border-brand-accent/40 hover:shadow-xl transition-all bg-brand-surface/20 dark:bg-gray-800/20"
                      >
                        <div className="p-3 pb-0">
                          <ProductScreenshot
                            src={images.hero}
                            alt={images.alt}
                            variant="compact"
                          />
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors">
                              {mod.title}
                            </h3>
                            {mod.isNew && (
                              <span className="inline-flex items-center gap-1 shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
                                <Sparkles className="w-3 h-3" /> Nouveau
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 flex-1 leading-relaxed">
                            {mod.shortDescription}
                          </p>
                          <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-primary dark:text-brand-accent">
                            Découvrir le module
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </LocalizedLink>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <MarketIndustriesSection />
      <MarketCTA />
    </>
  );
}
