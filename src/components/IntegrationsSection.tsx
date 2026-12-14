'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle, Code2 } from 'lucide-react';
import ProductScreenshot from './modules/ProductScreenshot';
import { INTEGRATIONS_HERO_ALT, INTEGRATIONS_HERO_IMAGE } from '../data/module-images';
import { metaIntegrations, commerceAndApiIntegrations, type Integration } from '../data/integrations';

function IntegrationIcon({ item }: { item: Integration }) {
  if (item.logo) {
    return <img src={item.logo} alt={item.name} className="w-10 h-10 rounded-lg flex-shrink-0" />;
  }
  return (
    <div className="w-10 h-10 rounded-lg bg-brand-primary-light dark:bg-brand-primary/20 text-brand-primary dark:text-brand-accent font-bold text-xs flex items-center justify-center flex-shrink-0">
      {item.badgeText ?? 'API'}
    </div>
  );
}

export default function IntegrationsSection() {
  return (
    <section className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-primary-light dark:bg-brand-primary/20 border border-brand-primary/20 dark:border-brand-primary/30 mb-6">
              <span className="text-sm font-semibold text-brand-primary dark:text-brand-accent">
                INTEGRATIONS & OPEN REST API
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Connected to Meta, WhatsApp, Global Dropshipping & Your Stack
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Manage WhatsApp Business, Facebook & Instagram Shopping, Google Business, CJdropshipping, AliExpress, ZYVO Marketplace, and 18 documented REST APIs & HMAC webhooks from one dashboard.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/integrations"
                className="inline-flex items-center text-brand-primary dark:text-brand-accent font-semibold hover:underline"
              >
                Explore all integrations
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a
                href="https://app.zyvoerp.com/documentation/developers"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-gray-700 dark:text-gray-300 font-medium hover:text-brand-primary dark:hover:text-brand-accent"
              >
                <Code2 className="mr-2 w-4 h-4" />
                Read 18 REST API Guides
              </a>
            </div>
          </div>
          <div className="relative">
            <ProductScreenshot
              src={INTEGRATIONS_HERO_IMAGE}
              alt={INTEGRATIONS_HERO_ALT}
              variant="hero"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-6">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Meta, WhatsApp & AI — Live Now
              </h3>
            </div>
            <div className="space-y-4">
              {metaIntegrations.map((integration) => (
                <div key={integration.slug} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <IntegrationIcon item={integration} />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">{integration.name}</div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{integration.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-6">
              <Code2 className="w-5 h-5 text-brand-primary dark:text-brand-accent" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Commerce, Dropshipping & REST API — Live Now
              </h3>
            </div>
            <div className="space-y-4">
              {commerceAndApiIntegrations.slice(0, 4).map((integration) => (
                <div key={integration.slug} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <IntegrationIcon item={integration} />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">{integration.name}</div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{integration.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
