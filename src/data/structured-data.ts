import type { MarketConfig } from '@/lib/markets/types';
import { SITE_URL } from '@/data/site';
import { HOMEPAGE_HERO_IMAGE } from '@/data/module-images';

const LOGO_URL = `${SITE_URL}/images/zyvo-logo.png`;

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'ZYVO Technologies, Inc.',
    alternateName: 'ZYVO ERP',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}/og-image.png`,
    description:
      'All-in-one cloud ERP, Point of Sale, WhatsApp Business CRM, AI Marketing, Multi-Store Inventory, Invoicing, Payroll, and B2B/B2C Marketplace platform for growing businesses in the United States, Guinea, Senegal, and Côte d\'Ivoire.',
    email: 'commercial@zyvoerp.com',
    telephone: '+1-973-524-9725',
    sameAs: [
      'https://app.zyvoerp.com',
      'https://marketplace.zyvoerp.com',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '358 Hutchinson Ave',
      addressLocality: 'Columbus',
      addressRegion: 'OH',
      postalCode: '43235',
      addressCountry: 'US',
    },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'Guinea' },
      { '@type': 'Country', name: 'Senegal' },
      { '@type': 'Country', name: "Côte d'Ivoire" },
    ],
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'ZYVO ERP',
    url: SITE_URL,
    inLanguage: 'en-US',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/solutions?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getSoftwareApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'ZYVO Cloud ERP',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android',
    url: SITE_URL,
    screenshot: `${SITE_URL}${HOMEPAGE_HERO_IMAGE}`,
    description:
      'All-in-one cloud ERP with 22 integrated modules: Point of Sale, Restaurant POS & KDS, WhatsApp Business Hub, AI Marketing Studio, Meta Commerce, CRM, Cloud Telephony, Multi-Warehouse Inventory, Invoicing, Recurring Subscriptions, Contracts, Treasury, Purchasing, Dropshipping, Online Store, ZYVO Marketplace, HR & Payroll, Appointments, Queue Control, Logistics, and Multi-Company REST API.',
    featureList: [
      'Cloud Point of Sale (POS) & Barcode Checkout',
      'Restaurant Table Management, Takeaway & Kitchen Display (KDS)',
      'WhatsApp Business Shared Inbox, Group Campaigns & Conversion Analytics',
      'AI Marketing Studio, DeepSeek Agents, Google Business, Email & Two-Way SMS',
      'Facebook Pages, Instagram & Meta Catalog Commerce',
      'CRM Client Segmentation & Sales Analytics',
      'Cloud Telephony, Call Center & Team Video Conferencing',
      'Multi-Store & Multi-Warehouse Inventory Management',
      'Invoicing, Quotes, Credit Notes & Installment Billing',
      'Recurring Subscriptions & Automated Retainer Billing',
      'Client Contracts & Service Level Agreements',
      'Financial Management, Bank Reconciliation & Cash Flow Analytics',
      'Supplier Management, Purchase Orders & Procurement',
      'CJdropshipping & AliExpress Automated Dropshipping',
      'E-Commerce Online Store Builder',
      'ZYVO Multi-Vendor Marketplace Publishing',
      'HR, Biometric Attendance & Automated Payroll',
      'Online Appointment Booking & Staff Calendars',
      'Digital Walk-In Queue Management & TV Display',
      'Delivery Dispatch & Kanban Logistics Tracking',
      'Multi-Company Consolidation REST API & Signed Webhooks',
    ],
    offers: {
      '@type': 'Offer',
      price: '20',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/pricing`,
      description: 'Plans start at $20/month (billed annually) with a 7-day free trial. No credit card required.',
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getProfessionalServiceSchema(service: {
  name: string;
  description: string;
  url: string;
  priceFrom: number;
  priceCurrency?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: service.name,
    description: service.description,
    url: service.url,
    provider: {
      '@type': 'Organization',
      name: 'ZYVO Technologies, Inc.',
      url: SITE_URL,
      telephone: '+1-973-524-9725',
      email: 'commercial@zyvoerp.com',
    },
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    offers: {
      '@type': 'Offer',
      price: String(service.priceFrom),
      priceCurrency: service.priceCurrency ?? 'USD',
      availability: 'https://schema.org/InStock',
    },
  };
}

export function getServiceCatalogSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'ZYVO Development Services',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        item: {
          '@type': 'Service',
          name: 'Custom Website Development',
          url: `${SITE_URL}/custom-website-development`,
        },
      },
      {
        '@type': 'ListItem',
        position: 2,
        item: {
          '@type': 'Service',
          name: 'Custom Business Software Development',
          url: `${SITE_URL}/custom-software-development`,
        },
      },
      {
        '@type': 'ListItem',
        position: 3,
        item: {
          '@type': 'Service',
          name: 'Website & System Maintenance',
          url: `${SITE_URL}/website-maintenance-services`,
        },
      },
    ],
  };
}

