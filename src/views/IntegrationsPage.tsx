import Link from 'next/link';
import { ArrowRight, CheckCircle, Clock, Code2, ExternalLink } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductScreenshot from '../components/modules/ProductScreenshot';
import { INTEGRATIONS_HERO_ALT, INTEGRATIONS_HERO_IMAGE } from '../data/module-images';
import { integrations, type Integration } from '../data/integrations';

function IntegrationBadge({ integration }: { integration: Integration }) {
  if (integration.logo) {
    return <img src={integration.logo} alt={integration.name} className="w-12 h-12 mb-4" />;
  }
  return (
    <div className="w-12 h-12 mb-4 rounded-xl bg-brand-primary-light dark:bg-brand-primary/20 text-brand-primary dark:text-brand-accent font-bold text-sm flex items-center justify-center">
      {integration.badgeText ?? 'API'}
    </div>
  );
}

export default function IntegrationsPage() {
  const available = integrations.filter((i) => i.status === 'available');
  const inProgress = integrations.filter((i) => i.status === 'in-progress');

  return (
    <>
      <Breadcrumbs items={[{ label: 'Integrations & REST API' }]} />
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Integrations & REST APIs that connect your entire business
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Connect WhatsApp Business, Facebook & Instagram Shopping, Google Business Profile, CJdropshipping, AliExpress, ZYVO Marketplace, payment gateways, and custom apps via 18 public REST API & Webhook guides.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://app.zyvoerp.com/documentation/developers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-primary-hover transition-colors"
                >
                  <Code2 className="mr-2 w-5 h-5" />
                  Developer REST API Hub (18 Guides)
                  <ExternalLink className="ml-2 w-4 h-4" />
                </a>
                <Link
                  href="/solutions/api-developer-platform"
                  className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-lg hover:border-brand-primary transition-colors"
                >
                  Multi-Company API Overview
                </Link>
              </div>
            </div>
            <ProductScreenshot
              src={INTEGRATIONS_HERO_IMAGE}
              alt={INTEGRATIONS_HERO_ALT}
              variant="hero"
              priority
            />
          </div>

          <div className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Available native integrations ({available.length})
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {available.map((integration) => (
                <div
                  key={integration.slug}
                  className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-col justify-between"
                >
                  <div>
                    <IntegrationBadge integration={integration} />
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {integration.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {integration.description}
                    </p>
                  </div>
                  {integration.href && (
                    integration.href.startsWith('http') ? (
                      <a
                        href={integration.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-medium text-brand-primary dark:text-brand-accent hover:underline"
                      >
                        View API documentation
                        <ExternalLink className="ml-1.5 w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        href={integration.href}
                        className="inline-flex items-center text-sm font-medium text-brand-primary dark:text-brand-accent hover:underline"
                      >
                        Explore module
                        <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                      </Link>
                    )
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <Clock className="w-6 h-6 text-amber-500" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                US Delivery connectors in development
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {inProgress.map((integration) => (
                <div
                  key={integration.slug}
                  className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-dashed border-amber-300 dark:border-amber-700"
                >
                  <IntegrationBadge integration={integration} />
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{integration.name}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400">
                      In progress
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{integration.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/getting-started"
              prefetch={false}
              className="inline-flex items-center px-8 py-4 bg-brand-primary text-white font-semibold rounded-lg hover:bg-brand-primary-hover transition-colors"
            >
              Start 7-Day Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
