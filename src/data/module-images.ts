import type { MarketModuleSlug } from '@/data/markets/market-modules';

export interface GalleryItemMeta {
  src: string;
  alt: string;
  caption?: string;
}

export interface ModuleImageSet {
  hero: string;
  alt: string;
  gallery: string[];
  galleryItems?: GalleryItemMeta[];
}

const P = '/images/modules';

const MODULE_IMAGE_REGISTRY: Record<MarketModuleSlug, ModuleImageSet> = {
  'point-of-sale': {
    hero: `${P}/pos/zyvo-erp-pos-checkout-active-cart-usd.png`,
    alt: 'ZYVO ERP Cloud Point of Sale (POS) terminal with active USD shopping cart, product grid, tax calculation, and instant checkout',
    gallery: [
      `${P}/pos/zyvo-erp-pos-checkout-active-cart-usd.png`,
      `${P}/pos/zyvo-erp-pos-product-catalog-touchscreen.png`,
      `${P}/pos/zyvo-erp-pos-cash-registers-active-sessions.png`,
      `${P}/pos/zyvo-erp-pos-paid-orders-history.png`,
      `${P}/pos/zyvo-erp-pos-daily-operations-audit.png`,
      `${P}/pos/zyvo-erp-pos-sales-analytics-report.png`,
    ],
    galleryItems: [
      {
        src: `${P}/pos/zyvo-erp-pos-checkout-active-cart-usd.png`,
        alt: 'ZYVO POS checkout terminal showing 3 items in active order cart with real-time tax and USD total',
        caption: 'Active POS checkout with live cart, tax & instant payment',
      },
      {
        src: `${P}/pos/zyvo-erp-pos-product-catalog-touchscreen.png`,
        alt: 'ZYVO POS visual product catalog grid with category filters, barcode search, and numeric keypad',
        caption: 'Touch-ready visual catalog with quick category filters',
      },
      {
        src: `${P}/pos/zyvo-erp-pos-cash-registers-active-sessions.png`,
        alt: 'ZYVO POS multi-register management showing active retail and restaurant cashier sessions',
        caption: 'Multi-register session management for retail & hospitality',
      },
      {
        src: `${P}/pos/zyvo-erp-pos-paid-orders-history.png`,
        alt: 'ZYVO POS paid orders history log with receipt references, cashier tracking, and quick look',
        caption: 'Complete POS order audit trail and instant receipt lookup',
      },
      {
        src: `${P}/pos/zyvo-erp-pos-daily-operations-audit.png`,
        alt: 'ZYVO POS daily register operations, cash movements, and shift reconciliation table',
        caption: 'Cash drawer movements and shift-level reconciliation',
      },
      {
        src: `${P}/pos/zyvo-erp-pos-sales-analytics-report.png`,
        alt: 'ZYVO POS sales analytics report by date range, register, cashier, and payment method',
        caption: 'Granular POS revenue analytics by cashier and location',
      },
    ],
  },
  'restaurant-pos': {
    hero: `${P}/restaurant/zyvo-erp-restaurant-pos-table-floor-management.png`,
    alt: 'ZYVO Restaurant POS table floor management, takeaway ordering, reservations, and kitchen display system',
    gallery: [
      `${P}/restaurant/zyvo-erp-restaurant-pos-table-floor-management.png`,
      `${P}/restaurant/zyvo-erp-restaurant-pos-takeaway-orders.png`,
      `${P}/restaurant/zyvo-erp-restaurant-pos-kitchen-display-kds.png`,
      `${P}/pos/zyvo-erp-pos-cash-registers-active-sessions.png`,
    ],
    galleryItems: [
      {
        src: `${P}/restaurant/zyvo-erp-restaurant-pos-table-floor-management.png`,
        alt: 'ZYVO Restaurant POS dining room and table management screen with multi-room layout controls',
        caption: 'Dining room & table management with live session status',
      },
      {
        src: `${P}/restaurant/zyvo-erp-restaurant-pos-takeaway-orders.png`,
        alt: 'ZYVO Restaurant POS takeaway and counter orders workflow',
        caption: 'Dedicated takeaway and counter service ordering',
      },
      {
        src: `${P}/restaurant/zyvo-erp-restaurant-pos-kitchen-display-kds.png`,
        alt: 'ZYVO Restaurant Kitchen Display System (KDS) syncing live table orders to kitchen terminals',
        caption: 'Live Kitchen Display System (KDS) synced with tables',
      },
      {
        src: `${P}/pos/zyvo-erp-pos-cash-registers-active-sessions.png`,
        alt: 'ZYVO POS unified retail and restaurant register launcher',
        caption: 'Run front-counter POS and restaurant floor sessions side by side',
      },
    ],
  },
  'whatsapp-business-hub': {
    hero: `${P}/whatsapp/zyvo-erp-whatsapp-analytics-performance-reports.png`,
    alt: 'ZYVO WhatsApp Business Hub performance analytics, unified inbox, contact groups, and mass broadcast campaigns',
    gallery: [
      `${P}/whatsapp/zyvo-erp-whatsapp-analytics-performance-reports.png`,
      `${P}/whatsapp/zyvo-erp-whatsapp-unified-omnichannel-inbox.png`,
      `${P}/whatsapp/zyvo-erp-whatsapp-contact-groups-segmentation.png`,
      `${P}/whatsapp/zyvo-erp-whatsapp-mass-broadcast-campaigns.png`,
      `${P}/ai-marketing/zyvo-erp-ai-automation-whatsapp-agent-studio.png`,
    ],
    galleryItems: [
      {
        src: `${P}/whatsapp/zyvo-erp-whatsapp-analytics-performance-reports.png`,
        alt: 'ZYVO WhatsApp Intelligence performance reports tracking individual messages, groups, delivery, and reply rates',
        caption: 'WhatsApp Intelligence: delivery, read & reply analytics',
      },
      {
        src: `${P}/whatsapp/zyvo-erp-whatsapp-unified-omnichannel-inbox.png`,
        alt: 'ZYVO WhatsApp Cloud API unified team inbox for real-time customer conversations and order support',
        caption: 'Unified WhatsApp Business Cloud API team inbox',
      },
      {
        src: `${P}/whatsapp/zyvo-erp-whatsapp-contact-groups-segmentation.png`,
        alt: 'ZYVO WhatsApp Contact Groups synced across ERP customers, email, SMS, and Google contacts',
        caption: 'Contact groups automatically synced with ERP customers',
      },
      {
        src: `${P}/whatsapp/zyvo-erp-whatsapp-mass-broadcast-campaigns.png`,
        alt: 'ZYVO WhatsApp mass broadcast campaign scheduler using Meta-approved templates',
        caption: 'Scheduled mass WhatsApp broadcasts with Meta templates',
      },
      {
        src: `${P}/ai-marketing/zyvo-erp-ai-automation-whatsapp-agent-studio.png`,
        alt: 'ZYVO Smart WhatsApp AI agent powered by DeepSeek with live ERP context for orders, catalog, and human handoff',
        caption: '24/7 AI WhatsApp agent connected to live ERP inventory & orders',
      },
    ],
  },
  'ai-marketing-studio': {
    hero: `${P}/ai-marketing/zyvo-erp-ai-automation-whatsapp-agent-studio.png`,
    alt: 'ZYVO AI Marketing & Automation Studio with autonomous WhatsApp AI agent, conversational ERP copilot, Google Business, Email, and SMS',
    gallery: [
      `${P}/ai-marketing/zyvo-erp-ai-automation-whatsapp-agent-studio.png`,
      `${P}/ai-marketing/zyvo-erp-ai-assistant-conversational-copilot.png`,
      `${P}/ai-marketing/zyvo-erp-google-business-profile-local-seo.png`,
      `${P}/marketing/zyvo-erp-email-marketing-campaigns-automation.png`,
      `${P}/marketing/zyvo-erp-sms-marketing-campaigns-webhooks.png`,
    ],
    galleryItems: [
      {
        src: `${P}/ai-marketing/zyvo-erp-ai-automation-whatsapp-agent-studio.png`,
        alt: 'ZYVO AI Automation dashboard managing autonomous WhatsApp sales and support agents with proactive cart recovery',
        caption: 'Autonomous AI agent with ERP catalog, order & cart recovery context',
      },
      {
        src: `${P}/ai-marketing/zyvo-erp-ai-assistant-conversational-copilot.png`,
        alt: 'ZYVO AI Assistant voice and text copilot integrated inside every ERP screen',
        caption: 'Built-in ZYVO AI voice & chat copilot on every workspace screen',
      },
      {
        src: `${P}/ai-marketing/zyvo-erp-google-business-profile-local-seo.png`,
        alt: 'ZYVO Google Business Profile & Maps manager for local posts, reviews, Q&A, and local search performance',
        caption: 'Google Business Profile & Google Maps local SEO management',
      },
      {
        src: `${P}/marketing/zyvo-erp-email-marketing-campaigns-automation.png`,
        alt: 'ZYVO Connect Email Marketing automation dashboard with templates, campaigns, and transactional logs',
        caption: 'Automated email campaigns and subscription lifecycle alerts',
      },
      {
        src: `${P}/marketing/zyvo-erp-sms-marketing-campaigns-webhooks.png`,
        alt: 'ZYVO Connect SMS Marketing dashboard with two-way inbound webhooks and 100% response tracking',
        caption: 'Two-way SMS campaigns with personalized merge templates',
      },
    ],
  },
  'meta-facebook-shopping': {
    hero: `${P}/meta-commerce/zyvo-erp-meta-business-workspace-catalogs-overview.png`,
    alt: 'ZYVO Meta Business & Facebook Shopping workspace syncing ERP product catalogs across Facebook Shops, Instagram, and WhatsApp',
    gallery: [
      `${P}/meta-commerce/zyvo-erp-meta-business-workspace-catalogs-overview.png`,
      `${P}/meta-commerce/zyvo-erp-facebook-shopping-catalog-sync.png`,
      `${P}/meta-commerce/zyvo-erp-facebook-pages-posts-comments-insights.png`,
      `${P}/meta-commerce/zyvo-erp-meta-cloud-api-ads-instagram-integration.png`,
    ],
    galleryItems: [
      {
        src: `${P}/meta-commerce/zyvo-erp-meta-business-workspace-catalogs-overview.png`,
        alt: 'ZYVO Meta Business workspace overview managing 3 product catalogs, Inbox, AI automation, Facebook Pages, and Shopping',
        caption: 'Unified Meta Business hub for WhatsApp, Facebook & Instagram',
      },
      {
        src: `${P}/meta-commerce/zyvo-erp-facebook-shopping-catalog-sync.png`,
        alt: 'ZYVO Facebook Shopping manager synchronizing ERP inventory, images, collections, and Shops',
        caption: 'Live ERP-to-Facebook & Instagram Shopping catalog synchronization',
      },
      {
        src: `${P}/meta-commerce/zyvo-erp-facebook-pages-posts-comments-insights.png`,
        alt: 'ZYVO Facebook Pages management hub for publishing posts, moderating comments, editorial calendar, and page insights',
        caption: 'Manage Facebook Pages, editorial calendars, comments & insights',
      },
      {
        src: `${P}/meta-commerce/zyvo-erp-meta-cloud-api-ads-instagram-integration.png`,
        alt: 'ZYVO Meta Cloud API, Meta Ads, Catalogs, and Instagram Business connection center',
        caption: 'One-click OAuth setup for Meta Ads, Cloud API & Instagram',
      },
    ],
  },
  'crm-sales-pipeline': {
    hero: `${P}/crm/zyvo-erp-crm-customer-360-directory-whatsapp.png`,
    alt: 'ZYVO CRM Customer 360 directory with order history, account balances, WhatsApp one-click outreach, and revenue analytics',
    gallery: [
      `${P}/crm/zyvo-erp-crm-customer-360-directory-whatsapp.png`,
      `${P}/crm/zyvo-erp-crm-customer-revenue-lifecycle-reports.png`,
      `${P}/crm/zyvo-erp-crm-customer-groups-segmentation.png`,
      `${P}/marketing/zyvo-erp-sms-marketing-campaigns-webhooks.png`,
    ],
    galleryItems: [
      {
        src: `${P}/crm/zyvo-erp-crm-customer-360-directory-whatsapp.png`,
        alt: 'ZYVO CRM Customer 360 list showing individuals, B2B companies, loyalty levels, balances, and direct WhatsApp triggers',
        caption: 'Customer 360 directory with 1-click WhatsApp & QR signup links',
      },
      {
        src: `${P}/crm/zyvo-erp-crm-customer-revenue-lifecycle-reports.png`,
        alt: 'ZYVO Customer lifecycle and revenue analytics showing $11,015.52 sales volume, average ticket, and open receivables',
        caption: 'Customer lifetime value, average ticket & open AR analytics',
      },
      {
        src: `${P}/crm/zyvo-erp-crm-customer-groups-segmentation.png`,
        alt: 'ZYVO CRM Customer Groups segmentation shared across invoicing, promotions, WhatsApp, and email campaigns',
        caption: 'Dynamic customer groups for targeted pricing & omnichannel outreach',
      },
      {
        src: `${P}/marketing/zyvo-erp-sms-marketing-campaigns-webhooks.png`,
        alt: 'ZYVO CRM SMS follow-up campaigns and inbound customer reply tracking',
        caption: 'Automated SMS & WhatsApp follow-ups tied to customer profiles',
      },
    ],
  },
  'cloud-telephony-video': {
    hero: `${P}/telephony/zyvo-erp-cloud-telephony-webrtc-softphone-lines.png`,
    alt: 'ZYVO Connect Cloud Telephony with browser WebRTC softphone, business phone lines, call logs, and HD video conferencing',
    gallery: [
      `${P}/telephony/zyvo-erp-cloud-telephony-webrtc-softphone-lines.png`,
      `${P}/telephony/zyvo-erp-video-conferencing-waiting-room-calls.png`,
    ],
    galleryItems: [
      {
        src: `${P}/telephony/zyvo-erp-cloud-telephony-webrtc-softphone-lines.png`,
        alt: 'ZYVO Connect Cloud Telephony dashboard for managing virtual business phone numbers, operators, WebRTC softphone, and call reports',
        caption: 'Cloud PBX, virtual numbers, spend protection & WebRTC softphone',
      },
      {
        src: `${P}/telephony/zyvo-erp-video-conferencing-waiting-room-calls.png`,
        alt: 'ZYVO Calls & Conferences module with HD Meet-style video rooms, waiting room admission, and internal voice calls',
        caption: 'Instant HD video conferencing with guest links & waiting room',
      },
    ],
  },
  'inventory-management': {
    hero: `${P}/stock-management/zyvo-erp-inventory-stock-valuation-summary.png`,
    alt: 'ZYVO Inventory Management stock valuation summary showing $5,490 sales value, 51% profit margin, and warehouse analytics',
    gallery: [
      `${P}/stock-management/zyvo-erp-inventory-stock-valuation-summary.png`,
      `${P}/stock-management/zyvo-erp-inventory-products-sku-barcode-catalog.png`,
      `${P}/stock-management/zyvo-erp-inventory-multi-store-warehouses.png`,
      `${P}/stock-management/zyvo-erp-inventory-inter-warehouse-transfers.png`,
      `${P}/stock-management/zyvo-erp-inventory-audit-movements-history.png`,
      `${P}/stock-management/zyvo-erp-inventory-product-variants-attributes.png`,
    ],
    galleryItems: [
      {
        src: `${P}/stock-management/zyvo-erp-inventory-stock-valuation-summary.png`,
        alt: 'ZYVO Stock Summary dashboard displaying total sales value, acquisition cost, 51% profit margin, and top-selling items',
        caption: 'Real-time stock valuation, margin analysis & top/slow movers',
      },
      {
        src: `${P}/stock-management/zyvo-erp-inventory-products-sku-barcode-catalog.png`,
        alt: 'ZYVO product catalog with barcodes, SKUs, stock quantities, expiration tracking, and barcode label printing',
        caption: 'Centralized SKU catalog with barcode labels & expiry alerts',
      },
      {
        src: `${P}/stock-management/zyvo-erp-inventory-multi-store-warehouses.png`,
        alt: 'ZYVO multi-warehouse and multi-store location management directory',
        caption: 'Multi-warehouse and multi-branch location tracking',
      },
      {
        src: `${P}/stock-management/zyvo-erp-inventory-inter-warehouse-transfers.png`,
        alt: 'ZYVO inter-warehouse stock transfer orders and transit status tracking',
        caption: 'Controlled stock transfers between warehouses and retail stores',
      },
      {
        src: `${P}/stock-management/zyvo-erp-inventory-audit-movements-history.png`,
        alt: 'ZYVO full inventory movement audit ledger tracking entries, exits, and adjustments',
        caption: 'Immutable inventory movement log for loss prevention',
      },
      {
        src: `${P}/stock-management/zyvo-erp-inventory-product-variants-attributes.png`,
        alt: 'ZYVO product variants and attributes manager for sizes, colors, and options',
        caption: 'Flexible product variants, bundles, and composite recipes',
      },
    ],
  },
  invoicing: {
    hero: `${P}/invoicing/zyvo-erp-invoicing-sales-billing-management.png`,
    alt: 'ZYVO Invoicing & Billing management dashboard tracking $11,028.29 in invoices, payment statuses, PDF/Excel exports, and quick sales',
    gallery: [
      `${P}/invoicing/zyvo-erp-invoicing-sales-billing-management.png`,
      `${P}/invoicing/zyvo-erp-invoicing-payments-stripe-cash-receipts.png`,
      `${P}/invoicing/zyvo-erp-invoicing-annual-sales-profit-analytics.png`,
      `${P}/invoicing/zyvo-erp-invoicing-credit-notes-refunds.png`,
      `${P}/invoicing/zyvo-erp-installment-invoices-auto-debit-plans.png`,
    ],
    galleryItems: [
      {
        src: `${P}/invoicing/zyvo-erp-invoicing-sales-billing-management.png`,
        alt: 'ZYVO Invoices dashboard showing total billed, unpaid balances, paid/confirmed/draft badges, and PDF/Excel export',
        caption: 'Tax-compliant invoicing, quotes, and real-time AR tracking',
      },
      {
        src: `${P}/invoicing/zyvo-erp-invoicing-payments-stripe-cash-receipts.png`,
        alt: 'ZYVO invoice payments ledger showing $11,295.54 collected across Stripe online links and cash receipts',
        caption: 'Automated Stripe online receipts, cash & Mobile Money reconciliation',
      },
      {
        src: `${P}/invoicing/zyvo-erp-invoicing-annual-sales-profit-analytics.png`,
        alt: 'ZYVO Billing Analytics report displaying $10,958.74 sales, $10,354.96 net profit, and daily revenue evolution',
        caption: 'Sales vs. cost profitability breakdown & daily revenue trends',
      },
      {
        src: `${P}/invoicing/zyvo-erp-invoicing-credit-notes-refunds.png`,
        alt: 'ZYVO Credit Notes and compliant invoice adjustments module',
        caption: 'Compliant credit notes, refunds & delivery guides',
      },
      {
        src: `${P}/invoicing/zyvo-erp-installment-invoices-auto-debit-plans.png`,
        alt: 'ZYVO Installment Invoices manager with scheduled payment plans and Stripe auto-debit',
        caption: 'Flexible installment payment schedules with optional auto-debit',
      },
    ],
  },
  'recurring-billing-subscriptions': {
    hero: `${P}/subscriptions/zyvo-erp-recurring-customer-subscriptions-stripe.png`,
    alt: 'ZYVO Recurring Customer Subscriptions & Installment Billing with automated Stripe card charges and MRR tracking',
    gallery: [
      `${P}/subscriptions/zyvo-erp-recurring-customer-subscriptions-stripe.png`,
      `${P}/invoicing/zyvo-erp-installment-invoices-auto-debit-plans.png`,
      `${P}/invoicing/zyvo-erp-invoicing-payments-stripe-cash-receipts.png`,
    ],
    galleryItems: [
      {
        src: `${P}/subscriptions/zyvo-erp-recurring-customer-subscriptions-stripe.png`,
        alt: 'ZYVO Customer Subscriptions dashboard managing daily, weekly, monthly, and yearly recurring plans with Stripe active billing',
        caption: 'Automated recurring subscriptions with Stripe card billing & dunning',
      },
      {
        src: `${P}/invoicing/zyvo-erp-installment-invoices-auto-debit-plans.png`,
        alt: 'ZYVO Installment Invoices module splitting large B2B or retail purchases into scheduled payments',
        caption: 'Split high-ticket invoices into automated installment schedules',
      },
      {
        src: `${P}/invoicing/zyvo-erp-invoicing-payments-stripe-cash-receipts.png`,
        alt: 'ZYVO subscription payment receipts automatically linked to generated invoices',
        caption: 'Every recurring charge automatically issues a compliant receipt',
      },
    ],
  },
  'financial-management': {
    hero: `${P}/finance/zyvo-erp-finance-executive-cashflow-dashboard.png`,
    alt: 'ZYVO Treasury & Financial Intelligence Center showing $11,193.83 net revenue, $10,255.06 net profit, break-even analysis, and 90-day cash flow projection',
    gallery: [
      `${P}/finance/zyvo-erp-finance-executive-cashflow-dashboard.png`,
      `${P}/finance/zyvo-erp-treasury-bank-accounts-stripe-cash.png`,
      `${P}/finance/zyvo-erp-treasury-movements-multi-filter-ledger.png`,
      `${P}/invoicing/zyvo-erp-invoicing-annual-sales-profit-analytics.png`,
    ],
    galleryItems: [
      {
        src: `${P}/finance/zyvo-erp-finance-executive-cashflow-dashboard.png`,
        alt: 'ZYVO Financial Intelligence dashboard with net revenue, operating margin, tax vault, break-even gauge, and 30/60/90-day cash flow forecast',
        caption: 'Executive CFO view: tax vault, break-even & 30/60/90-day cash forecast',
      },
      {
        src: `${P}/finance/zyvo-erp-treasury-bank-accounts-stripe-cash.png`,
        alt: 'ZYVO Treasury Bank Accounts manager tracking Bank of America Stripe balance and Cash registers',
        caption: 'Multi-account treasury across bank accounts, Stripe & cash drawers',
      },
      {
        src: `${P}/finance/zyvo-erp-treasury-movements-multi-filter-ledger.png`,
        alt: 'ZYVO Treasury Movements ledger with multi-criteria filtering and Excel/CSV/PDF accounting exports',
        caption: 'Consolidated cash & bank movements ledger with 1-click export',
      },
      {
        src: `${P}/invoicing/zyvo-erp-invoicing-annual-sales-profit-analytics.png`,
        alt: 'ZYVO annual revenue, procurement cost, and net profit distribution chart',
        caption: 'Real-time gross & net profit tracking across every channel',
      },
    ],
  },
  'online-store': {
    hero: `${P}/virtual-store/zyvo-erp-ecommerce-online-store-product-publishing.png`,
    alt: 'ZYVO E-Commerce Online Store product publishing hub synced in real time with POS inventory and mobile checkout',
    gallery: [
      `${P}/virtual-store/zyvo-erp-ecommerce-online-store-product-publishing.png`,
      `${P}/virtual-store/zyvo-commerce-os-marketplace-store-hub.png`,
      `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-home-page.jpeg`,
      `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-product-page.jpeg`,
      `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-cart-page.jpeg`,
      `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-checkout-page.jpeg`,
    ],
    galleryItems: [
      {
        src: `${P}/virtual-store/zyvo-erp-ecommerce-online-store-product-publishing.png`,
        alt: 'ZYVO Commerce Products publishing screen with 30 listed items, live stock sync, and catalog value',
        caption: 'Publish ERP inventory to your online storefront in one click',
      },
      {
        src: `${P}/virtual-store/zyvo-commerce-os-marketplace-store-hub.png`,
        alt: 'ZYVO Commerce OS hub managing connected domains, public order links, API keys, and incoming store leads',
        caption: 'Manage custom domains, public order links & storefront API keys',
      },
      {
        src: `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-home-page.jpeg`,
        alt: 'ZYVO mobile-first online store homepage rendered on smartphone',
        caption: 'Mobile-first storefront optimized for social & WhatsApp traffic',
      },
      {
        src: `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-product-page.jpeg`,
        alt: 'ZYVO mobile online store product detail page with variants and pricing',
        caption: 'Clean product detail view with live stock availability',
      },
      {
        src: `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-cart-page.jpeg`,
        alt: 'ZYVO mobile online store shopping cart drawer',
        caption: 'Frictionless mobile shopping cart experience',
      },
      {
        src: `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-checkout-page.jpeg`,
        alt: 'ZYVO mobile online store checkout supporting cards and local mobile payments',
        caption: 'Fast mobile checkout synced directly into ERP orders',
      },
    ],
  },
  marketplace: {
    hero: `${P}/marketplace/zyvo-marketplace-local-business-discovery-booking.png`,
    alt: 'ZYVO Marketplace public discovery portal connecting local customers with verified businesses, products, menus, and instant bookings',
    gallery: [
      `${P}/marketplace/zyvo-marketplace-local-business-discovery-booking.png`,
      `${P}/marketplace/zyvo-marketplace-merchant-dashboard-analytics.png`,
      `${P}/virtual-store/zyvo-commerce-os-marketplace-store-hub.png`,
    ],
    galleryItems: [
      {
        src: `${P}/marketplace/zyvo-marketplace-local-business-discovery-booking.png`,
        alt: 'ZYVO Marketplace (marketplace.zyvoerp.com) local discovery homepage with city search, categories, verified picks, and instant service booking',
        caption: 'Get discovered by local buyers on marketplace.zyvoerp.com',
      },
      {
        src: `${P}/marketplace/zyvo-marketplace-merchant-dashboard-analytics.png`,
        alt: 'ZYVO Marketplace Merchant Admin dashboard showing 92% profile completion, 400 views, orders, appointments, reviews, and Growth Coach',
        caption: 'Merchant Admin portal with views, bookings, reviews & Growth Coach',
      },
      {
        src: `${P}/virtual-store/zyvo-commerce-os-marketplace-store-hub.png`,
        alt: 'ZYVO Commerce OS hub linking ERP inventory and services directly to ZYVO Marketplace',
        caption: 'Native sync between ZYVO ERP catalog, calendar & Marketplace',
      },
    ],
  },
  dropshipping: {
    hero: `${P}/dropshipping/zyvo-erp-cj-dropshipping-6000-us-products.png`,
    alt: 'ZYVO Native Dropshipping module with 6,000+ CJ Dropshipping US catalog products, AliExpress OAuth sync, and integrated USD wallet',
    gallery: [
      `${P}/dropshipping/zyvo-erp-cj-dropshipping-6000-us-products.png`,
      `${P}/dropshipping/zyvo-erp-cj-dropshipping-workspace-overview.png`,
      `${P}/dropshipping/zyvo-erp-aliexpress-dropshipping-oauth-sync.png`,
      `${P}/purchases/zyvo-erp-purchasing-suppliers-vendors-directory.png`,
    ],
    galleryItems: [
      {
        src: `${P}/dropshipping/zyvo-erp-cj-dropshipping-6000-us-products.png`,
        alt: 'ZYVO CJ Dropshipping catalog search browsing 6,000+ US-warehouse products with 1-click ERP import',
        caption: 'Browse & import 6,000+ CJ Dropshipping products with US shipping',
      },
      {
        src: `${P}/dropshipping/zyvo-erp-cj-dropshipping-workspace-overview.png`,
        alt: 'ZYVO CJ Dropshipping operational hub managing shops, orders, logistics, webhooks, and operator USD balance',
        caption: 'End-to-end CJ Dropshipping order fulfillment & webhook tracking',
      },
      {
        src: `${P}/dropshipping/zyvo-erp-aliexpress-dropshipping-oauth-sync.png`,
        alt: 'ZYVO AliExpress Dropshipping workspace syncing imported SKUs, pricing margins, and supplier orders',
        caption: 'Official AliExpress OAuth integration for catalog & order sync',
      },
      {
        src: `${P}/purchases/zyvo-erp-purchasing-suppliers-vendors-directory.png`,
        alt: 'ZYVO automated supplier directory showing active AliExpress and CJ Dropshipping vendor links',
        caption: 'Dropshipping suppliers automatically linked in ERP procurement',
      },
    ],
  },
  'employee-management': {
    hero: `${P}/employee/zyvo-erp-hr-employees-directory-overview.png`,
    alt: 'ZYVO HR & Employee Management platform with staff directory, attendance check-in, commissions, and automated monthly payroll',
    gallery: [
      `${P}/employee/zyvo-erp-hr-employees-directory-overview.png`,
      `${P}/employee/zyvo-erp-hr-monthly-payroll-salary-calculation.png`,
      `${P}/employee/zyvo-erp-hr-time-attendance-checkin-calendar.png`,
    ],
    galleryItems: [
      {
        src: `${P}/employee/zyvo-erp-hr-employees-directory-overview.png`,
        alt: 'ZYVO Human Resources hub managing employee files, departments, job positions, contracts, and leave requests',
        caption: 'Centralized HR directory, contracts, roles & leave tracking',
      },
      {
        src: `${P}/employee/zyvo-erp-hr-monthly-payroll-salary-calculation.png`,
        alt: 'ZYVO monthly payroll salary calculation summarizing base pay, overtime, bonuses, subsidies, taxes, and net pay',
        caption: 'Automated monthly payroll calculation with bonuses, taxes & payslips',
      },
      {
        src: `${P}/employee/zyvo-erp-hr-time-attendance-checkin-calendar.png`,
        alt: 'ZYVO employee time and attendance check-in control with monthly shift calendar and badge studio',
        caption: 'Digital check-in/out attendance tracking and kiosk support',
      },
    ],
  },
  scheduling: {
    hero: `${P}/appointment/zyvo-erp-appointment-booking-calendar-schedule.png`,
    alt: 'ZYVO Business Appointment Scheduling calendar with 30-minute booking slots, completion rate analytics, and automated reminders',
    gallery: [
      `${P}/appointment/zyvo-erp-appointment-booking-calendar-schedule.png`,
      `${P}/appointment/zyvo-erp-walk-in-customer-queue-control.png`,
    ],
    galleryItems: [
      {
        src: `${P}/appointment/zyvo-erp-appointment-booking-calendar-schedule.png`,
        alt: 'ZYVO Appointments calendar showing 32 bookings, monthly density view, and 1-click 30-minute day schedule slots',
        caption: 'Interactive monthly & 30-minute day calendar with online booking',
      },
      {
        src: `${P}/appointment/zyvo-erp-walk-in-customer-queue-control.png`,
        alt: 'ZYVO live walk-in Queue Control synced with appointment calendar and instant invoicing',
        caption: 'Combine scheduled appointments with live walk-in queue tickets',
      },
    ],
  },
  'customer-queue-management': {
    hero: `${P}/appointment/zyvo-erp-walk-in-customer-queue-control.png`,
    alt: 'ZYVO Walk-In Customer Queue Control with live ticket numbers, SMS alerts, staff assignment, and 1-click POS invoicing',
    gallery: [
      `${P}/appointment/zyvo-erp-walk-in-customer-queue-control.png`,
      `${P}/appointment/zyvo-erp-appointment-booking-calendar-schedule.png`,
    ],
    galleryItems: [
      {
        src: `${P}/appointment/zyvo-erp-walk-in-customer-queue-control.png`,
        alt: 'ZYVO live Queue Control board displaying ticket A001 waiting status, customer service history, staff assignment, and Call Next trigger',
        caption: 'Live digital queue tickets with Call Next, SMS alerts & instant invoice',
      },
      {
        src: `${P}/appointment/zyvo-erp-appointment-booking-calendar-schedule.png`,
        alt: 'ZYVO unified Appointments and Queue scheduling calendar for salons, barbershops, and clinics',
        caption: 'Unified view of pre-booked appointments and walk-in traffic',
      },
    ],
  },
  logistics: {
    hero: `${P}/logistics/zyvo-erp-logistics-delivery-dispatch-kanban.png`,
    alt: 'ZYVO Logistics & Delivery Dispatch Kanban board tracking pending, processing, shipped, in-transit, and delivered orders',
    gallery: [
      `${P}/logistics/zyvo-erp-logistics-delivery-dispatch-kanban.png`,
      `${P}/stock-management/zyvo-erp-inventory-inter-warehouse-transfers.png`,
      `${P}/stock-management/zyvo-erp-inventory-multi-store-warehouses.png`,
    ],
    galleryItems: [
      {
        src: `${P}/logistics/zyvo-erp-logistics-delivery-dispatch-kanban.png`,
        alt: 'ZYVO Delivery Center Kanban board tracking online store and B2B shipments from Pending to Delivered',
        caption: 'Visual Kanban dispatch board for last-mile & courier deliveries',
      },
      {
        src: `${P}/stock-management/zyvo-erp-inventory-inter-warehouse-transfers.png`,
        alt: 'ZYVO inter-store stock transfer logistics between warehouses and retail branches',
        caption: 'Coordinate inter-branch stock replenishment & delivery guides',
      },
      {
        src: `${P}/stock-management/zyvo-erp-inventory-multi-store-warehouses.png`,
        alt: 'ZYVO multi-warehouse dispatch origins and store fulfillment hubs',
        caption: 'Multi-hub fulfillment from your closest store or warehouse',
      },
    ],
  },
  purchasing: {
    hero: `${P}/purchases/zyvo-erp-purchasing-suppliers-vendors-directory.png`,
    alt: 'ZYVO Purchasing & Vendor Management module tracking active suppliers, linked SKUs, purchase orders, and procurement spend',
    gallery: [
      `${P}/purchases/zyvo-erp-purchasing-suppliers-vendors-directory.png`,
      `${P}/purchases/zyvo-erp-purchasing-purchase-orders-procurement.png`,
      `${P}/stock-management/zyvo-erp-inventory-stock-valuation-summary.png`,
    ],
    galleryItems: [
      {
        src: `${P}/purchases/zyvo-erp-purchasing-suppliers-vendors-directory.png`,
        alt: 'ZYVO Providers & Suppliers directory tracking active vendors, contact details, and linked catalog items',
        caption: 'Centralized supplier directory with linked SKU catalog & history',
      },
      {
        src: `${P}/purchases/zyvo-erp-purchasing-purchase-orders-procurement.png`,
        alt: 'ZYVO Purchase Orders management screen tracking procurement documents, supplier receipts, and payment status',
        caption: 'Digital purchase orders synced directly with stock receiving',
      },
      {
        src: `${P}/stock-management/zyvo-erp-inventory-stock-valuation-summary.png`,
        alt: 'ZYVO acquisition cost vs. estimated sales value margin dashboard',
        caption: 'Compare supplier acquisition cost against retail margin in real time',
      },
    ],
  },
  'contracts-agreements': {
    hero: `${P}/contracts/zyvo-erp-b2b-client-contracts-templates.png`,
    alt: 'ZYVO B2B Client Contracts & Commercial Agreements manager with reusable contract templates, numbered PDFs, and recurring billing',
    gallery: [
      `${P}/contracts/zyvo-erp-b2b-client-contracts-templates.png`,
      `${P}/subscriptions/zyvo-erp-recurring-customer-subscriptions-stripe.png`,
      `${P}/crm/zyvo-erp-crm-customer-360-directory-whatsapp.png`,
    ],
    galleryItems: [
      {
        src: `${P}/contracts/zyvo-erp-b2b-client-contracts-templates.png`,
        alt: 'ZYVO Client Contracts workspace for drafting, templating, and issuing numbered commercial PDF agreements',
        caption: 'Reusable contract templates & numbered commercial PDF agreements',
      },
      {
        src: `${P}/subscriptions/zyvo-erp-recurring-customer-subscriptions-stripe.png`,
        alt: 'ZYVO recurring retainer subscriptions paired with B2B service contracts',
        caption: 'Pair service agreements with automated monthly retainer billing',
      },
      {
        src: `${P}/crm/zyvo-erp-crm-customer-360-directory-whatsapp.png`,
        alt: 'ZYVO B2B company and individual client records linked to contracts',
        caption: 'Access contracts directly from every B2B client 360 profile',
      },
    ],
  },
  'marketing-analytics': {
    hero: `${P}/marketing/zyvo-erp-email-marketing-campaigns-automation.png`,
    alt: 'ZYVO Omnichannel Marketing & Analytics hub uniting Email campaigns, two-way SMS, WhatsApp reports, and Google Business SEO',
    gallery: [
      `${P}/marketing/zyvo-erp-email-marketing-campaigns-automation.png`,
      `${P}/marketing/zyvo-erp-sms-marketing-campaigns-webhooks.png`,
      `${P}/whatsapp/zyvo-erp-whatsapp-analytics-performance-reports.png`,
      `${P}/ai-marketing/zyvo-erp-google-business-profile-local-seo.png`,
    ],
    galleryItems: [
      {
        src: `${P}/marketing/zyvo-erp-email-marketing-campaigns-automation.png`,
        alt: 'ZYVO Connect Email Marketing campaigns, templates, automations, and delivery tracking',
        caption: 'Email campaigns, templates & automated lifecycle triggers',
      },
      {
        src: `${P}/marketing/zyvo-erp-sms-marketing-campaigns-webhooks.png`,
        alt: 'ZYVO Connect SMS Marketing campaigns with 100% response rate tracking and inbound webhooks',
        caption: 'High-converting SMS broadcasts with real-time reply metrics',
      },
      {
        src: `${P}/whatsapp/zyvo-erp-whatsapp-analytics-performance-reports.png`,
        alt: 'ZYVO WhatsApp vs. group campaign performance comparison charts',
        caption: 'Cross-channel WhatsApp & campaign conversion analytics',
      },
      {
        src: `${P}/ai-marketing/zyvo-erp-google-business-profile-local-seo.png`,
        alt: 'ZYVO Google Search & Maps presence and review management',
        caption: 'Local Google Search & Maps visibility and review responses',
      },
    ],
  },
  'api-developer-platform': {
    hero: `${P}/developers/zyvo-erp-public-rest-api-developer-documentation.png`,
    alt: 'ZYVO Developer Platform & Public REST API with 18 integration guides, Multi-Company consolidation endpoints, Accounting API, and HMAC Webhooks',
    gallery: [
      `${P}/developers/zyvo-erp-public-rest-api-developer-documentation.png`,
      `${P}/developers/zyvo-erp-multi-company-consolidation-accounting-api.png`,
      `${P}/developers/zyvo-erp-partner-hmac-push-webhooks.png`,
    ],
    galleryItems: [
      {
        src: `${P}/developers/zyvo-erp-public-rest-api-developer-documentation.png`,
        alt: 'ZYVO Public REST API & Developer Documentation hub featuring 18 endpoint guides for Site API, Multi-Company API, and Stripe deposits',
        caption: '18 public REST API specifications for storefronts, bookings & BI',
      },
      {
        src: `${P}/developers/zyvo-erp-multi-company-consolidation-accounting-api.png`,
        alt: 'ZYVO Multi-Company API key generator consolidating sales, inventory, HR, finance, and accounting across linked subsidiaries',
        caption: 'Multi-company group consolidation & external accounting API keys',
      },
      {
        src: `${P}/developers/zyvo-erp-partner-hmac-push-webhooks.png`,
        alt: 'ZYVO Partner HMAC Push Webhooks streaming real-time customer, product, sales, and purchase events with delivery logs',
        caption: 'Signed HMAC-SHA256 outbound webhooks with real-time delivery logs',
      },
    ],
  },
};

