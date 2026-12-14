import type { LucideIcon } from 'lucide-react';
import {
  ShoppingCart,
  Package,
  Users,
  ListOrdered,
  UtensilsCrossed,
  Contact,
  CreditCard,
  BarChart3,
  MessageCircle,
  Sparkles,
  Store,
  Code2,
} from 'lucide-react';
import { getProductModuleImage } from './module-images';

export interface ProductModule {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image?: string;
  imageAlt: string;
  href?: string;
}

function withImage(id: string, base: Omit<ProductModule, 'image'>): ProductModule {
  const set = getProductModuleImage(id);
  return {
    ...base,
    image: set?.hero,
    imageAlt: set?.alt ?? base.imageAlt,
  };
}

export const productModules: ProductModule[] = [
  withImage('pos', {
    id: 'pos',
    title: 'Cloud Point of Sale (POS)',
    description: 'Barcode checkout, split tenders, shift cash reconciliation, and offline resilience at the counter or tablet.',
    icon: ShoppingCart,
    imageAlt: 'ZYVO Cloud POS terminal checkout screen',
    href: '/solutions/point-of-sale',
  }),
  withImage('restaurant', {
    id: 'restaurant',
    title: 'Restaurant POS & Kitchen Display (KDS)',
    description: 'Interactive dining floor plans, takeaway counters, menu modifiers, and real-time Kitchen Display tickets.',
    icon: UtensilsCrossed,
    imageAlt: 'ZYVO restaurant table management and KDS view',
    href: '/solutions/restaurant-pos',
  }),
  withImage('whatsapp', {
    id: 'whatsapp',
    title: 'WhatsApp Business Hub',
    description: 'Shared multi-agent WhatsApp inbox, group & broadcast campaigns, automated order alerts, and ROI reports.',
    icon: MessageCircle,
    imageAlt: 'ZYVO WhatsApp Business multi-agent inbox and campaigns',
    href: '/solutions/whatsapp-business-hub',
  }),
  withImage('ai', {
    id: 'ai',
    title: 'AI Marketing Studio',
    description: '24/7 DeepSeek WhatsApp AI agents, ZYVO AI voice/chat assistant, Google Business Profile, Email, and Two-Way SMS.',
    icon: Sparkles,
    imageAlt: 'ZYVO AI Marketing Studio and DeepSeek automation',
    href: '/solutions/ai-marketing-studio',
  }),
  withImage('inventory', {
    id: 'inventory',
    title: 'Multi-Store Inventory & Dropshipping',
    description: 'Real-time stock across warehouses, inter-branch transfers, variants, and CJdropshipping / AliExpress imports.',
    icon: Package,
    imageAlt: 'ZYVO multi-store inventory management dashboard',
    href: '/solutions/inventory-management',
  }),
  withImage('marketplace', {
    id: 'marketplace',
    title: 'Online Store & ZYVO Marketplace',
    description: 'Launch a branded e-commerce storefront and publish your catalog directly to marketplace.zyvoerp.com.',
    icon: Store,
    imageAlt: 'ZYVO multi-vendor marketplace and online store builder',
    href: '/solutions/marketplace',
  }),
  withImage('finance', {
    id: 'finance',
    title: 'Invoicing, Subscriptions & Treasury',
    description: 'Quotes, tax-compliant invoices, recurring subscriptions, client contracts, bank accounts, and cash flow analytics.',
    icon: CreditCard,
    imageAlt: 'ZYVO financial management and invoicing dashboard',
    href: '/solutions/financial-management',
  }),
  withImage('employees', {
    id: 'employees',
    title: 'HR, Attendance & Payroll',
    description: 'Employee records, shift & attendance tracking, sales commissions, and automated local payroll runs.',
    icon: Users,
    imageAlt: 'ZYVO HR and payroll management interface',
    href: '/solutions/employee-management',
  }),
  withImage('queues', {
    id: 'queues',
    title: 'Appointments & Walk-In Queues',
    description: 'Online appointment calendars, digital walk-in tickets, TV waiting-room displays, and automated SMS alerts.',
    icon: ListOrdered,
    imageAlt: 'ZYVO appointment booking and walk-in queue management',
    href: '/solutions/customer-queue-management',
  }),
  withImage('crm', {
    id: 'crm',
    title: 'CRM & Cloud Telephony',
    description: '360° customer profiles, VIP segmentation, browser VoIP call center, and integrated team video meetings.',
    icon: Contact,
    imageAlt: 'ZYVO customer CRM and cloud telephony',
    href: '/solutions/crm-sales-pipeline',
  }),
  withImage('reports', {
    id: 'reports',
    title: 'Marketing & Revenue Analytics',
    description: 'Live revenue, gross margin, stock valuation, cashier performance, and campaign attribution reports.',
    icon: BarChart3,
    imageAlt: 'ZYVO business intelligence reports and analytics',
    href: '/solutions/marketing-analytics',
  }),
  withImage('api', {
    id: 'api',
    title: 'Multi-Company & REST API',
    description: 'Consolidate subsidiary companies and integrate custom portals via 18 documented REST APIs and signed webhooks.',
    icon: Code2,
    imageAlt: 'ZYVO developer REST API and multi-company consolidation hub',
    href: '/solutions/api-developer-platform',
  }),
];

export const trustCards = [
  {
    title: 'Simple & Advanced Modes',
    description: 'Start with a clean, streamlined interface for front-line staff and unlock all 22 ERP modules whenever you need them.',
  },
  {
    title: 'Fast Onboarding & CSV Import',
    description: 'Import existing products, barcodes, suppliers, and customers in minutes with guided setup.',
  },
  {
    title: 'Cloud + Offline POS',
    description: 'Access your business from anywhere while keeping checkout running smoothly even during internet drops.',
  },
  {
    title: 'Multi-Location & Group Ready',
    description: 'Manage one shop, 20 branches, or multiple legal entities with consolidated group reporting.',
  },
  {
    title: 'Omnichannel Growth Built In',
    description: 'Sell in-store, on your Online Store, on ZYVO Marketplace, on Facebook Shopping, and inside WhatsApp.',
  },
  {
    title: 'Open REST API & Webhooks',
    description: '18 public developer guides covering Site API, Accounting API, Multi-Company sync, and HMAC webhooks.',
  },
];
