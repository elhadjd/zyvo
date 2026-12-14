'use client';

import LocalizedLink from '@/components/markets/LocalizedLink';
import WhatsAppButton from '@/components/markets/WhatsAppButton';
import ProductScreenshot from '@/components/modules/ProductScreenshot';
import type { LocalErpPageContent } from '@/data/markets/local-erp-pages';
import { getMarketModuleLabels } from '@/data/markets/market-modules';
import { getModuleImages } from '@/data/module-images';
import type { MarketCode } from '@/lib/markets/types';
import { getMarket } from '@/lib/markets/registry';
import { getExternalSignupUrlForMarket } from '@/lib/external-signup';
import { AlertCircle, ArrowRight, CheckCircle2, ChevronDown, MapPin, ShieldCheck } from 'lucide-react';

interface Props {
  page: LocalErpPageContent;
  marketCode: MarketCode;
}

export default function MarketLocalErpPage({ page, marketCode }: Props) {
  const market = getMarket(marketCode);
  const heroImages = getModuleImages(page.heroModuleSlug);
  const allModules = getMarketModuleLabels();
  const recommended = page.recommendedModules
    .map((slug) => allModules.find((m) => m.slug === slug))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const signupUrl = getExternalSignupUrlForMarket(marketCode);

  return (
    <article className="bg-white dark:bg-gray-900">
      {/* Hero */}
      <section className="pt-8 pb-14 lg:pt-12 lg:pb-18 bg-brand-surface dark:bg-gray-900 border-b border-gray-200/70 dark:border-gray-800">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <nav className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex flex-wrap items-center gap-1.5" aria-label="Fil d'Ariane">
            <LocalizedLink href="/" className="hover:text-brand-primary">
              Accueil
            </LocalizedLink>
            <span>/</span>
            <LocalizedLink href="/industries" className="hover:text-brand-primary">
              Secteurs
            </LocalizedLink>
            <span>/</span>
            <LocalizedLink href={`/erp/${page.industry}`} className="hover:text-brand-primary">
              {page.industryLabel}
            </LocalizedLink>
            <span>/</span>
            <span className="text-gray-900 dark:text-white font-medium">{page.cityName}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary dark:text-brand-accent text-xs font-semibold mb-4">
                <MapPin className="w-3.5 h-3.5" />
                <span>
                  {market.flag} {market.countryNameLocal} · {page.cityName}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-5 leading-tight">
                {page.headline}
              </h1>

              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {page.content[0]}
              </p>

              {page.districts.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mb-7">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Zones couvertes :
                  </span>
                  {page.districts.map((d) => (
                    <span
                      key={d}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <a
                  href={signupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3.5 bg-brand-primary text-white font-semibold rounded-xl hover:bg-brand-primary-hover transition-colors shadow-lg shadow-brand-primary/20"
                >
                  Essai gratuit 7 jours
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                <WhatsAppButton
                  variant="outline"
                  placement="local_erp_hero"
                  label="Parler à un conseiller"
                />
              </div>
            </div>

            <ProductScreenshot src={heroImages.hero} alt={heroImages.alt} variant="hero" priority />
          </div>
        </div>
      </section>

      {/* Local Challenges vs ZYVO Solution */}
      <section className="py-14 lg:py-18">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Digitaliser vos {page.industryLabel} à {page.cityName}
              </h2>
              {page.content.slice(1).map((paragraph, i) => (
                <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/60">
                <div className="flex items-center gap-2 font-bold text-gray-900 dark:text-white mb-4">
                  <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <h3>Défis résolus par ZYVO à {page.cityName}</h3>
                </div>
                <ul className="space-y-3">
                  {page.operationalChallenges.map((challenge) => (
                    <li key={challenge} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-2xl bg-brand-surface dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 font-bold text-gray-900 dark:text-white mb-3">
                  <ShieldCheck className="w-5 h-5 text-brand-primary dark:text-brand-accent shrink-0" />
                  <h3>Fiscalité & Paiements ({market.countryNameLocal})</h3>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  {page.localComplianceSummary}
                </p>
                <div className="flex flex-wrap gap-3 text-sm font-semibold">
                  <LocalizedLink href="/outils" className="text-brand-primary dark:text-brand-accent hover:underline">
                    Calculateurs fiscaux gratuits →
                  </LocalizedLink>
                  <LocalizedLink href="/pricing" className="text-brand-primary dark:text-brand-accent hover:underline">
                    Tarifs en {market.currencySymbol} →
                  </LocalizedLink>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Recommended Modules */}
      {recommended.length > 0 && (
        <section className="py-14 bg-gray-50 dark:bg-gray-800/40 border-y border-gray-200/70 dark:border-gray-800">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Modules ZYVO recommandés pour votre activité à {page.cityName}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Tous inclus et interconnectés dans la même plateforme cloud.
                </p>
              </div>
              <LocalizedLink
                href="/solutions"
                className="text-sm font-semibold text-brand-primary dark:text-brand-accent hover:underline"
              >
                Explorer les 22 modules →
              </LocalizedLink>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {recommended.map((mod) => {
                const img = getModuleImages(mod.slug);
                return (
                  <LocalizedLink
                    key={mod.slug}
                    href={`/solutions/${mod.slug}`}
                    className="group flex flex-col rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 overflow-hidden hover:border-brand-primary transition-all"
                  >
                    <div className="p-2.5 pb-0">
                      <ProductScreenshot src={img.hero} alt={img.alt} variant="compact" />
                    </div>
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-brand-primary transition-colors">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-gray-600 dark:text-gray-400 flex-1">
                        {mod.shortDescription}
                      </p>
                    </div>
                  </LocalizedLink>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {page.faq.length > 0 && (
        <section className="py-14 lg:py-18">
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Questions fréquentes — {page.cityName} ({market.countryNameLocal})
            </h2>
            <div className="space-y-4">
              {page.faq.map((item) => (
                <details
                  key={item.question}
                  className="group border border-gray-200 dark:border-gray-700 rounded-2xl p-6 bg-white dark:bg-gray-800/60"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900 dark:text-white">
                    <span>{item.question}</span>
                    <ChevronDown className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180 shrink-0" />
                  </summary>
                  <p className="mt-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="pb-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <div className="bg-gradient-to-r from-brand-primary to-brand-primary-hover text-white rounded-2xl p-8 lg:p-12 text-center space-y-5">
            <h2 className="text-2xl lg:text-3xl font-bold">{page.cta}</h2>
            <p className="text-white/85 max-w-2xl mx-auto">
              Aucune carte bancaire internationale requise. Configuration rapide en français avec tarifs adaptés en {market.currencySymbol}.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={signupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-white text-brand-primary font-bold rounded-xl hover:bg-gray-100 transition-colors"
              >
                Essai gratuit 7 jours
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <WhatsAppButton
                variant="onPrimary"
                placement="local_erp_cta"
                label="Démo sur WhatsApp"
                className="inline-flex justify-center"
              />
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