/** Homepage hero — flagship live ZYVO POS checkout with active USD cart */
export const HOMEPAGE_HERO_IMAGE = MODULE_IMAGE_REGISTRY['point-of-sale'].hero;
export const HOMEPAGE_HERO_ALT =
  'ZYVO ERP Cloud Point of Sale (POS) — fast checkout with active USD order, inventory sync, WhatsApp CRM, and AI Assistant';

export const INTEGRATIONS_HERO_IMAGE = MODULE_IMAGE_REGISTRY['meta-facebook-shopping'].hero;
export const INTEGRATIONS_HERO_ALT =
  'ZYVO Omnichannel Integrations — Meta Business, WhatsApp Cloud API, Facebook Shopping, Stripe, CJ Dropshipping, and REST API';

/** Virtual store mobile — for mobile product showcase */
export const MOBILE_APP_HERO_IMAGE = `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-home-page.jpeg`;
export const MOBILE_APP_HERO_ALT =
  'ZYVO mobile storefront — responsive e-commerce home page synced with ZYVO ERP inventory';

export function getModuleImages(slug: MarketModuleSlug): ModuleImageSet {
  return MODULE_IMAGE_REGISTRY[slug] ?? MODULE_IMAGE_REGISTRY['point-of-sale'];
}

export function getModuleHeroImage(slug: MarketModuleSlug): string {
  return getModuleImages(slug).hero;
}