export function getArticleSchema(post: {
  title: string;
  description: string;
  author: string;
  date: string;
  slug: string;
  imageUrl?: string;
  category?: string;
  keywords?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    author: { '@type': 'Person', name: post.author },
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    keywords: post.keywords,
    image: {
      '@type': 'ImageObject',
      url: post.imageUrl ? (post.imageUrl.startsWith('http') ? post.imageUrl : `${SITE_URL}${post.imageUrl}`) : `${SITE_URL}/og-image.png`,
      width: 1200,
      height: 630,
    },
    publisher: {
      '@type': 'Organization',
      name: 'ZYVO Technologies, Inc.',
      logo: { '@type': 'ImageObject', url: LOGO_URL },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}`,
    },
    url: `${SITE_URL}/blog/${post.slug}`,
  };
}

export function getMarketOrganizationSchema(market: MarketConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: `ZYVO ${market.countryNameLocal}`,
    url: `${SITE_URL}${market.routePrefix ?? ''}`,
    logo: LOGO_URL,
    image: `${SITE_URL}/og-image.png`,
    description: market.description,
    email: market.contact.email,
    telephone: market.contact.phone,
    sameAs: [
      'https://app.zyvoerp.com',
      'https://marketplace.zyvoerp.com',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: market.contact.address.street,
      addressLocality: market.contact.address.city,
      addressCountry: market.contact.address.country,
    },
    areaServed: {
      '@type': 'Country',
      name: market.countryName,
    },
  };
}

function getMarketPaymentFeatures(market: MarketConfig): string[] {
  if (market.code === 'sn') {
    return ['Wave Sénégal', 'Orange Money', 'Free Money', 'Facturation TVA 18% DGID & NINEA'];
  }
  if (market.code === 'ci') {
    return ['Orange Money CI', 'MTN Mobile Money (MoMo)', 'Wave Côte d\'Ivoire', 'Moov Money', 'Facturation TVA 18% DGI & NCC'];
  }
  return ['Orange Money Guinée', 'MTN Mobile Money (MoMo)', 'Facturation TVA 18% DGI & NIF'];
}

export function getMarketSoftwareSchema(market: MarketConfig) {
  const starterPlan = market.pricing.plans[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `ZYVO ERP ${market.countryNameLocal}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android',
    description: market.description,
    inLanguage: market.language,
    screenshot: `${SITE_URL}${HOMEPAGE_HERO_IMAGE}`,
    offers: starterPlan
      ? {
          '@type': 'Offer',
          price: String(starterPlan.annualPrice),
          priceCurrency: market.currency,
          description: 'Essai gratuit de 7 jours sans carte bancaire internationale.',
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}${market.routePrefix ?? ''}/pricing`,
        }
      : undefined,
    areaServed: {
      '@type': 'Country',
      name: market.countryName,
    },
    featureList: [
      'Caisse POS Cloud & Mode Hors-Ligne',
      'POS Restaurant, Tables, Emporter & Écran Cuisine KDS',
      'Hub WhatsApp Business Multi-Agents & Campagnes',
      'Studio Marketing IA, Google Business, Email & SMS',
      'Facebook Shopping & Catalogue Meta Commerce',
      'CRM Clients & Téléphonie Cloud VoIP',
      'Gestion de Stock Multi-Boutiques & Entrepôts',
      ...getMarketPaymentFeatures(market),
      'Comptabilité SYSCOHADA, Trésorerie & Banques',
      'Abonnements Récurrents & Contrats Clients',
      'Achats Fournisseurs & Dropshipping CJ / AliExpress',
      'Boutique E-Commerce & ZYVO Marketplace',
      'RH, Pointage & Paie Locale Automatisée',
      'Rendez-vous, File d\'Attente & Logistique Livraison',
      'API REST Multi-Sociétés & Webhooks',
    ],
  };
}

export function getMarketSolutionSoftwareSchema(
  market: MarketConfig,
  solution: {
    name: string;
    description: string;
    url: string;
    screenshotPath: string;
    features: string[];
  }
) {
  const starterPlan = market.pricing.plans[0];
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${solution.name} — ZYVO ${market.countryNameLocal}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, iOS, Android',
    url: solution.url,
    description: solution.description,
    inLanguage: market.language,
    screenshot: solution.screenshotPath.startsWith('http')
      ? solution.screenshotPath
      : `${SITE_URL}${solution.screenshotPath}`,
    featureList: solution.features,
    areaServed: {
      '@type': 'Country',
      name: market.countryName,
    },
    offers: starterPlan
      ? {
          '@type': 'Offer',
          price: String(starterPlan.annualPrice),
          priceCurrency: market.currency,
          availability: 'https://schema.org/InStock',
          url: `${SITE_URL}${market.routePrefix ?? ''}/pricing`,
        }
      : undefined,
  };
}

export function getMarketWebSiteSchema(market: MarketConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `ZYVO ${market.countryNameLocal}`,
    url: `${SITE_URL}${market.routePrefix ?? ''}`,
    description: market.description,
    inLanguage: market.language,
    publisher: {
      '@type': 'Organization',
      name: 'ZYVO',
      logo: LOGO_URL,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}${market.routePrefix}/solutions?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getMarketLocalBusinessSchema(market: MarketConfig) {
  const coords =
    market.code === 'sn'
      ? { latitude: 14.6937, longitude: -17.4441 }
      : market.code === 'ci'
        ? { latitude: 5.36, longitude: -4.0083 }
        : { latitude: 9.6412, longitude: -13.5784 };

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}${market.routePrefix}#localbusiness`,
    name: `ZYVO ${market.countryNameLocal}`,
    description: market.description,
    url: `${SITE_URL}${market.routePrefix ?? ''}`,
    image: `${SITE_URL}/og-image.png`,
    email: market.contact.email,
    telephone: market.contact.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: market.contact.address.street,
      addressLocality: market.contact.address.city,
      addressCountry: market.contact.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: coords.latitude,
      longitude: coords.longitude,
    },
    areaServed: {
      '@type': 'Country',
      name: market.countryName,
    },
    priceRange: '$$',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
  };
}

