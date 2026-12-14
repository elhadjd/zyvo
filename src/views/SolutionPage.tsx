'use client';

import Link from 'next/link';
import { CheckCircle, ArrowRight, ChevronDown, Layers } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { ModuleDetailShowcase, ModuleHeroScreenshot } from '../components/modules/ModuleDetailShowcase';
import { getSolutionBySlug } from '../data/solutions';
import { getModuleImages } from '../data/module-images';
import type { MarketModuleSlug } from '../data/markets/market-modules';
import { getExternalSignupUrlForMarket } from '@/lib/external-signup';

interface Props {
  slug: string;
}

export default function SolutionPage({ slug }: Props) {
  const solution = getSolutionBySlug(slug);
  if (!solution) return null;

  const Icon = solution.icon;
  const images = getModuleImages(slug as MarketModuleSlug);
  const signupUrl = getExternalSignupUrlForMarket('us');
  const relatedSolutions = solution.relatedSlugs
    .map((relSlug) => getSolutionBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Solutions', href: '/solutions' },
          { label: solution.shortTitle },
        ]}
      />
      <article className="py-14 lg:py-22 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Hero */}
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16">
              <div>
                <div className="flex items-center gap-3 mb-5 flex-wrap">
                  <div className="w-12 h-12 rounded-xl bg-brand-primary-light dark:bg-brand-primary/20 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-brand-primary dark:text-brand-accent" />
                  </div>
                  <span className="text-sm font-semibold px-3 py-1 bg-brand-primary-light dark:bg-brand-primary/20 text-brand-primary dark:text-brand-accent rounded-full">
                    {solution.category}
                  </span>
                  {solution.isNew && (
                    <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 rounded-full">
                      New Module
                    </span>
                  )}
                </div>

                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-5 leading-tight">
                  {solution.title}
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {solution.description}
                </p>
                <p className="text-base text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                  {solution.overviewLead}
                </p>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={signupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3.5 bg-brand-primary text-white font-semibold rounded-xl hover:bg-brand-primary-hover transition-colors shadow-lg shadow-brand-primary/20"
                  >
                    Start 7-Day Free Trial
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </a>
                  <Link
                    href="/demo"
                    className="inline-flex items-center px-6 py-3.5 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-200 font-semibold rounded-xl hover:border-brand-primary dark:hover:border-brand-accent transition-colors"
                  >
                    Book a Live Demo
                  </Link>
                </div>
              </div>

              <ModuleHeroScreenshot images={images} />
            </div>

            {/* Operational KPIs */}
            {solution.kpis.length > 0 && (
              <section aria-label="Operational impact metrics" className="grid sm:grid-cols-3 gap-6 mb-18">
                {solution.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="p-6 rounded-2xl bg-brand-surface dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700"
                  >
                    <p className="text-3xl font-extrabold text-brand-primary dark:text-brand-accent mb-1">
                      {kpi.metric}
                    </p>
                    <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">{kpi.label}</h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{kpi.detail}</p>
                  </div>
                ))}
              </section>
            )}

            {/* Interactive Live Screenshot Gallery */}
            <div className="mb-20">
              <ModuleDetailShowcase
                title={`Inside ZYVO ${solution.shortTitle}`}
                subtitle={`Click through real production screens from app.zyvoerp.com—the exact interface your team uses every day, with zero synthetic mockups.`}
                benefits={solution.benefits}
                images={images}
                imagePosition="left"
              />
            </div>

            {/* How It Works Step-by-Step Workflow */}
            {solution.workflowSteps.length > 0 && (
              <section className="mb-20">
                <div className="max-w-3xl mb-10">
                  <p className="text-sm font-semibold uppercase tracking-wider text-brand-primary dark:text-brand-accent mb-2">
                    Operational Workflow
                  </p>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                    How {solution.shortTitle} works in your daily operation
                  </h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  {solution.workflowSteps.map((step, index) => (
                    <div
                      key={step.title}
                      className="p-6 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/60"
                    >
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-primary text-white font-bold text-sm mb-4">
                        0{index + 1}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{step.description}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Key Benefits & Technical Capabilities */}
            <div className="grid md:grid-cols-2 gap-12 mb-20">
              <div className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Business Benefits</h2>
                <ul className="space-y-4">
                  {solution.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-brand-primary dark:text-brand-accent flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 dark:text-gray-300 leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Included Capabilities</h2>
                <ul className="space-y-3.5">
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-1" />
                      <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Ideal Business Types */}
            <section className="mb-20">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Built for Growing Companies & Teams
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {solution.useCases.map((useCase) => (
                  <div
                    key={useCase}
                    className="p-4 bg-brand-surface dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 font-medium text-gray-800 dark:text-gray-200"
                  >
                    {useCase}
                  </div>
                ))}
              </div>
            </section>

            {/* Module-Specific FAQ Accordion */}
            {solution.faqs.length > 0 && (
              <section className="mb-20">
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white mb-6">
                  Frequently Asked Questions — {solution.shortTitle}
                </h2>
                <div className="space-y-4">
                  {solution.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/70 p-6"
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
              </section>
            )}

            {/* Connected ZYVO Modules Topic Cluster */}
            {relatedSolutions.length > 0 && (
              <section className="mb-20">
                <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
                  <div className="flex items-center gap-2.5">
                    <Layers className="w-5 h-5 text-brand-primary dark:text-brand-accent" />
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Works Natively With These ZYVO Modules
                    </h2>
                  </div>
                  <Link
                    href="/solutions"
                    className="text-sm font-semibold text-brand-primary dark:text-brand-accent hover:underline"
                  >
                    View all 22 modules →
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {relatedSolutions.map((rel) => {
                    const RelIcon = rel.icon;
                    return (
                      <Link
                        key={rel.slug}
                        href={`/solutions/${rel.slug}`}
                        className="group p-5 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand-primary dark:hover:border-brand-accent bg-gray-50/70 dark:bg-gray-800/50 transition-all"
                      >
                        <RelIcon className="w-6 h-6 text-brand-primary dark:text-brand-accent mb-3" />
                        <h3 className="font-bold text-gray-900 dark:text-white mb-1 group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors">
                          {rel.shortTitle}
                        </h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                          {rel.description}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Final CTA */}
            <div className="bg-gradient-to-r from-brand-primary to-brand-primary-hover rounded-2xl p-8 lg:p-12 text-white text-center">
              <h2 className="text-2xl lg:text-3xl font-bold mb-3">
                Launch {solution.shortTitle} with a 7-day free trial
              </h2>
              <p className="text-white/85 mb-7 max-w-2xl mx-auto">
                No credit card required. All 22 ERP, POS, WhatsApp, AI, Telephony, and E-Commerce modules work together from day one.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={signupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-8 py-4 bg-white text-brand-primary font-bold rounded-xl hover:bg-gray-100 transition-colors"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex items-center px-8 py-4 border border-white/40 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
                >
                  See Pricing Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