export function getModuleHeroAlt(slug: MarketModuleSlug): string {
  return getModuleImages(slug).alt;
}

/** Map US product-showcase ids to exact module image sets */
const PRODUCT_ID_TO_SLUG: Record<string, MarketModuleSlug | 'mobile-app'> = {
  pos: 'point-of-sale',
  whatsapp: 'whatsapp-business-hub',
  ai: 'ai-marketing-studio',
  crm: 'crm-sales-pipeline',
  inventory: 'inventory-management',
  invoicing: 'invoicing',
  finance: 'financial-management',
  marketplace: 'marketplace',
  dropshipping: 'dropshipping',
  telephony: 'cloud-telephony-video',
  employees: 'employee-management',
  queues: 'customer-queue-management',
  restaurant: 'restaurant-pos',
  reports: 'invoicing',
  api: 'api-developer-platform',
  mobile: 'mobile-app',
};

export function getProductModuleImage(productId: string): ModuleImageSet | undefined {
  const mapping = PRODUCT_ID_TO_SLUG[productId];
  if (mapping === 'mobile-app') {
    return {
      hero: MOBILE_APP_HERO_IMAGE,
      alt: MOBILE_APP_HERO_ALT,
      gallery: [
        MOBILE_APP_HERO_IMAGE,
        `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-product-page.jpeg`,
        `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-cart-page.jpeg`,
        `${P}/virtual-store/mobile/zyvo-virtual-store-mobile-checkout-page.jpeg`,
      ],
    };
  }
  return mapping ? MODULE_IMAGE_REGISTRY[mapping] : undefined;
}

/** Map market feature titles (FR) to module slugs for localized pages */
const FEATURE_TITLE_SLUGS: Record<string, MarketModuleSlug> = {
  'caisse (pos) rapide': 'point-of-sale',
  'inventaire & stock': 'inventory-management',
  'clients & fidélité': 'crm-sales-pipeline',
  'whatsapp business & ia': 'whatsapp-business-hub',
  'employés & permissions': 'employee-management',
  "rendez-vous & file d'attente": 'scheduling',
  'comptabilité & rapports': 'financial-management',
  'marketplace & e-commerce': 'marketplace',
};

export function getFeatureModuleSlug(title: string): MarketModuleSlug | undefined {
  return FEATURE_TITLE_SLUGS[title.toLowerCase().trim()];
}

/** Curated highlights for homepage module bento grid */
export const HOMEPAGE_MODULE_HIGHLIGHTS: MarketModuleSlug[] = [
  'point-of-sale',
  'whatsapp-business-hub',
  'ai-marketing-studio',
  'financial-management',
  'inventory-management',
  'marketplace',
  'crm-sales-pipeline',
  'dropshipping',
  'cloud-telephony-video',
];