export function getMarketServiceSchema(
  market: MarketConfig,
  service: { name: string; description: string; url: string }
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    url: service.url,
    provider: {
      '@type': 'Organization',
      name: 'ZYVO',
      url: `${SITE_URL}${market.routePrefix ?? ''}`,
    },
    areaServed: {
      '@type': 'Country',
      name: market.countryName,
    },
    serviceType: 'Business Management Software',
    inLanguage: market.language,
  };
}

export function getMarketArticleSchema(
  market: MarketConfig,
  post: {
    title: string;
    metaTitle?: string;
    description: string;
    author: string;
    date: string;
    updatedAt?: string;
    slug: string;
    category?: string;
    keywords?: string;
    imageUrl?: string;
  }
) {
  const articleUrl = `${SITE_URL}${market.routePrefix}/blog/${post.slug}`;
  const headline = post.metaTitle?.replace(/\s*\|.*$/, '').trim() || post.title;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline,
    name: post.title,
    description: post.description,
    author: { '@type': 'Person', name: post.author },
    datePublished: post.date,
    dateModified: post.updatedAt?.split('T')[0] ?? post.date,
    inLanguage: market.language,
    articleSection: post.category,
    keywords: post.keywords,
    image: {
      '@type': 'ImageObject',
      url: post.imageUrl ?? `${SITE_URL}/og-image.png`,
      width: 1200,
      height: 630,
    },
    publisher: {
      '@type': 'Organization',
      name: 'ZYVO',
      logo: { '@type': 'ImageObject', url: LOGO_URL },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    url: articleUrl,
    isPartOf: {
      '@type': 'Blog',
      name: `Blog ZYVO ${market.countryNameLocal}`,
      url: `${SITE_URL}${market.routePrefix}/blog`,
    },
  };
}

export function getWebApplicationSchema(options: {
  name: string;
  description: string;
  url: string;
  locale?: string;
  offers?: { price: string; priceCurrency: string };
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: options.name,
    description: options.description,
    url: options.url,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    inLanguage: options.locale ?? 'en',
    offers: {
      '@type': 'Offer',
      price: options.offers?.price ?? '0',
      priceCurrency: options.offers?.priceCurrency ?? 'USD',
      description: 'Free to use — no signup required',
    },
    isAccessibleForFree: true,
  };
}

export function getMarketOfferCatalogSchema(market: MarketConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `ZYVO ${market.countryNameLocal} — Plans tarifaires`,
    url: `${SITE_URL}${market.routePrefix}/pricing`,
    itemListElement: market.pricing.plans.map((plan, index) => ({
      '@type': 'Offer',
      position: index + 1,
      name: plan.name,
      description: plan.description,
      price: String(plan.annualPrice),
      priceCurrency: market.currency,
      url: `${SITE_URL}${market.routePrefix}/pricing`,
      availability: 'https://schema.org/InStock',
    })),
  };
}
