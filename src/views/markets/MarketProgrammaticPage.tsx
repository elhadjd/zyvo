'use client';

import Link from 'next/link';
import { ArrowRight, MapPin, Layers } from 'lucide-react';
import WhatsAppButton from '@/components/markets/WhatsAppButton';
import ProductScreenshot from '@/components/modules/ProductScreenshot';
import { getModuleImages } from '@/data/module-images';
import { getMarketModuleLabels, type MarketModuleSlug } from '@/data/markets/market-modules';
import { getExternalSignupUrlForMarket } from '@/lib/external-signup';
import type { MarketCode } from '@/lib/markets/types';
import type { ProgrammaticPageRow } from '@/lib/ai/db/schema';

interface Props {
  page: ProgrammaticPageRow;
  countryCode: string;
  heroModuleSlug?: string;
  recommendedModules?: string[];
  cities?: { slug: string; name: string }[];
}

export default function MarketProgrammaticPage({
  page,
  countryCode,
  heroModuleSlug = 'point-of-sale',
  recommendedModules = [],
  cities = [],
}: Props) {
  const content = (page.content as string[]) ?? [];
  const faq = (page.faq as { question: string; answer: string }[]) ?? [];
  const heroImg = getModuleImages(heroModuleSlug as MarketModuleSlug);
  const allModules = getMarketModuleLabels();
  const matchedModules = recommendedModules
    .map((slug) => allModules.find((m) => m.slug === slug))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));
  const signupUrl = getExternalSignupUrlForMarket(countryCode as MarketCode);

  return (
    <div className="bg-white dark:bg-gray-950">
      <section className="pt-28 pb-14 lg:pt-36 lg:pb-20 bg-gradient-to-b from-brand-surface to-white dark:from-gray-900 dark:to-gray-950 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <nav className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex flex-wrap items-center gap-2">
            <Link href={`/${countryCode}`} className="hover:text-brand-primary">
              Accueil
            </Link>
            <span>/</span>
            <Link href={`/${countryCode}/industries`} className="hover:text-brand-primary">
              Secteurs
            </Link>
            <span>/</span>
            <span className="text-gray-900 dark:text-white font-medium">{page.title}</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
                {page.headline}
              </h1>
              {content[0] && (
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  {content[0]}
                </p>
              )}
              <div className="flex flex-wrap gap-3">
                <a
                  href={signupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3.5 bg-brand-primary text-white font-semibold rounded-xl hover:bg-brand-primary-hover transition-colors"
                >
                  Essai gratuit 7 jours
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                <WhatsAppButton
                  variant="outline"
                  placement="programmatic_erp_hero"
                  label="Parler à un conseiller"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <ProductScreenshot src={heroImg.hero} alt={heroImg.alt} variant="hero" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="prose prose-lg dark:prose-invert max-w-none space-y-5">
            {content.slice(1).map((paragraph, i) => (
              <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {cities.length > 0 && (
            <div className="mt-12 p-6 sm:p-8 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-brand-primary dark:text-brand-accent" />
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Déploiement local par ville
                </h2>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-5">
                Consultez nos guides sectoriels dédiés aux principales villes et zones économiques :
              </p>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                {cities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/${countryCode}/erp/${page.industry}/${city.slug}`}
                    className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand-primary transition-colors text-sm font-semibold text-gray-900 dark:text-white"
                  >
                    <span>{city.name}</span>
                    <ArrowRight className="w-4 h-4 text-brand-primary dark:text-brand-accent" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedModules.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center gap-2 mb-6">
                <Layers className="w-5 h-5 text-brand-primary dark:text-brand-accent" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Modules ZYVO recommandés pour ce secteur
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {matchedModules.map((mod) => (
                  <Link
                    key={mod.slug}
                    href={`/${countryCode}/solutions/${mod.slug}`}
                    className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-brand-primary transition-colors"
                  >
                    <h3 className="font-bold text-gray-900 dark:text-white mb-1">{mod.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {mod.shortDescription}
                    </p>
                    <span className="inline-flex items-center text-xs font-semibold text-brand-primary dark:text-brand-accent">
                      Découvrir le module
                      <ArrowRight className="ml-1 w-3.5 h-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {faq.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Questions fréquentes
              </h2>
              <div className="space-y-4">
                {faq.map((item, i) => (
                  <details
                    key={i}
                    className="border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 rounded-xl p-5"
                  >
                    <summary className="font-semibold text-gray-900 dark:text-white cursor-pointer">
                      {item.question}
                    </summary>
                    <p className="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          )}

          <div className="mt-14 bg-gradient-to-r from-brand-primary to-brand-primary-hover text-white rounded-2xl p-8 lg:p-10 text-center space-y-5">
            <p className="text-lg sm:text-xl font-medium">{page.cta}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href={`/${countryCode}/demo`}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white text-brand-primary font-semibold rounded-xl hover:bg-gray-100 transition-colors"
              >
                Demander une démo
              </Link>
              <WhatsAppButton
                variant="onPrimary"
                placement="programmatic_erp_cta"
                label="Contacter sur WhatsApp"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
