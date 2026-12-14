import { buildMetadata } from './seo';
import { SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME } from '@/data/site';
import { getDevelopmentHubContent, getDevelopmentServices } from '@/data/development-services/content';
import { formatDevPrice } from '@/lib/development-services/format-price';

const usDevHub = getDevelopmentHubContent('us');
const usDevServices = getDevelopmentServices('us');
const websiteService = usDevServices.find((s) => s.slug === 'custom-website-development');
const softwareService = usDevServices.find((s) => s.slug === 'custom-software-development');
const maintenanceService = usDevServices.find((s) => s.slug === 'website-maintenance-services');

export const staticPageMetadata = {
  home: buildMetadata({
    title: `${SITE_NAME} — Cloud ERP, POS, WhatsApp CRM & AI Marketing Platform`,
    description: SITE_DESCRIPTION,
    keywords: SITE_KEYWORDS,
    canonical: '/',
  }),
  features: buildMetadata({
    title: 'Features — 22 Integrated Cloud ERP, POS & Omnichannel Modules',
    description:
      'Explore all 22 ZYVO ERP capabilities: Cloud POS, Restaurant KDS, WhatsApp Business Hub, AI Marketing Studio, Meta Commerce, Multi-Store Inventory, Invoicing, Recurring Subscriptions, Payroll, Marketplace, and REST API.',
    keywords: 'ZYVO features, cloud ERP modules, POS inventory WhatsApp CRM, restaurant KDS software, AI marketing ERP',
    canonical: '/features',
  }),
  pricing: buildMetadata({
    title: 'Pricing — Transparent Cloud ERP Plans Starting at $20/Month',
    description:
      'ZYVO ERP pricing starts at $20/month (billed annually) with a 7-day free trial and no credit card required. Compare Starter, Growth, and Business plans for US companies.',
    keywords: 'ZYVO pricing, cloud ERP cost, POS pricing USA, affordable small business ERP',
    canonical: '/pricing',
  }),
  about: buildMetadata({
    title: 'About ZYVO — Cloud ERP & Omnichannel Commerce Platform',
    description:
      'Learn about ZYVO Technologies, Inc. — cloud ERP, Point of Sale, WhatsApp CRM, and commerce software powering growing businesses in the US and West Africa.',
    keywords: 'about ZYVO, ZYVO Technologies Inc, cloud ERP company Columbus Ohio',
    canonical: '/about',
  }),
  contact: buildMetadata({
    title: 'Get a Free Quote — ZYVO Cloud ERP, Custom Software & Websites',
    description:
      `Contact ZYVO Technologies for ERP onboarding, multi-store rollouts, or custom software. Websites from ${websiteService ? formatDevPrice('us', websiteService.priceFrom) : '$839'}, custom systems from ${softwareService ? formatDevPrice('us', softwareService.priceFrom) : '$5,530'}, maintenance from ${maintenanceService ? formatDevPrice('us', maintenanceService.priceFrom) : '$55'}/mo, and ZYVO ERP from $20/mo.`,
    keywords: 'ZYVO contact, ERP consultation, free website quote, custom software quote USA',
    canonical: '/contact',
  }),
  security: buildMetadata({
    title: 'Security — Enterprise Encryption, RBAC & Multi-Company Data Isolation',
    description:
      'Learn how ZYVO protects your business data: TLS encryption, role-based access control, automated backups, HMAC webhook verification, and audit trails.',
    keywords: 'ZYVO security, cloud ERP security, RBAC business software, data protection',
    canonical: '/security',
  }),
  demo: buildMetadata({
    title: 'Book a Free Live Demo — See All 22 ZYVO ERP Modules in Action',
    description:
      'Schedule a personalized live demo of ZYVO ERP. Watch Cloud POS, Restaurant KDS, WhatsApp Business Hub, AI Marketing, Inventory, and Invoicing in real time.',
    keywords: 'ZYVO demo, cloud ERP live demo, book POS WhatsApp CRM demo',
    canonical: '/demo',
  }),
  faq: buildMetadata({
    title: 'FAQ — Frequently Asked Questions About ZYVO Cloud ERP',
    description:
      'Answers to common questions about ZYVO ERP pricing, 22 modules, WhatsApp Business integration, offline POS, migrations, API access, and support.',
    keywords: 'ZYVO FAQ, cloud ERP questions, ZYVO support, POS migration FAQ',
    canonical: '/faq',
  }),
  solutions: buildMetadata({
    title: '22 Business Solutions — POS, WhatsApp CRM, AI Marketing, Inventory & ERP',
    description:
      'Explore all 22 integrated ZYVO ERP modules: Point of Sale, Restaurant KDS, WhatsApp Business Hub, AI Marketing Studio, Meta Commerce, CRM, Cloud Telephony, Inventory, Invoicing, Subscriptions, Contracts, Finance, Purchasing, Dropshipping, Online Store, Marketplace, HR & Payroll, Appointments, Queue Control, Logistics, and REST API.',
    keywords: 'business solutions software, cloud ERP modules, WhatsApp Business CRM, POS and inventory platform, dropshipping ERP, multi-company REST API',
    canonical: '/solutions',
  }),
  industries: buildMetadata({
    title: 'Industries — Cloud ERP for Retail, Restaurants, Salons & Wholesale',
    description:
      'ZYVO powers retail stores, restaurants & cafés, beauty salons, clinics, e-commerce sellers, and wholesale distributors across the United States.',
    keywords: 'industry ERP software, retail POS software, restaurant KDS software, salon booking POS, wholesale inventory ERP',
    canonical: '/industries',
  }),
  developmentServices: buildMetadata({
    title: usDevHub.metaTitle,
    description: usDevHub.metaDescription,
    keywords: usDevHub.keywords,
    canonical: '/development-services',
  }),
  blog: buildMetadata({
    title: 'ZYVO Business Blog — ERP, Cloud POS, WhatsApp CRM & Growth Guides',
    description:
      'Actionable B2B guides on Cloud POS, WhatsApp Business CRM, AI marketing automation, multi-warehouse inventory, recurring billing, and scaling operations with ZYVO ERP.',
    keywords: 'cloud ERP blog, POS system guide, WhatsApp Business CRM strategy, inventory management guide, small business automation',
    canonical: '/blog',
  }),
  integrations: buildMetadata({
    title: 'Integrations & REST API — WhatsApp, Meta Shopping, Dropshipping & Webhooks',
    description:
      'Connect ZYVO ERP with WhatsApp Business Cloud API, Facebook & Instagram Shopping, Google Business Profile, CJdropshipping, AliExpress, Stripe, ZYVO Marketplace, and 18+ REST API endpoints.',
    keywords: 'ZYVO integrations, WhatsApp Cloud API ERP, Facebook Shopping catalog sync, CJdropshipping AliExpress ERP, Multi-Company REST API webhooks',
    canonical: '/integrations',
  }),
  gettingStarted: buildMetadata({
    title: 'Start Your Free 7-Day ZYVO ERP Trial',
    description:
      'Get started with ZYVO ERP in minutes. 7-day free trial, no credit card required. Full access to POS, WhatsApp CRM, inventory, invoicing, and 22 integrated tools.',
    keywords: 'ZYVO free trial, start cloud ERP, sign up ZYVO',
    canonical: '/getting-started',
    noindex: true,
  }),
  helpCenter: buildMetadata({
    title: 'Help Center — Documentation, Developer API Hub & Customer Support',
    description:
      'Browse ZYVO ERP user guides, explore 18 public REST API & Webhook specifications, review FAQs, or contact our support engineering team.',
    keywords: 'ZYVO help center, ZYVO documentation, ZYVO developer API docs, cloud ERP support',
    canonical: '/help-center',
  }),
  privacy: buildMetadata({
    title: 'Privacy Policy',
    description: 'ZYVO Technologies, Inc. privacy policy. How we collect, process, and protect your personal and business data.',
    canonical: '/privacy-policy',
  }),
  terms: buildMetadata({
    title: 'Terms of Service',
    description: 'Terms of service for ZYVO Cloud ERP, Marketplace, APIs, and related professional services.',
    canonical: '/terms-of-service',
  }),
  refund: buildMetadata({
    title: 'Refund Policy',
    description: 'ZYVO refund policy and 7-day money-back guarantee for SaaS subscription plans.',
    canonical: '/refund-policy',
  }),
  cookies: buildMetadata({
    title: 'Cookie Policy',
    description: 'How ZYVO Technologies, Inc. uses cookies and analytics technologies on zyvoerp.com.',
    canonical: '/cookie-policy',
  }),
  taxTools: buildMetadata({
    title: 'Free Business & Tax Tools USA — Income Tax, Paycheck, Sales Tax, Barcodes & Invoices',
    description:
      'Free online calculators and generators for US businesses: federal income tax, paycheck & FICA, state sales tax, corporate tax, QR/barcode generators, and PDF invoice templates.',
    keywords:
      'free tax calculator USA, paycheck FICA calculator, sales tax calculator, free invoice generator PDF, barcode QR generator',
    canonical: '/tools',
  }),
  notFound: buildMetadata({
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found.',
    noindex: true,
  }),
} as const;
