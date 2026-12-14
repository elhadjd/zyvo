'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductScreenshot from '../components/modules/ProductScreenshot';
import { solutions, type Solution } from '../data/solutions';
import { getModuleImages } from '../data/module-images';
import type { MarketModuleSlug } from '../data/markets/market-modules';

const CATEGORIES: Array<'All' | Solution['category']> = [
  'All',
  'Sales & POS',
  'WhatsApp & AI',
  'Operations & Stock',
  'Finance & Billing',
  'HR & Telephony',
  'Developer & API',
];

export default function SolutionsIndexPage() {
  const [activeCategory, setActiveCategory] = useState<'All' | Solution['category']>('All');

  const filtered = useMemo(
    () => (activeCategory === 'All' ? solutions : solutions.filter((s) => s.category === activeCategory)),
    [activeCategory]
  );

  return (
    <>
      <Breadcrumbs items={[{ label: 'Solutions' }]} />
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary dark:text-brand-accent mb-3">
              22 Unified Modules · Real Live Product Screens
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Every module your business needs—built into one ERP platform
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              From Cloud POS, Restaurant KDS, and Multi-Warehouse Inventory to WhatsApp Business Hub, AI Marketing, Meta Shopping, Cloud Telephony, Dropshipping, Marketplace, and Public REST APIs.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 mb-12" role="tablist" aria-label="Filter solutions by category">
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count = category === 'All' ? solutions.length : solutions.filter((s) => s.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {category} <span className={`ml-1 text-xs ${active ? 'text-white/80' : 'text-gray-500'}`}>({count})</span>
                </button>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filtered.map((solution) => {
              const Icon = solution.icon;
              const images = getModuleImages(solution.slug as MarketModuleSlug);
              return (
                <Link
                  key={solution.slug}
                  href={`/solutions/${solution.slug}`}
                  className="group flex flex-col rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:border-brand-primary/50 dark:hover:border-brand-accent/50 hover:shadow-xl transition-all bg-gray-50/50 dark:bg-gray-800/50"
                >
                  <div className="p-3 pb-0">
                    <ProductScreenshot src={images.hero} alt={images.alt} variant="compact" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-brand-primary-light dark:bg-brand-primary/20 flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                        <Icon className="w-6 h-6 text-brand-primary dark:text-brand-accent group-hover:text-white transition-colors" />
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap justify-end">
                        {solution.isNew && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 rounded-full">
                            <Sparkles className="w-3 h-3" /> New
                          </span>
                        )}
                        <span className="text-xs font-medium px-2.5 py-1 bg-gray-200/80 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full">
                          {solution.category}
                        </span>
                      </div>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors">
                      {solution.shortTitle}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-5 flex-1 leading-relaxed">
                      {solution.description}
                    </p>
                    <span className="inline-flex items-center text-sm font-semibold text-brand-primary dark:text-brand-accent">
                      Explore module & screens
                      <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
