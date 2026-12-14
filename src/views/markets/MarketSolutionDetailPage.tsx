'use client';

import { notFound } from 'next/navigation';
import { useMarket } from '@/contexts/market-context';
import { solutions } from '@/data/solutions';
import MarketBreadcrumbs, { useMarketPageSeo } from '@/components/markets/MarketBreadcrumbs';
import LocalizedLink from '@/components/markets/LocalizedLink';
import MarketCTA from '@/components/markets/MarketCTA';
import { ModuleDetailShowcase, ModuleHeroScreenshot } from '@/components/modules/ModuleDetailShowcase';
import { getMarketSolutionContent } from '@/data/markets/solution-content';
import { getModuleImages } from '@/data/module-images';
import { getMarketModuleLabels, type MarketModuleSlug } from '@/data/markets/market-modules';
import { getExternalSignupUrlForMarket } from '@/lib/external-signup';
import { ArrowRight, Check, CheckCircle, ChevronDown, Layers } from 'lucide-react';

interface MarketSolutionDetailPageProps {
  solutionSlug?: string;
  countryCode?: string;
}

export default function MarketSolutionDetailPage({
  solutionSlug,
  countryCode: countryCodeProp,
}: MarketSolutionDetailPageProps) {
  const { market, marketCode: contextMarketCode } = useMarket();
  const marketCode = (countryCodeProp as typeof contextMarketCode) || contextMarketCode;
  const solution = solutions.find((s) => s.slug === solutionSlug);
  const content = solutionSlug ? getMarketSolutionContent(marketCode, solutionSlug) : undefined;
  const pageSeo = useMarketPageSeo();
  const images = solutionSlug ? getModuleImages(solutionSlug as MarketModuleSlug) : undefined;

  if (!solution || !content || !images) {
    notFound();
  }

  const Icon = solution.icon;
  const signupUrl = getExternalSignupUrlForMarket(marketCode);
  const allModuleLabels = getMarketModuleLabels();
  const relatedModules = content.relatedSlugs
    .map((relSlug) => {
      const label = allModuleLabels.find((m) => m.slug === relSlug);
      const sol = solutions.find((s) => s.slug === relSlug);
      return label && sol ? { ...label, icon: sol.icon } : null;
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <MarketBreadcrumbs />
      <section className="pt-8 pb-14 lg:pt-12 lg:pb-18 bg-brand-surface dark:bg-gray-900 overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <div className="w-11 h-11 rounded-xl bg-brand-primary/10 dark:bg-brand-primary/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-brand-primary dark:text-brand-accent" />
                </div>
                <span className="text-sm font-semibold text-brand-primary dark:text-brand-accent">
                  Module ZYVO · {market.flag} {market.countryNameLocal}
                </span>
                {solution.isNew && (
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
                    Nouveau
                  </span>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 leading-tight">
                {pageSeo?.h1 ?? content.title}
              </h1>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                {content.subtitle}
              </p>
              <p className="text-base text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                {content.overviewLead}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={signupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3.5 bg-brand-primary text-white font-semibold rounded-xl hover:bg-brand-primary-hover transition-colors shadow-lg shadow-brand-primary/20"
                >
                  Essai gratuit 7 jours
                  <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
                </a>
                <LocalizedLink
                  href="/demo"
                  className="inline-flex items-center px-6 py-3.5 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 font-semibold rounded-xl hover:border-brand-primary transition-colors"
                >
                  Demander une démo
                </LocalizedLink>
              </div>
            </div>
            <ModuleHeroScreenshot images={images} />
          </div>
        </div>
      </section>

      {/* KPIs */}
      {content.kpis.length > 0 && (
        <section className="py-10 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <div className="grid sm:grid-cols-3 gap-6">
              {content.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="p-6 rounded-2xl bg-brand-surface/70 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700"
                >
                  <p className="text-3xl font-extrabold text-brand-primary dark:text-brand-accent mb-1">
                    {kpi.metric}
                  </p>
                  <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">{kpi.label}</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{kpi.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Interactive Live Gallery */}
      <section className="py-16 lg:py-22 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <ModuleDetailShowcase
            title="Captures réelles de la plateforme ZYVO"
            subtitle={`Explorez les écrans réels de ${content.breadcrumb} sur app.zyvoerp.com — conçus pour les PME en ${market.countryNameLocal}, avec facturation en ${market.currencySymbol} et prise en main immédiate.`}
            benefits={content.benefits}
            images={images}
            imagePosition="right"
          />
        </div>
      </section>

      {/* 3-Step Workflow */}
      {content.workflowSteps.length > 0 && (
        <section className="py-16 bg-brand-surface dark:bg-gray-800/50">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <div className="max-w-3xl mb-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary dark:text-brand-accent mb-2">
                Mise en pratique rapide
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Comment fonctionne {content.breadcrumb} au quotidien
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {content.workflowSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-primary text-white font-bold text-sm mb-4">
                    0{index + 1}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Benefits & Features */}
      <section className="py-16 lg:py-22 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Avantages clés pour votre entreprise
              </h2>
              <ul className="space-y-3.5">
                {content.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                    <Check className="w-5 h-5 text-brand-primary dark:text-brand-accent mt-0.5 shrink-0" aria-hidden="true" />
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Fonctionnalités incluses
              </h2>
              <ul className="space-y-3.5">
                {content.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-gray-700 dark:text-gray-300 text-sm">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-1 shrink-0" aria-hidden="true" />
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Localized FAQs */}
      {content.faqs.length > 0 && (
        <section className="py-16 bg-brand-surface dark:bg-gray-800/50">
          <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-8">
              Questions fréquentes — {content.breadcrumb} ({market.countryNameLocal})
            </h2>
            <div className="space-y-4">
              {content.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900 dark:text-white">
                    <span>{faq.question}</span>
                    <ChevronDown className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180 shrink-0" />
                  </summary>
                  <p className="mt-4 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Connected Modules Cluster */}
      {relatedModules.length > 0 && (
        <section className="py-16 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div className="flex items-center gap-2.5">
                <Layers className="w-5 h-5 text-brand-primary dark:text-brand-accent" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Modules ZYVO connectés nativement
                </h2>
              </div>
              <LocalizedLink
                href="/solutions"
                className="text-sm font-semibold text-brand-primary dark:text-brand-accent hover:underline"
              >
                Voir les 22 modules →
              </LocalizedLink>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {relatedModules.map((rel) => {
                const RelIcon = rel.icon;
                return (
                  <LocalizedLink
                    key={rel.slug}
                    href={`/solutions/${rel.slug}`}
                    className="group p-5 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand-primary bg-gray-50/70 dark:bg-gray-800/50 transition-all"
                  >
                    <RelIcon className="w-6 h-6 text-brand-primary dark:text-brand-accent mb-3" />
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-brand-primary transition-colors">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                      {rel.shortDescription}
                    </p>
                  </LocalizedLink>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <MarketCTA />
    </>
  );
}
