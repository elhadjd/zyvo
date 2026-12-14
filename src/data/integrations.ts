export interface Integration {
  name: string;
  slug: string;
  category: 'social' | 'commerce' | 'api' | 'delivery';
  description: string;
  status: 'available' | 'in-progress';
  logo?: string;
  badgeText?: string;
  href?: string;
}

export const integrations: Integration[] = [
  {
    name: 'WhatsApp Business Cloud API',
    slug: 'whatsapp',
    category: 'social',
    description: 'Multi-agent shared WhatsApp inbox, group & broadcast campaigns, DeepSeek AI auto-replies, and order alerts.',
    status: 'available',
    logo: '/images/integrations/whatsapp.svg',
    href: '/solutions/whatsapp-business-hub',
  },
  {
    name: 'Facebook Pages & Meta Shopping',
    slug: 'facebook',
    category: 'social',
    description: 'Publish Facebook Page posts, manage Messenger leads, and sync your live ZYVO product catalog to Meta Commerce Manager.',
    status: 'available',
    logo: '/images/integrations/facebook.svg',
    href: '/solutions/meta-facebook-shopping',
  },
  {
    name: 'Instagram Business & Catalog',
    slug: 'instagram',
    category: 'social',
    description: 'Connect Instagram Business profiles to tag ERP products, sync real-time stock, and centralize social engagement.',
    status: 'available',
    logo: '/images/integrations/instagram.svg',
    href: '/solutions/meta-facebook-shopping',
  },
  {
    name: 'Google Business Profile & AI Agents',
    slug: 'google-business',
    category: 'social',
    description: 'Manage local Google Business reviews and automate 24/7 customer conversations with DeepSeek & ZYVO AI.',
    status: 'available',
    badgeText: 'AI + GBP',
    href: '/solutions/ai-marketing-studio',
  },
  {
    name: 'CJdropshipping Automation',
    slug: 'cjdropshipping',
    category: 'commerce',
    description: 'Search, import, apply markup rules, and fulfill CJdropshipping products directly inside your ZYVO ERP catalog.',
    status: 'available',
    badgeText: 'CJ',
    href: '/solutions/dropshipping',
  },
  {
    name: 'AliExpress Supplier Sync',
    slug: 'aliexpress',
    category: 'commerce',
    description: 'Import AliExpress SKUs, variants, and images in one click and sync supplier inventory with your online store.',
    status: 'available',
    badgeText: 'AE',
    href: '/solutions/dropshipping',
  },
  {
    name: 'ZYVO Multi-Vendor Marketplace',
    slug: 'zyvo-marketplace',
    category: 'commerce',
    description: 'Publish selected ERP products directly to marketplace.zyvoerp.com to acquire new B2C and B2B buyers automatically.',
    status: 'available',
    badgeText: 'MKT',
    href: '/solutions/marketplace',
  },
  {
    name: 'Stripe, Mobile Money & Gateways',
    slug: 'payments-gateways',
    category: 'commerce',
    description: 'Accept card payments via Stripe in the US plus Orange Money, Wave, MTN MoMo, and Moov Money across West Africa.',
    status: 'available',
    badgeText: 'PAY',
    href: '/solutions/invoicing',
  },
  {
    name: 'Multi-Company Consolidation REST API',
    slug: 'multi-company-api',
    category: 'api',
    description: 'Aggregate sales, inventory, treasury, and HR across subsidiary companies using scoped mca_ REST API keys.',
    status: 'available',
    badgeText: 'API',
    href: '/solutions/api-developer-platform',
  },
  {
    name: 'Site API, Accounting API & HMAC Webhooks',
    slug: 'partner-webhooks',
    category: 'api',
    description: '18 public developer specs covering headless storefront APIs, accounting ledger exports, and whsec_ signed webhooks.',
    status: 'available',
    badgeText: 'WH',
    href: 'https://app.zyvoerp.com/documentation/developers',
  },
  {
    name: 'Uber Eats',
    slug: 'uber-eats',
    category: 'delivery',
    description: 'Sync restaurant menus, receive delivery orders, and update kitchen KDS tickets automatically from Uber Eats.',
    status: 'in-progress',
    logo: '/images/integrations/uber-eats.svg',
  },
  {
    name: 'DoorDash',
    slug: 'doordash',
    category: 'delivery',
    description: 'Import DoorDash orders directly into ZYVO Restaurant POS and track delivery revenue in one dashboard.',
    status: 'in-progress',
    logo: '/images/integrations/doordash.svg',
  },
  {
    name: 'Grubhub',
    slug: 'grubhub',
    category: 'delivery',
    description: 'Centralize Grubhub delivery tickets alongside dine-in tables and takeaway orders.',
    status: 'in-progress',
    logo: '/images/integrations/grubhub.svg',
  },
];

export const metaIntegrations = integrations.filter((i) => i.category === 'social');
export const commerceAndApiIntegrations = integrations.filter(
  (i) => i.category === 'commerce' || i.category === 'api'
);
export const deliveryIntegrations = integrations.filter((i) => i.category === 'delivery');
