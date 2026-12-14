'use client';

import Link from 'next/link';
import {
  Brain,
  Code2,
  Warehouse,
  UtensilsCrossed,
  MessageSquare,
  Share2,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'WhatsApp Business Hub & Campaigns',
      description: 'Multi-agent shared WhatsApp inbox, group & broadcast campaigns, order notifications, and conversion tracking.',
      details: ['Shared team WhatsApp inbox', 'Group & mass broadcast campaigns', 'Agent response & ROI analytics'],
      href: '/solutions/whatsapp-business-hub',
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: 'AI Marketing Studio & Voice Assistant',
      description: 'Automate customer replies with DeepSeek AI agents, manage Google Business reviews, Email, and Two-Way SMS.',
      details: ['24/7 WhatsApp DeepSeek AI agent', 'ZYVO AI voice & chat copilot', 'Google Business, Email & SMS'],
      href: '/solutions/ai-marketing-studio',
    },
    {
      icon: <Share2 className="w-8 h-8" />,
      title: 'Meta Commerce & Marketplace',
      description: 'Sync your live ERP catalog to Facebook Pages, Instagram Shopping, your Online Store, and ZYVO Marketplace.',
      details: ['Facebook & Instagram catalog sync', 'Branded e-commerce storefront', '1-click ZYVO Marketplace listing'],
      href: '/solutions/meta-facebook-shopping',
    },
    {
      icon: <UtensilsCrossed className="w-8 h-8" />,
      title: 'Cloud POS, Restaurant KDS & Queues',
      description: 'High-speed barcode POS, restaurant table floor plans, takeaway tickets, Kitchen Display (KDS), and walk-in TV queues.',
      details: ['Barcode & split-payment POS', 'Table map, takeaway & live KDS', 'Digital walk-in queue & SMS alerts'],
      href: '/solutions/restaurant-pos',
    },
    {
      icon: <Warehouse className="w-8 h-8" />,
      title: 'Multi-Warehouse & Dropshipping',
      description: 'Track stock across unlimited branches, run inter-store transfers, and import products from CJdropshipping & AliExpress.',
      details: ['Multi-branch stock & transfers', 'Variants, barcodes & reorder alerts', 'CJdropshipping & AliExpress sync'],
      href: '/solutions/inventory-management',
    },
    {
      icon: <Code2 className="w-8 h-8" />,
      title: 'Multi-Company API & Webhooks',
      description: 'Consolidate subsidiary companies in real time and connect external apps via 18 documented REST APIs & HMAC webhooks.',
      details: ['Multi-company consolidation keys', 'Site & Accounting REST APIs', 'Signed HMAC partner webhooks'],
      href: '/solutions/api-developer-platform',
    },
  ];

  return (
    <section id="features" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-primary-light dark:bg-brand-primary/20 border border-brand-primary/20 dark:border-brand-primary/30 mb-6">
            <span className="text-sm font-semibold text-brand-primary dark:text-brand-accent">
              OMNICHANNEL CLOUD ERP
            </span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Built for High-Velocity
            <span className="text-brand-primary dark:text-brand-accent"> Commerce & Operations</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Replace 6+ disconnected subscriptions with one unified platform for sales, messaging, inventory, billing, payroll, and API automation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <Link
              key={index}
              href={feature.href}
              className="group bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700 hover:border-brand-primary/40 dark:hover:border-brand-accent/40 transition-all duration-300 hover:shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-xl bg-brand-primary-light dark:bg-brand-primary/20 flex items-center justify-center mb-6 group-hover:bg-brand-primary dark:group-hover:bg-brand-primary transition-colors">
                  <div className="text-brand-primary dark:text-brand-accent group-hover:text-white transition-colors">
                    {feature.icon}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors">
                  {feature.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {feature.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {feature.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle className="w-4 h-4 text-brand-accent mr-2 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="inline-flex items-center text-sm font-semibold text-brand-primary dark:text-brand-accent">
                See live module details
                <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        <div className="bg-gradient-to-r from-brand-primary to-brand-primary-hover rounded-2xl p-8 lg:p-12 text-white">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">
                Ready to Unify Your Business Operations?
              </h3>
              <p className="text-white/80 mb-6">
                Launch your 7-day free trial in minutes or book a guided live walkthrough of all 22 ZYVO ERP modules.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/demo"
                  className="inline-flex items-center justify-center px-6 py-3 bg-white text-brand-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors min-h-[48px]"
                >
                  Book a Live Demo
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
                <Link
                  href="/getting-started"
                  prefetch={false}
                  className="inline-flex items-center justify-center px-6 py-3 border-2 border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors min-h-[48px]"
                >
                  Start Free Trial
                </Link>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">22 Modules</div>
                  <div className="text-sm text-white/80">One unified database</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">Omnichannel</div>
                  <div className="text-sm text-white/80">POS, Web & WhatsApp</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">18 API Docs</div>
                  <div className="text-sm text-white/80">REST & HMAC Webhooks</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">4 Markets</div>
                  <div className="text-sm text-white/80">US, GN, SN & CI ready</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;