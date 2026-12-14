import type { LucideIcon } from 'lucide-react';
import {
  ShoppingCart,
  UtensilsCrossed,
  MessageCircle,
  Sparkles,
  Store,
  UserCheck,
  PhoneCall,
  Package,
  FileText,
  Repeat,
  CreditCard,
  Globe,
  Compass,
  Boxes,
  Users,
  Calendar,
  ListOrdered,
  Truck,
  ShoppingBag,
  FileSignature,
  BarChart3,
  Code2,
} from 'lucide-react';
import type { MarketModuleSlug } from './markets/market-modules';

export interface SolutionWorkflowStep {
  title: string;
  description: string;
}

export interface SolutionKpi {
  metric: string;
  label: string;
  detail: string;
}

export interface SolutionFaq {
  question: string;
  answer: string;
}

export interface Solution {
  slug: MarketModuleSlug;
  title: string;
  shortTitle: string;
  description: string;
  overviewLead: string;
  category: 'Sales & POS' | 'WhatsApp & AI' | 'Operations & Stock' | 'Finance & Billing' | 'HR & Telephony' | 'Developer & API';
  isNew?: boolean;
  icon: LucideIcon;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  benefits: string[];
  features: string[];
  useCases: string[];
  workflowSteps: SolutionWorkflowStep[];
  kpis: SolutionKpi[];
  faqs: SolutionFaq[];
  relatedSlugs: MarketModuleSlug[];
}

export const solutions: Solution[] = [
  {
    slug: 'point-of-sale',
    title: 'Cloud Point of Sale (POS) & Offline Checkout System',
    shortTitle: 'Point of Sale (POS)',
    description:
      'High-speed touch checkout with offline PWA resilience, barcode scanning, multi-register sessions, and real-time inventory & tax sync.',
    overviewLead:
      'Built for high-volume counters, multi-register stores, and mobile sales teams, ZYVO POS processes multi-item carts in seconds while automatically updating stock levels, customer profiles, sales tax, and treasury drawers.',
    category: 'Sales & POS',
    icon: ShoppingCart,
    metaTitle: 'Cloud Point of Sale (POS) Software with Offline Mode | ZYVO ERP',
    metaDescription:
      'Fast cloud POS software for US & international businesses. Touch checkout, offline PWA mode, barcode scanning, multi-register cash sessions, and real-time inventory sync.',
    keywords:
      'cloud POS software, point of sale system USA, retail POS offline mode, multi-register POS, small business checkout software, ZYVO POS',
    benefits: [
      'Ring up multi-item orders in under 5 seconds with barcode or visual touch cards',
      'Keep selling during internet drops with built-in Offline PWA mode and automatic sync',
      'Eliminate end-of-day cash discrepancies with per-cashier session locks and drawer audits',
      'Automatically deduct sold SKUs from warehouse stock and post revenue to Treasury',
    ],
    features: [
      'Visual product catalog with category pills, favorites, and instant SKU search',
      'Active order cart with line-item discounts, custom pricing, and US sales tax / VAT calculation',
      'PIN security lock screen and granular cashier discount/refund permissions',
      'Multi-register session management (open, suspend, cash entry/output, Z-report close)',
      'Split payments across credit cards, Stripe, cash, and mobile wallets',
      'Thermal ESC/POS receipt printing and digital WhatsApp/email receipts',
      'Offline IndexedDB/PWA checkout recovery with zero lost transactions',
    ],
    useCases: [
      'Retail boutiques, electronics, and specialty stores',
      'Cosmetics, wellness, and beauty supply counters',
      'Supermarkets, convenience stores, and mini-marts',
      'Multi-branch retail chains and pop-up counters',
    ],
    workflowSteps: [
      {
        title: 'Open a Cashier Session',
        description: 'Launch a named register session with opening float, assigned cashier permissions, and connected thermal printer.',
      },
      {
        title: 'Scan or Tap Products',
        description: 'Add items via USB/Bluetooth barcode scanner or visual category tiles; taxes, variants, and promotions calculate live.',
      },
      {
        title: 'Accept Any Payment & Sync',
        description: 'Collect card, cash, or split payment—stock, customer loyalty history, and treasury balances update immediately.',
      },
    ],
    kpis: [
      { metric: '< 5 sec', label: 'Average Checkout Time', detail: 'Touch keypad, quick filters, and instant barcode lookup.' },
      { metric: '100%', label: 'Offline Continuity', detail: 'PWA local storage keeps registers running when Wi-Fi drops.' },
      { metric: 'Real-Time', label: 'Inventory & Tax Sync', detail: 'Every receipt updates stock valuation and fiscal ledgers.' },
    ],
    faqs: [
      {
        question: 'Does ZYVO POS keep working if our store internet goes offline?',
        answer: 'Yes. ZYVO includes a built-in Offline PWA engine that caches your active product catalog locally so cashiers can continue ringing up sales and sync automatically once connectivity returns.',
      },
      {
        question: 'What hardware does ZYVO POS run on?',
        answer: 'ZYVO POS runs in any modern browser on Windows PCs, Macs, iPads, Android tablets, and touchscreen terminals, and supports standard USB/Bluetooth barcode scanners and 80mm ESC/POS thermal receipt printers.',
      },
      {
        question: 'Can I restrict cashiers from issuing refunds or changing prices?',
        answer: 'Yes. Role-based permissions and PIN register locks let managers control who can apply discounts, void lines, view profit margins, or close cash drawers.',
      },
    ],
    relatedSlugs: ['restaurant-pos', 'inventory-management', 'invoicing', 'customer-queue-management'],
  },
  {
    slug: 'restaurant-pos',
    title: 'Restaurant POS, Table Management & Kitchen Display (KDS)',
    shortTitle: 'Restaurant POS & KDS',
    description:
      'Manage dining rooms, table turns, takeaway counters, reservations, and live Kitchen Display screens from one hospitality platform.',
    overviewLead:
      'Purpose-built for full-service restaurants, cafés, lounges, and quick-service kitchens, ZYVO Restaurant POS connects front-of-house table maps directly to kitchen prep screens and ingredient stock.',
    category: 'Sales & POS',
    isNew: true,
    icon: UtensilsCrossed,
    metaTitle: 'Restaurant POS System with Table Management & Kitchen Display (KDS) | ZYVO',
    metaDescription:
      'All-in-one Restaurant POS with multi-room table maps, takeaway ordering, reservations, Kitchen Display System (KDS), and recipe stock deduction.',
    keywords:
      'restaurant POS system, kitchen display system KDS, restaurant table management software, takeaway POS, cafe POS software USA',
    benefits: [
      'Turn tables faster with live floor maps showing occupied, ordered, and billing status',
      'Eliminate lost paper tickets by routing table and takeaway orders straight to the Kitchen Display',
      'Handle dine-in, counter takeaway, and phone reservations inside a single session',
      'Track food cost automatically with composite recipe and ingredient consumption rules',
    ],
    features: [
      'Multi-room dining floor layout (Main Dining, Patio, VIP Lounge) with custom table capacities',
      'Dedicated Takeaway and counter-pickup order tab alongside dine-in tables',
      'Live Kitchen Display System (KDS) terminal sync with prep timers and completion status',
      'Built-in table reservations calendar and guest arrival workflow',
      'Split checks by seat, item, or custom amount with tip handling',
      'Derived ingredient consumption deducting raw stock automatically when dishes sell',
    ],
    useCases: [
      'Full-service restaurants, bistros, and steakhouses',
      'Fast-casual cafés, bakeries, and coffee shops',
      'Bars, lounges, and hotel dining outlets',
      'Ghost kitchens and multi-counter food halls',
    ],
    workflowSteps: [
      {
        title: 'Seat Guests or Open Takeaway',
        description: 'Tap any table on your room floor plan or switch to the Takeaway tab for walk-up and phone orders.',
      },
      {
        title: 'Fire Courses to Kitchen (KDS)',
        description: 'Orders sync instantly to the Kitchen Display screen so chefs prepare items in exact priority order.',
      },
      {
        title: 'Split, Settle & Deduct Ingredients',
        description: 'Close the check by card or cash while ZYVO deducts recipe ingredients and logs server sales.',
      },
    ],
    kpis: [
      { metric: 'Zero', label: 'Lost Kitchen Tickets', detail: 'Instant digital routing from table tablet to Kitchen Display.' },
      { metric: '3 Modes', label: 'Tables, Takeaway & Reservations', detail: 'Unified hospitality bar without switching apps.' },
      { metric: 'Live', label: 'Recipe Cost Tracking', detail: 'Composite product consumption protects food margins.' },
    ],
    faqs: [
      {
        question: 'Can we run both a retail counter and a restaurant floor in the same ZYVO account?',
        answer: 'Yes. ZYVO lets you run standard retail POS registers and dedicated Restaurant Table/Kitchen sessions simultaneously under the same company inventory and financial ledger.',
      },
      {
        question: 'Do kitchen staff need special proprietary hardware for the Kitchen Display?',
        answer: 'No. Any wall-mounted Android tablet, iPad, or touchscreen monitor can open the ZYVO Kitchen view and sync tickets in real time.',
      },
      {
        question: 'How does ZYVO track raw ingredients when a finished meal is sold?',
        answer: 'Using Composite Products and Derived Consumption, you define each dish recipe once and ZYVO automatically deducts the exact gram/unit quantities from stock.',
      },
    ],
    relatedSlugs: ['point-of-sale', 'inventory-management', 'employee-management', 'marketplace'],
  },
  {
    slug: 'whatsapp-business-hub',
    title: 'WhatsApp Business Hub — Unified Inbox, Mass Campaigns & Analytics',
    shortTitle: 'WhatsApp Business Hub',
    description:
      'Turn WhatsApp into an enterprise revenue channel with a shared Cloud API inbox, contact groups, template broadcasts, AI auto-replies, and conversion reports.',
    overviewLead:
      'Connect your official Meta WhatsApp Business Cloud API numbers directly to ZYVO ERP. Reply as a team, segment customers into smart groups, schedule high-converting template broadcasts, and measure every reply and sale.',
    category: 'WhatsApp & AI',
    isNew: true,
    icon: MessageCircle,
    metaTitle: 'WhatsApp Business CRM, Mass Broadcasts & Team Inbox | ZYVO ERP',
    metaDescription:
      'Official WhatsApp Business Cloud API hub built into ZYVO ERP. Multi-agent inbox, contact groups, bulk template campaigns, AI chatbot, and performance analytics.',
    keywords:
      'WhatsApp Business CRM, WhatsApp Cloud API inbox, WhatsApp mass broadcast software, WhatsApp marketing analytics, ERP WhatsApp integration',
    benefits: [
      'Centralize every customer WhatsApp chat in one multi-agent inbox linked to ERP orders and invoices',
      'Launch compliant mass WhatsApp campaigns using Meta-approved templates and scheduled queues',
      'Organize contacts into reusable WhatsApp Groups synced automatically with CRM, Email, and SMS',
      'Measure real delivery, read, and reply rates across 1-to-1 chats and bulk group broadcasts',
    ],
    features: [
      'Multi-number official Meta WhatsApp Cloud API connection & webhook health monitor',
      'Shared team inbox with customer billing lookup, catalog product sharing, and invoice PDF sending',
      'Cross-module WhatsApp Contact Groups synced with CRM customers, Email, and SMS lists',
      'Campaign Queue & Scheduled Sends manager with live progress and per-dispatch reply tracking',
      'WhatsApp Intelligence & Strategy dashboard (7d, 30d, 90d delivery, read, and reply charts)',
      'Autonomous DeepSeek AI WhatsApp agent with human handoff and business-hours scheduling',
    ],
    useCases: [
      'Retail & e-commerce brands running promotional product drops',
      'Service businesses confirming bookings and sending payment links',
      'B2B distributors taking repeat orders and sharing invoices on WhatsApp',
      'Multi-agent customer support and inside sales teams',
    ],
    workflowSteps: [
      {
        title: 'Connect Official WhatsApp Cloud API',
        description: 'Link your Meta Business account and verified sender numbers in minutes with guided OAuth setup.',
      },
      {
        title: 'Segment Groups & Schedule Broadcasts',
        description: 'Build dynamic customer groups from ERP purchase history and schedule approved template campaigns.',
      },
      {
        title: 'Convert Chats into Paid Invoices',
        description: 'Let the AI agent answer routine catalog questions 24/7 while reps close deals and send invoices inside the chat.',
      },
    ],
    kpis: [
      { metric: '95%+', label: 'Message Open Visibility', detail: 'Reach customers directly on their primary messaging app.' },
      { metric: '24/7', label: 'AI ERP Context Replies', detail: 'Automated catalog, order status, and cart recovery responses.' },
      { metric: '360°', label: 'Unified Contact Sync', detail: 'Groups shared seamlessly across WhatsApp, CRM, Email & SMS.' },
    ],
    faqs: [
      {
        question: 'Does ZYVO use the official Meta WhatsApp Business Cloud API?',
        answer: 'Yes. ZYVO connects directly to Meta Business and the official WhatsApp Cloud API, supporting verified sender numbers, Meta-approved message templates, and compliant bulk campaign queues.',
      },
      {
        question: 'Can my sales reps create an invoice or share products without leaving the WhatsApp inbox?',
        answer: 'Yes. Agents can look up the contact’s ERP customer record, share live catalog items, link or create a customer profile, and dispatch invoices directly inside the conversation.',
      },
      {
        question: 'Are WhatsApp Contact Groups shared with other marketing channels?',
        answer: 'Yes. When you organize a group once in ZYVO, it is immediately available across Customers, WhatsApp Campaigns, Email Marketing, and SMS Marketing.',
      },
    ],
    relatedSlugs: ['ai-marketing-studio', 'meta-facebook-shopping', 'crm-sales-pipeline', 'marketing-analytics'],
  },
  {
    slug: 'ai-marketing-studio',
    title: 'AI Marketing Studio, WhatsApp AI Agent & Conversational Copilot',
    shortTitle: 'AI Marketing & Copilot',
    description:
      'Automate customer acquisition and support with an ERP-aware WhatsApp AI agent, voice/chat workspace copilot, Google Business SEO, Email, and SMS.',
    overviewLead:
      'ZYVO embeds practical AI directly where revenue happens: an autonomous conversational sales agent trained on your live ERP catalog and orders, a voice-enabled AI Assistant on every screen, and automated local search & lifecycle outreach.',
    category: 'WhatsApp & AI',
    isNew: true,
    icon: Sparkles,
    metaTitle: 'AI Marketing Automation, WhatsApp AI Agent & ERP Copilot | ZYVO',
    metaDescription:
      'Grow faster with ZYVO AI: ERP-connected WhatsApp AI sales agent, proactive cart recovery, voice & chat ERP copilot, and Google Business Profile local SEO.',
    keywords:
      'AI marketing software, WhatsApp AI sales agent, ERP AI copilot, automated cart recovery WhatsApp, Google Business Profile management software',
    benefits: [
      'Deploy a 24/7 AI sales & support agent that knows your live product stock, prices, and order statuses',
      'Recover abandoned carts, unpaid invoices, and pending deliveries with proactive AI follow-ups',
      'Dominate local Google Search & Google Maps by managing posts, offers, reviews, and Q&A inside ZYVO',
      'Empower every employee with a built-in voice and text ZYVO AI Assistant on any ERP screen',
    ],
    features: [
      'Smart WhatsApp AI Automation with Knowledge Base, Business Hours schedule, and live Simulator',
      'Seamless AI-to-human handoff queue with latency and resolution monitoring',
      'Proactive segmented follow-ups for cart recovery, subscription renewals, and delivery updates',
      'In-app ZYVO AI Assistant supporting continuous voice and text guidance across modules',
      'Google Business Profile & Maps hub (hours, promotional posts, review templates, photo gallery)',
      'Coordinated Email & SMS campaign triggers from a single marketing workspace',
    ],
    useCases: [
      'Online stores automating pre-sales Q&A and abandoned cart recovery',
      'Local clinics, salons, and restaurants boosting Google Maps rankings & reviews',
      'Lean operations teams scaling customer responses without hiring night shifts',
      'Multi-branch businesses standardizing brand answers and knowledge bases',
    ],
    workflowSteps: [
      {
        title: 'Train Your AI on ERP Context',
        description: 'Enable catalog, order, and payment context plus custom knowledge documents and operating hours.',
      },
      {
        title: 'Test in the Built-In Simulator',
        description: 'Validate answers, tone, languages, and human-escalation triggers before activating live webhook replies.',
      },
      {
        title: 'Activate Proactive Growth',
        description: 'Turn on automated follow-up segments and publish local Google Maps offers to capture high-intent buyers.',
      },
    ],
    kpis: [
      { metric: '< 2 sec', label: 'AI First-Response Latency', detail: 'Instant accurate answers during and outside business hours.' },
      { metric: '4 Languages', label: 'Multilingual AI & UI', detail: 'Serve customers naturally in English, French, Spanish, or Portuguese.' },
      { metric: 'Zero Copy-Paste', label: 'Live ERP Data Grounding', detail: 'Reads real stock, prices, and order statuses automatically.' },
    ],
    faqs: [
      {
        question: 'How is ZYVO’s AI agent different from a generic website chatbot?',
        answer: 'Generic chatbots only read static FAQs. ZYVO’s AI agent has secure access to your live ERP context—including catalog availability, pricing, customer orders, and payment status—and escalates complex requests cleanly to your human inbox.',
      },
      {
        question: 'Can I test the AI agent safely before letting it reply to real customers?',
        answer: 'Yes. The AI Automation module includes a dedicated Simulator tab, conversation logs, language controls, and business-hours rules so you only go live when 100% satisfied.',
      },
      {
        question: 'Does ZYVO also help our business rank higher on Google Maps?',
        answer: 'Yes. The built-in Google Business module lets you update hours, publish local offers and events, reply to customer reviews with templates, and track Maps call/direction impressions.',
      },
    ],
    relatedSlugs: ['whatsapp-business-hub', 'meta-facebook-shopping', 'marketing-analytics', 'crm-sales-pipeline'],
  },
  {
    slug: 'meta-facebook-shopping',
    title: 'Meta Business, Facebook Pages & Facebook Shopping Sync',
    shortTitle: 'Meta & Facebook Shopping',
    description:
      'Synchronize your ERP product catalog with Facebook Shops, Instagram Shopping, and WhatsApp Catalogs while managing Pages, posts, and comments.',
    overviewLead:
      'Stop maintaining duplicate spreadsheets for social commerce. ZYVO links your live ERP inventory, product photos, prices, and collections directly to Meta Catalogs, Facebook Pages, Instagram, and Messenger.',
    category: 'WhatsApp & AI',
    isNew: true,
    icon: Store,
    metaTitle: 'Facebook Shopping Catalog Sync & Meta Business Hub | ZYVO ERP',
    metaDescription:
      'Sync ERP inventory, prices, and collections to Facebook Shops, Instagram Shopping, and WhatsApp Catalogs. Manage Facebook Pages, posts, and comments in ZYVO.',
    keywords:
      'Facebook Shopping ERP sync, Meta catalog management software, Instagram Shopping inventory sync, Facebook Pages management tool, social commerce ERP',
    benefits: [
      'Keep Facebook, Instagram, and WhatsApp product catalogs 100% accurate as POS & online stock changes',
      'Publish posts, schedule editorial calendars, and moderate Facebook Page comments from one workspace',
      'Create curated Meta product collections and diagnose catalog sync health in real time',
      'Share synced catalog items directly inside WhatsApp and Messenger conversations to close social sales',
    ],
    features: [
      'Centralized Meta Business Workspace connecting Pages, Catalogs, Shops, Messenger, Instagram, and Ads',
      'One-click Meta Catalog creation, SKU synchronization, and catalog reconciliation/repair tools',
      'Product set & collection builder for seasonal campaigns and Instagram Shopping tags',
      'Facebook Pages hub with post composer, scheduled publishing calendar, media library, and page insights',
      'Real-time comment moderation (reply, like, hide/unhide, delete) with webhook automation',
      'Instagram Shopping eligibility diagnostics and WhatsApp catalog linking',
    ],
    useCases: [
      'Fashion, beauty, and electronics retailers selling on Facebook & Instagram',
      'Multi-brand merchants managing multiple Meta product catalogs',
      'Social-first D2C brands combining reels/posts with instant WhatsApp checkout',
      'Retailers tired of overselling out-of-stock items on social shops',
    ],
    workflowSteps: [
      {
        title: 'Connect Meta Business via OAuth',
        description: 'Authorize your Facebook Pages, Instagram Business profile, and Meta Business Manager in one guided flow.',
      },
      {
        title: 'Sync ERP Products & Collections',
        description: 'Push selected SKUs, prices, images, and collections to Meta Catalogs with automated reconciliation.',
      },
      {
        title: 'Publish, Moderate & Sell',
        description: 'Schedule social posts, respond to comments/DMs, and fulfill social orders directly from ZYVO ERP.',
      },
    ],
    kpis: [
      { metric: '1-Click', label: 'ERP → Meta Catalog Sync', detail: 'Eliminate manual CSV uploads to Meta Commerce Manager.' },
      { metric: '3 Channels', label: 'Facebook, Instagram & WhatsApp', detail: 'One product catalog powers every Meta storefront.' },
      { metric: 'Live', label: 'Catalog Health & Repair', detail: 'Built-in diagnostics catch missing fields or stock mismatches.' },
    ],
    faqs: [
      {
        question: 'When an item sells out at our physical POS counter, does Facebook Shopping update?',
        answer: 'Yes. Because Meta Catalogs are linked directly to your ZYVO ERP inventory, stock changes and price updates propagate without manual CSV exports.',
      },
      {
        question: 'Can we manage Facebook Page comments and scheduled posts inside ZYVO?',
        answer: 'Yes. The Facebook Pages workspace includes post publishing, scheduled editorial calendars, media management, page insights, and full comment moderation.',
      },
      {
        question: 'Can we link the same Meta Catalog to WhatsApp Business?',
        answer: 'Yes. ZYVO includes built-in WhatsApp catalog linking and lets agents share catalog products directly into customer chats.',
      },
    ],
    relatedSlugs: ['whatsapp-business-hub', 'online-store', 'ai-marketing-studio', 'marketplace'],
  },
  {
    slug: 'crm-sales-pipeline',
    title: 'CRM, Customer 360° & Revenue Lifecycle Management',
    shortTitle: 'CRM & Customer 360°',
    description:
      'Unify B2B companies and individual buyers with full order history, open receivables, QR signup links, dynamic segmentation, and 1-click WhatsApp outreach.',
    overviewLead:
      'Unlike standalone CRMs disconnected from billing, ZYVO CRM gives your team true Customer 360° intelligence: every POS purchase, B2B invoice, subscription, open balance, contract, and WhatsApp/SMS touchpoint lives on one record.',
    category: 'WhatsApp & AI',
    isNew: true,
    icon: UserCheck,
    metaTitle: 'Integrated ERP CRM & Customer 360 Software | ZYVO',
    metaDescription:
      'Manage B2B & retail customers with real purchase history, open receivables, QR signup links, customer groups, and 1-click WhatsApp/SMS follow-ups in ZYVO CRM.',
    keywords:
      'ERP CRM software, customer 360 small business, retail and B2B CRM, WhatsApp CRM integration, customer segmentation software USA',
    benefits: [
      'See every client’s lifetime revenue, average ticket, invoices, POS receipts, and unpaid balances instantly',
      'Capture new customers effortlessly in-store or online via shareable QR signup links and CSV imports',
      'Segment individuals and B2B accounts into Customer Groups for VIP pricing and targeted broadcasts',
      'Launch 1-click WhatsApp, SMS, or email follow-ups straight from the customer directory',
    ],
    features: [
      'Unified Individuals & B2B Companies directory with tax IDs, credit balances, and loyalty tiers',
      'Self-service Customer Signup Link & QR Code generator for instant counter or event lead capture',
      'Dynamic Customer Groups shared automatically across Promotions, WhatsApp, Email, and SMS',
      'Executive Customer Reports tracking sales volume, new vs. repeat buyers, average ticket, and lifecycle',
      'Direct links to Client Contracts, Recurring Subscriptions, and Open Accounts Receivable aging',
      'One-click WhatsApp chat trigger and performance drill-down on every customer row',
    ],
    useCases: [
      'B2B wholesalers and distributors managing account receivables and repeat buyers',
      'Retailers & salons building VIP loyalty groups and SMS/WhatsApp retention',
      'Service agencies managing client contracts, retainers, and billing history',
      'Multi-channel businesses unifying POS walk-ins and online store buyers',
    ],
    workflowSteps: [
      {
        title: 'Capture Leads & Buyers Automatically',
        description: 'Every POS checkout, online order, QR scan, or WhatsApp inquiry enriches your central customer base.',
      },
      {
        title: 'Segment by Value & Group',
        description: 'Organize buyers into B2B tiers or interest groups and monitor average ticket and purchase frequency.',
      },
      {
        title: 'Re-Engage & Collect Faster',
        description: 'Trigger personalized WhatsApp, SMS, or email campaigns—or follow up on open receivables in one click.',
      },
    ],
    kpis: [
      { metric: '360°', label: 'Billing + POS + Chat History', detail: 'Zero data silos between sales reps and finance.' },
      { metric: '1-Click', label: 'WhatsApp & QR Onboarding', detail: 'Instant customer capture and direct messaging.' },
      { metric: 'Live', label: 'Avg Ticket & AR Visibility', detail: 'Spot top buyers and overdue accounts immediately.' },
    ],
    faqs: [
      {
        question: 'Do I need to sync ZYVO CRM with my invoicing or POS software?',
        answer: 'No sync or third-party connector is required. ZYVO CRM shares the exact same database as POS, Invoicing, Subscriptions, Contracts, and WhatsApp.',
      },
      {
        question: 'How does the Customer Signup Link / QR Code work?',
        answer: 'ZYVO generates a branded signup link and printable QR code so walk-in shoppers or event leads can register their own contact details straight into your CRM.',
      },
      {
        question: 'Can we track both B2B corporate clients and individual consumers?',
        answer: 'Yes. ZYVO distinguishes Individuals and Companies (with EIN/tax IDs, corporate contracts, and open AR tracking) and provides dedicated KPI filters for both.',
      },
    ],
    relatedSlugs: ['whatsapp-business-hub', 'contracts-agreements', 'invoicing', 'recurring-billing-subscriptions'],
  },
  {
    slug: 'cloud-telephony-video',
    title: 'Cloud Telephony, WebRTC Softphone & HD Video Conferencing',
    shortTitle: 'Cloud Telephony & Video',
    description:
      'Place and receive business phone calls directly in your browser with virtual numbers, spend controls, call logs, and instant Meet-style HD video rooms.',
    overviewLead:
      'Eliminate desk phones and disconnected Zoom links. ZYVO Connect equips your sales and support teams with carrier-grade Cloud Telephony (powered by Telnyx WebRTC) and built-in HD Video Conferencing with guest waiting rooms.',
    category: 'HR & Telephony',
    isNew: true,
    icon: PhoneCall,
    metaTitle: 'Cloud Telephony, Browser WebRTC Softphone & Video Conferencing | ZYVO',
    metaDescription:
      'Manage virtual business phone lines, place browser WebRTC softphone calls, track call history, and host HD client video conferences with waiting rooms in ZYVO.',
    keywords:
      'cloud telephony ERP, WebRTC browser softphone, business phone lines software, built-in video conferencing ERP, Telnyx softphone integration',
    benefits: [
      'Answer inbound calls and dial customers from any browser tab with the built-in WebRTC softphone',
      'Assign dedicated Caller ID phone numbers, operator permissions, and prepaid wallet spend protection',
      'Host instant HD video & audio meetings with external guests via secure browser links and waiting rooms',
      'Keep full visibility over team call volume, call history, line tariffs, and operator activity',
    ],
    features: [
      'Guided 5-step Cloud Telephony setup with encrypted provider credentials and spend protection',
      'Browser-native WebRTC Softphone requiring zero desktop downloads or SIP hardware',
      'Phone Lines & Numbers manager for outbound Caller ID and inbound team routing',
      'Prepaid Wallet & Tariffs control preventing unexpected telecom bill shocks',
      'Meet-style HD Video & Audio Conferencing with moderated Waiting Room admission for external guests',
      'Push notifications so team members never miss incoming voice or video calls',
    ],
    useCases: [
      'Inside sales and customer support desks handling high daily call volume',
      'Remote and hybrid teams sharing virtual company phone numbers',
      'Consultants, clinics, and account managers hosting client video consultations',
      'Multi-branch companies unifying internal team voice/video and external phone lines',
    ],
    workflowSteps: [
      {
        title: 'Assign Virtual Business Numbers',
        description: 'Activate Cloud Telephony, assign local or toll-free Caller ID lines, and authorize team operators.',
      },
      {
        title: 'Call via Browser Softphone',
        description: 'Place outbound calls and answer inbound customer calls directly inside ZYVO with live usage tracking.',
      },
      {
        title: 'Launch HD Video Rooms',
        description: 'Create a titled video conference in one click, share the guest link, and admit attendees from the Waiting Room.',
      },
    ],
    kpis: [
      { metric: '0 Hardware', label: '100% Browser WebRTC', detail: 'No physical PBX boxes or SIP desk phones needed.' },
      { metric: 'Built-In', label: 'Spend & Tariff Protection', detail: 'Real-time wallet balance and operator permissions.' },
      { metric: 'HD Meet', label: 'Guest Waiting Rooms', detail: 'Host client video meetings without paying for extra tools.' },
    ],
    faqs: [
      {
        question: 'Do employees need to install software to make phone calls or join video meetings?',
        answer: 'No. Both the ZYVO Cloud Telephony softphone and Calls & Conferences video rooms run natively in modern desktop and mobile browsers using WebRTC.',
      },
      {
        question: 'Can external clients join a ZYVO video conference without creating an ERP user account?',
        answer: 'Yes. External visitors join via a secure browser link and wait in the moderated Waiting Room until your host admits them.',
      },
      {
        question: 'How do we prevent unauthorized international call charges?',
        answer: 'ZYVO Telephony includes operator-level permissions and prepaid wallet tariff controls so outbound calling stays strictly within your approved budget.',
      },
    ],
    relatedSlugs: ['crm-sales-pipeline', 'whatsapp-business-hub', 'employee-management', 'scheduling'],
  },
  {
    slug: 'inventory-management',
    title: 'Multi-Warehouse Inventory, Valuation & Stock Control Software',
    shortTitle: 'Inventory Management',
    description:
      'Control SKUs, variants, composite bundles, barcode labels, expiration dates, inter-store transfers, and live profit margins across every warehouse.',
    overviewLead:
      'Gain exact, real-time visibility into what you own, where it sits, and how much profit it generates. ZYVO Inventory connects every POS register, online store, purchase order, and warehouse transfer into one auditable stock ledger.',
    category: 'Operations & Stock',
    icon: Package,
    metaTitle: 'Multi-Warehouse Inventory & Stock Management Software | ZYVO ERP',
    metaDescription:
      'Real-time inventory valuation, barcode printing, variants, composite bundles, expiry alerts, and inter-store stock transfers for retail & wholesale businesses.',
    keywords:
      'inventory management software, multi-warehouse stock control, barcode inventory system, stock valuation software, retail warehouse transfers USA',
    benefits: [
      'See live Total Sales Value, Acquisition Cost, and Estimated Profit Margin (%) across all stores',
      'Prevent stockouts and dead capital with automated low-stock, quarantine, and 60-day slow-mover alerts',
      'Track standard SKUs, size/color variants, composite product bundles, and recipe consumption',
      'Audit every single unit movement across sales, transfers, adjustments, and damaged/expired exits',
    ],
    features: [
      'Executive Stock Summary dashboard with valuation KPIs, profit rankings, and top/least-selling PDF reports',
      'Multi-store & multi-warehouse directory with controlled inter-warehouse transfer workflows',
      'Product catalog with barcode generation, thermal label printing, CSV/Excel import, and camera scan',
      'Expiration date alerts, quarantine stock flags, and impaired/damaged inventory write-off tracking',
      'Composite products (kits/bundles) and derived raw-material consumption rules',
      'Stock adjustments, internal-use stock exits, and full immutable movement history logs',
    ],
    useCases: [
      'Multi-store retail chains balancing stock across locations',
      'Wholesalers and importers tracking landed cost and warehouse margins',
      'Pharmacies, cosmetics, and food businesses monitoring lot expiration dates',
      'Omnichannel merchants syncing physical shelves with online & Meta catalogs',
    ],
    workflowSteps: [
      {
        title: 'Import Catalog & Print Barcodes',
        description: 'Create or bulk-import products with variants, costs, retail prices, expiry dates, and printable barcode labels.',
      },
      {
        title: 'Transfer & Replenish Stores',
        description: 'Move stock cleanly between central warehouses and retail branches with full user and transit accountability.',
      },
      {
        title: 'Optimize Capital & Margins',
        description: 'Use the Stock Summary and 60-day idle-stock alerts to discount slow movers and restock high-margin winners.',
      },
    ],
    kpis: [
      { metric: 'Live %', label: 'Portfolio Margin Visibility', detail: 'Instant Sales Value vs. Acquisition Cost comparison.' },
      { metric: 'Multi-Store', label: 'Controlled Transfers', detail: 'Track every unit moving between warehouses and shops.' },
      { metric: '100%', label: 'Movement Audit Trail', detail: 'Every sale, adjustment, expiry, and internal exit is logged.' },
    ],
    faqs: [
      {
        question: 'Can ZYVO track products that expire or become damaged?',
        answer: 'Yes. ZYVO includes dedicated Expiring Soon filters, quarantine flags, and an Impaired/Damaged Inventory ledger so write-offs are properly documented and deducted.',
      },
      {
        question: 'Does ZYVO support product kits, bundles, and variants?',
        answer: 'Yes. You can configure multi-attribute variants (such as size, color, or capacity) as well as Composite Products that bundle multiple items or deduct raw ingredients.',
      },
      {
        question: 'Can I export inventory valuation and top-selling stock reports?',
        answer: 'Yes. The Stock Summary dashboard exports formatted PDF and Excel reports for top-selling items, least-selling items, and complete warehouse valuations in one click.',
      },
    ],
    relatedSlugs: ['point-of-sale', 'purchasing', 'dropshipping', 'online-store'],
  },
  {
    slug: 'invoicing',
    title: 'Invoicing, Quotes, Tax Compliance & Payment Tracking Software',
    shortTitle: 'Invoicing & Billing',
    description:
      'Issue compliant B2B and retail invoices, quotes, delivery guides, and credit notes with Stripe online payment links and real-time profitability reports.',
    overviewLead:
      'From fast quotes to paid tax-compliant invoices, ZYVO Billing streamlines your entire order-to-cash cycle—supporting US Sales Tax, VAT/TVA rules, Stripe online card checkout, cash receipts, and granular margin reporting.',
    category: 'Finance & Billing',
    icon: FileText,
    metaTitle: 'Invoicing, Quotes & Billing Software with Online Payments | ZYVO',
    metaDescription:
      'Create professional invoices, quotes, delivery guides, and credit notes. Get paid faster with Stripe payment links, multi-method receipts, and live profit reports.',
    keywords:
      'invoicing software small business, B2B billing software USA, quote to invoice ERP, online payment invoices Stripe, credit notes and delivery guides',
    benefits: [
      'Convert quotes into confirmed invoices in seconds and collect online payments via Stripe',
      'Monitor Total Billed, Rest to Pay (AR), Paid count, and overdue customer alerts on one dashboard',
      'Issue compliant Credit Notes, Billing Notes, Delivery Guides, and promotional discounts',
      'Analyze exact gross profit (Sales vs. Purchase cost) across any custom date range with PDF/CSV export',
    ],
    features: [
      'Complete Invoices hub with Draft, Confirmed, and Paid lifecycle controls plus Quick Sale creation',
      'Dedicated Payments ledger reconciling Stripe online payments, bank transfers, cash, and Mobile Money',
      'One-click Credit Notes for partial or full refunds and Delivery Guides for shipped goods',
      'Promotions, coupon rules, and customer-group price lists',
      'Report of Billing analytics showing Total Sales, Total Purchases, Net Profit, and daily evolution charts',
      'Instant PDF invoice download, Excel export, and direct WhatsApp/email dispatch',
    ],
    useCases: [
      'B2B wholesalers, agencies, and commercial suppliers',
      'Contractors, consultants, and professional service firms',
      'Retail & e-commerce businesses issuing formal tax invoices',
      'Multi-country businesses managing USD, EUR, FCFA, or GNF billing',
    ],
    workflowSteps: [
      {
        title: 'Create Quote or Invoice',
        description: 'Select a customer, add catalog products or services with automatic tax rules, and issue a numbered document.',
      },
      {
        title: 'Collect Online or Counter Payment',
        description: 'Record cash/bank transfers or let clients pay online via Stripe—receipts generate and reconcile automatically.',
      },
      {
        title: 'Export Accountant-Ready Reports',
        description: 'Filter sales, taxes, and net profit by user, employee, customer, or period and export clean PDF/CSV ledgers.',
      },
    ],
    kpis: [
      { metric: '2x Faster', label: 'Receivables Collection', detail: 'Online Stripe links + instant WhatsApp invoice delivery.' },
      { metric: 'Live P&L', label: 'Sales vs. Cost Margin', detail: 'Built-in Billing Report tracks real profit on every sale.' },
      { metric: 'Full Cycle', label: 'Quotes → Invoices → Credit Notes', detail: 'Complete audit-ready commercial document suite.' },
    ],
    faqs: [
      {
        question: 'Does ZYVO support both US Sales Tax and international VAT / TVA?',
        answer: 'Yes. ZYVO supports US state/local sales tax configurations as well as VAT / TVA (such as 18% OHADA/SYSCOHADA TVA) with sequential document numbering and tax breakdowns.',
      },
      {
        question: 'Can customers pay an invoice partially or across multiple methods?',
        answer: 'Yes. ZYVO tracks exact Rest to Pay balances on every invoice, supports partial receipts, and offers a dedicated Installment Invoices module for scheduled payment plans.',
      },
      {
        question: 'How are refunds and invoice corrections handled?',
        answer: 'Instead of deleting accounting history, ZYVO issues formal numbered Credit Notes linked directly to the original invoice to keep your tax and treasury records audit-proof.',
      },
    ],
    relatedSlugs: ['recurring-billing-subscriptions', 'financial-management', 'contracts-agreements', 'crm-sales-pipeline'],
  },
  {
    slug: 'recurring-billing-subscriptions',
    title: 'Recurring Billing, Customer Subscriptions & Installment Plans',
    shortTitle: 'Subscriptions & Installments',
    description:
      'Automate predictable recurring revenue with daily, weekly, monthly, or yearly customer subscriptions, Stripe auto-debit, and installment invoices.',
    overviewLead:
      'Whether you sell monthly service retainers, membership plans, or high-ticket equipment financed over multiple payments, ZYVO automates recurring billing, Stripe card charging, payment links, and failed-payment alerts.',
    category: 'Finance & Billing',
    isNew: true,
    icon: Repeat,
    metaTitle: 'Recurring Billing, Subscription Management & Installment Invoices | ZYVO',
    metaDescription:
      'Automate monthly retainers, memberships, and installment payment plans with ZYVO. Optional Stripe auto-debit, MRR tracking, and automated invoice generation.',
    keywords:
      'recurring billing software, customer subscription management ERP, installment invoice software, Stripe recurring invoicing, MRR billing platform',
    benefits: [
      'Build predictable Monthly Recurring Revenue (MRR) with automated daily, weekly, monthly, or annual billing cycles',
      'Charge saved customer cards automatically via Stripe or send 1-click card setup links via email/WhatsApp',
      'Split large purchases into structured Installment Invoices with clear due dates and progress tracking',
      'Spot Past Due subscriptions immediately and trigger automated payment failure email notifications',
    ],
    features: [
      'Customer Subscriptions hub tracking Active, Stripe Active, Past Due, Cancelled, and live MRR KPIs',
      'Flexible billing intervals (every N days, weeks, months, or years) with optional Stripe auto-charge',
      'Self-service card onboarding links ("Awaiting card" → "Stripe active") sent directly to clients',
      'Installment Invoices manager for multi-payment financing schedules and progress tracking',
      'Automated invoice & receipt generation on every successful subscription renewal',
      'Automated lifecycle emails for subscription invoices and failed payment dunning',
    ],
    useCases: [
      'Marketing agencies, IT MSPs, and accounting firms on monthly retainers',
      'Gyms, wellness clinics, beauty memberships, and learning centers',
      'Equipment, furniture, and electronics retailers offering installment plans',
      'SaaS, maintenance, and property service providers',
    ],
    workflowSteps: [
      {
        title: 'Define Plan or Installment Schedule',
        description: 'Choose the customer, service/product, billing frequency (or installment count), and start date.',
      },
      {
        title: 'Link Stripe Auto-Debit or Manual Pay',
        description: 'Send a secure card-setup link for hands-off Stripe charging or collect via bank/Mobile Money.',
      },
      {
        title: 'Track MRR & Automated Renewals',
        description: 'ZYVO generates invoices, logs receipts, alerts on past-due cards, and updates your Treasury forecast.',
      },
    ],
    kpis: [
      { metric: 'Auto-Pilot', label: 'Stripe Card Renewals', detail: 'Invoices and receipts issue automatically every cycle.' },
      { metric: 'Flexible', label: 'Daily to Yearly + Installments', detail: 'Supports both ongoing retainers and fixed payment plans.' },
      { metric: 'Proactive', label: 'Past-Due Dunning Alerts', detail: 'Instant visibility and automated email notices on failed charges.' },
    ],
    faqs: [
      {
        question: 'Is Stripe required to use Customer Subscriptions or Installment Invoices?',
        answer: 'Stripe is optional. You can enable automatic Stripe card charging for hands-free renewals, or run manual/offline subscriptions paid via cash, bank transfer, or Mobile Money.',
      },
      {
        question: 'What happens if a customer’s subscription card payment fails?',
        answer: 'ZYVO flags the subscription status as Past Due on your dashboard and automatically dispatches a payment-failure notification email so the client can update their payment.',
      },
      {
        question: 'Can we combine a B2B client contract with a recurring subscription?',
        answer: 'Yes. Issue a formal numbered PDF agreement in Client Contracts and pair it with a monthly or annual Customer Subscription for automated billing.',
      },
    ],
    relatedSlugs: ['invoicing', 'contracts-agreements', 'financial-management', 'crm-sales-pipeline'],
  },
  {
    slug: 'financial-management',
    title: 'Treasury, Cash Flow Forecasting & Financial Intelligence Software',
    shortTitle: 'Treasury & Finance',
    description:
      'Command your company’s liquidity with real-time net profit, multi-bank & cash accounts, tax vault reserves, break-even tracking, and 90-day cash forecasts.',
    overviewLead:
      'Most small businesses confuse bank balance with spendable cash. ZYVO’s Financial Intelligence Center deducts pending taxes, payroll obligations, and supplier payables from your live bank & cash accounts so you always know your true free cash flow.',
    category: 'Finance & Billing',
    icon: CreditCard,
    metaTitle: 'Treasury, Cash Flow Forecasting & Financial Management Software | ZYVO',
    metaDescription:
      'Real-time CFO dashboard for growing businesses: bank & cash accounts, tax vault reserves, break-even analysis, expense tracking, and 30/60/90-day cash flow projections.',
    keywords:
      'treasury management software SMB, cash flow forecasting software, small business financial dashboard, multi-bank reconciliation ERP, break-even analysis tool',
    benefits: [
      'Know your True Spendable Cash with the Fiscal Vault (bank balance minus pending taxes, payroll & payables)',
      'Forecast liquidity 30, 60, and 90 days ahead by combining receivables, payroll, and supplier obligations',
      'Manage multiple bank accounts, Stripe payout accounts, cash drawers, and Mobile Money wallets in one ledger',
      'Spot overdue client invoices and 60+ day idle inventory capital with actionable recovery alerts',
    ],
    features: [
      'Financial Intelligence Center with Net Revenue, Operating Profit, Liquidity, and Net Financial Position',
      'Fiscal Vault & Free Cash calculator reserving sales tax/VAT, payroll taxes, and supplier payables',
      'Break-Even & Efficiency tracker measuring fixed-cost coverage, runway, and payroll-to-revenue ratio',
      '30 / 60 / 90-day Cash Flow Projection chart comparing expected inflows against outflows',
      'Multi-account Bank & Cash directory + consolidated Movements & Expenses ledger',
      'One-click PDF, Excel, and CSV financial exports for your accountant or board',
    ],
    useCases: [
      'Founders and CFOs managing multi-channel cash flow and tax reserves',
      'Multi-store retailers reconciling daily POS cash drawers with bank deposits',
      'Agencies and wholesalers monitoring break-even runway and overdue receivables',
      'International operators tracking USD, EUR, GNF, or FCFA accounts',
    ],
    workflowSteps: [
      {
        title: 'Configure Bank, Stripe & Cash Accounts',
        description: 'Set up your operating bank accounts, Stripe settlement account, Mobile Money wallets, and POS cash drawers.',
      },
      {
        title: 'Track Every Inflow & Expense Live',
        description: 'POS sales, invoice receipts, payroll runs, and recorded expenses post automatically to your Movements ledger.',
      },
      {
        title: 'Steer with Fiscal Vault & 90-Day Forecast',
        description: 'Protect tax and payroll reserves while acting early on overdue receivables and idle inventory alerts.',
      },
    ],
    kpis: [
      { metric: '30/60/90d', label: 'Cash Flow Projection', detail: 'Anticipate surpluses or shortfalls weeks in advance.' },
      { metric: 'Fiscal Vault', label: 'Tax & Payroll Ring-Fencing', detail: 'Never accidentally spend money owed to tax authorities.' },
      { metric: '1-Click', label: 'PDF / Excel / CSV Exports', detail: 'Clean accounting ledgers ready for external auditors.' },
    ],
    faqs: [
      {
        question: 'What is the Fiscal Vault & Free Cash widget in ZYVO Finance?',
        answer: 'It takes your total live bank and cash balances and subtracts collected taxes (Sales Tax/VAT + payroll taxes), pending salaries, and unpaid supplier bills to reveal your truly free cash.',
      },
      {
        question: 'Does ZYVO track operational expenses as well as sales revenue?',
        answer: 'Yes. You can categorize movement types, log recurring or one-off operating expenses, transfer funds between accounts, and filter every movement by origin module, user, or payment method.',
      },
      {
        question: 'Can my external CPA or accountant export our financial data?',
        answer: 'Yes. Every financial report and treasury movement ledger exports instantly to Excel, CSV, or PDF—and accounting firms can also connect via the ZYVO Accounting REST API.',
      },
    ],
    relatedSlugs: ['invoicing', 'recurring-billing-subscriptions', 'purchasing', 'api-developer-platform'],
  },
  {
    slug: 'online-store',
    title: 'E-Commerce Storefront & Public Order Links Synced with POS',
    shortTitle: 'Online Store',
    description:
      'Publish your ERP catalog to a mobile-first online store and shareable public order links—with live stock sync, Stripe/mobile checkout, and headless API keys.',
    overviewLead:
      'Launch digital sales without maintaining a separate e-commerce database. ZYVO Commerce OS lets you select which ERP products go live, share instant mobile order links on social media, or power custom storefronts via API.',
    category: 'Sales & POS',
    icon: Globe,
    metaTitle: 'E-Commerce Online Store Synced with POS & Inventory | ZYVO ERP',
    metaDescription:
      'Launch a mobile-optimized online store and public order links synced in real time with ZYVO POS & inventory. Zero double-entry, instant order fulfillment.',
    keywords:
      'POS synced online store, ERP e-commerce platform, mobile order link store, small business online catalog USA, headless commerce ERP',
    benefits: [
      'Publish existing ERP products to your online storefront in one click—no duplicate catalog maintenance',
      'Prevent overselling with real-time stock synchronization across your physical POS and online checkout',
      'Share mobile-optimized Public Order Links on Instagram, WhatsApp, TikTok, or QR table tents',
      'Connect custom external websites using built-in Store API keys and Site API endpoints',
    ],
    features: [
      'Commerce Products manager showing listed count, live stock status, base catalog value, and 1-click publish',
      'ZYVO Commerce OS hub managing multiple store domains, visitor metrics, leads, and store API keys',
      'Shareable Public Order Links with mobile-first category browsing, product pages, cart, and checkout',
      'Automatic order injection straight into ERP Billing, Inventory, and Logistics Kanban dispatch',
      'Support for product variants, promotional pricing, and real-time out-of-stock protection',
      'Native syndication to ZYVO Marketplace and Meta / Facebook Shopping catalogs',
    ],
    useCases: [
      'Brick-and-mortar boutiques launching click-and-collect or nationwide shipping',
      'Social sellers taking orders from Instagram, Facebook, and WhatsApp bios',
      'Dropshippers publishing imported CJ & AliExpress catalogs online',
      'Brands connecting a custom Next.js/WordPress frontend to ZYVO via Site API',
    ],
    workflowSteps: [
      {
        title: 'Configure Your Storefront',
        description: 'Create your store in Commerce OS, configure branding/domain or copy your instant Public Order Link.',
      },
      {
        title: 'Select & Publish ERP Products',
        description: 'Choose which inventory items and variants appear online; prices and stock quantities stay synced automatically.',
      },
      {
        title: 'Fulfill Orders from One Queue',
        description: 'Online purchases land immediately in your ERP invoices and Logistics delivery board.',
      },
    ],
    kpis: [
      { metric: '< 15 min', label: 'Time to First Online Link', detail: 'Publish straight from your existing POS catalog.' },
      { metric: '0%', label: 'Inventory Sync Lag', detail: 'Shared stock database across counter and web.' },
      { metric: 'API-Ready', label: 'Headless Storefront Keys', detail: 'Connect custom external sites with built-in API keys.' },
    ],
    faqs: [
      {
        question: 'Do I have to re-enter my products to sell online with ZYVO?',
        answer: 'Never. Your POS and inventory catalog is already inside ZYVO—you simply toggle which products to publish to your online store.',
      },
      {
        question: 'Can we connect an existing custom website to ZYVO’s inventory and checkout?',
        answer: 'Yes. Every configured store in ZYVO Commerce OS generates an API key compatible with our documented Site API for products, media, price lists, appointments, and contact forms.',
      },
      {
        question: 'How are online store deliveries tracked after checkout?',
        answer: 'Confirmed online orders flow directly into the ZYVO Logistics dispatch board where your team moves shipments from Pending through In Transit to Delivered.',
      },
    ],
    relatedSlugs: ['marketplace', 'dropshipping', 'meta-facebook-shopping', 'logistics'],
  },
  {
    slug: 'marketplace',
    title: 'ZYVO Marketplace — Local Business Discovery, Products & Online Bookings',
    shortTitle: 'ZYVO Marketplace',
    description:
      'Get discovered by new local customers on marketplace.zyvoerp.com—showcase verified business profiles, products, restaurant menus, and bookable services.',
    overviewLead:
      'Most ERPs only manage customers you already have. ZYVO Marketplace actively brings you new ones: publish your company profile, product catalog, service calendar, restaurant menu, and customer reviews on marketplace.zyvoerp.com in minutes.',
    category: 'Sales & POS',
    isNew: true,
    icon: Compass,
    metaTitle: 'ZYVO Marketplace — Local Business Discovery & Online Booking Portal',
    metaDescription:
      'List your business on marketplace.zyvoerp.com directly from ZYVO ERP. Capture local buyers, online product orders, restaurant menu orders, and 24/7 service bookings.',
    keywords:
      'ZYVO Marketplace, local business marketplace software, online service booking marketplace, list retail products locally, merchant discovery portal',
    benefits: [
      'Acquire new local buyers searching by city and category (Beauty, Barbershop, Restaurants, Stores, Health, Services)',
      'Accept both online product orders and 24/7 appointment bookings directly into your ZYVO ERP calendar',
      'Boost local SEO rankings with verified business profiles, photo galleries, opening hours, and customer reviews',
      'Improve conversion rates with the built-in Marketplace Growth Coach and profile SEO score',
    ],
    features: [
      'Public discovery listing on marketplace.zyvoerp.com with city, country, category, and "Open Now" filters',
      'Dedicated Marketplace Merchant Admin portal tracking profile views, orders, appointments, and reviews',
      'Direct publishing of ERP Products, Bookable Services (with duration & staff), and Restaurant Menus',
      'Photo Gallery, Business Hours, Team Member booking assignment, and Verified Picks eligibility',
      'Built-in Growth Coach & SEO Readiness score guiding merchants to 100% profile optimization',
      'Online payment collection and automatic sync with ZYVO CRM, Appointments, and Billing',
    ],
    useCases: [
      'Hair salons, braiding studios, barbershops, and spas filling empty calendar slots',
      'Local boutiques, cosmetics shops, and electronics stores expanding neighborhood reach',
      'Restaurants and cafés showcasing digital menus and local ordering',
      'Home service contractors, clinics, and professional consultants collecting verified reviews',
    ],
    workflowSteps: [
      {
        title: 'Complete Your Merchant Profile',
        description: 'Add business details, opening hours, logo/cover gallery, and bookable team members in Marketplace Admin.',
      },
      {
        title: 'Publish Products, Services or Menu',
        description: 'Select items or services from ZYVO ERP with transparent pricing and booking durations.',
      },
      {
        title: 'Receive Orders & Bookings Live',
        description: 'Customers discover you on marketplace.zyvoerp.com and book or buy—syncing straight to your ERP.',
      },
    ],
    kpis: [
      { metric: '24/7', label: 'Local Buyer Discovery', detail: 'Searchable by city, category, Verified Picks & Open Now.' },
      { metric: '3-in-1', label: 'Products, Services & Menus', detail: 'Built for retail, appointments, and hospitality alike.' },
      { metric: 'Built-In', label: 'SEO Score & Growth Coach', detail: 'Actionable checklist to maximize local impressions.' },
    ],
    faqs: [
      {
        question: 'Where do our published listings appear?',
        answer: 'Your business profile, products, services, and menus go live on marketplace.zyvoerp.com with dedicated SEO-indexed URLs by category and city.',
      },
      {
        question: 'Can service businesses accept appointment bookings through ZYVO Marketplace?',
        answer: 'Yes. Clients can view service prices and durations (e.g., 30-min or 60-min slots), pick an available time, and book online—appearing immediately in your ZYVO Appointments calendar.',
      },
      {
        question: 'Does Marketplace Admin track how many people view our listing?',
        answer: 'Yes. Your Marketplace Dashboard displays total profile views, completion percentage, published products/services, orders, appointments, customer reviews, and Growth Coach tips.',
      },
    ],
    relatedSlugs: ['online-store', 'scheduling', 'point-of-sale', 'ai-marketing-studio'],
  },
  {
    slug: 'dropshipping',
    title: 'Native CJ Dropshipping, AliExpress Sync & USD Wallet',
    shortTitle: 'Dropshipping (CJ & AliExpress)',
    description:
      'Search and import 6,000+ CJ Dropshipping US-warehouse products and AliExpress SKUs in one click—complete with order fulfillment and an integrated USD Wallet.',
    overviewLead:
      'Launch or expand an e-commerce catalog without tying up capital in upfront inventory. ZYVO embeds official CJ Dropshipping and AliExpress Dropshipping workspaces directly inside your ERP procurement and online store pipeline.',
    category: 'Operations & Stock',
    isNew: true,
    icon: Boxes,
    metaTitle: 'CJ Dropshipping & AliExpress ERP Integration | ZYVO Dropship',
    metaDescription:
      'Browse 6,000+ CJ Dropshipping US products and sync AliExpress catalogs inside ZYVO ERP. 1-click product import, margin rules, webhook tracking, and USD Wallet.',
    keywords:
      'CJ Dropshipping ERP integration, AliExpress dropshipping software, US warehouse dropshipping platform, automated dropship fulfillment, e-commerce dropshipping USA',
    benefits: [
      'Browse and import 6,000+ CJ Dropshipping products (including fast US-warehouse items) without leaving ZYVO',
      'Connect your AliExpress account via official OAuth to sync imported SKUs, variants, and supplier orders',
      'Fund supplier fulfillment seamlessly using the built-in ZYVO USD Company Wallet',
      'Sell dropshipped items alongside your own physical warehouse stock on your Online Store and Meta Shops',
    ],
    features: [
      'Embedded CJ Dropshipping Hub (Overview, 6,000+ Product Catalog search, Orders, Logistics, Payments, Webhooks)',
      'Country warehouse & shipping filter (US & global warehouses) with real-time shipping checks',
      'Official AliExpress Dropshipping OAuth integration linking supplier SKUs to ZYVO catalog items',
      'Automatic supplier creation in ERP Purchasing (CJ Dropshipping & AliExpress vendor records)',
      'Integrated USD Company Wallet with top-up proof upload and reserved/available balance tracking',
      'One-click publishing of imported dropship items to ZYVO Online Store and Facebook Shopping',
    ],
    useCases: [
      'E-commerce entrepreneurs launching online stores with zero upfront warehouse risk',
      'Brick-and-mortar retailers testing new product categories online before buying wholesale',
      'Social commerce brands fulfilling viral TikTok, Instagram, and Facebook Shopping items',
      'Cross-border merchants sourcing from US & global CJ/AliExpress warehouses',
    ],
    workflowSteps: [
      {
        title: 'Connect CJ or AliExpress in 1 Click',
        description: 'Activate CJ Dropshipping or link AliExpress via OAuth right inside ZYVO Purchases → Dropship.',
      },
      {
        title: 'Import Products & Set Retail Margins',
        description: 'Search 6,000+ catalog items, check US shipping availability, and import photos, variants, and descriptions to ZYVO.',
      },
      {
        title: 'Publish & Fulfill via USD Wallet',
        description: 'Publish to your Online Store or Meta Shop, fund orders from your USD Wallet, and track logistics webhooks.',
      },
    ],
    kpis: [
      { metric: '6,000+', label: 'CJ Catalog SKUs Ready', detail: 'Searchable inside ZYVO with US warehouse shipping checks.' },
      { metric: '2 Giants', label: 'CJ + AliExpress Native', detail: 'No paid Shopify plugins or Chrome scraping extensions.' },
      { metric: 'USD Wallet', label: 'Built-In Supplier Settlement', detail: 'Manage dropship purchasing balances inside your ERP.' },
    ],
    faqs: [
      {
        question: 'Do I need third-party browser extensions to import CJ Dropshipping or AliExpress products?',
        answer: 'No. Both CJ Dropshipping and AliExpress Dropshipping are built natively into ZYVO ERP with official API/OAuth connections, catalog search, and webhook sync.',
      },
      {
        question: 'Can I mix dropshipped products with my own in-house warehouse inventory?',
        answer: 'Yes. Imported dropship items become standard ZYVO catalog products linked to their CJ or AliExpress supplier record, so you can sell hybrid catalogs seamlessly.',
      },
      {
        question: 'How do I pay for dropshipping supplier orders inside ZYVO?',
        answer: 'ZYVO includes a dedicated USD Company Wallet where you can top up funds, track reserved vs. available balances, and settle CJ/supplier orders cleanly.',
      },
    ],
    relatedSlugs: ['online-store', 'purchasing', 'meta-facebook-shopping', 'inventory-management'],
  },
  {
    slug: 'employee-management',
    title: 'HR, Time & Attendance, Commissions & Automated Payroll Software',
    shortTitle: 'HR, Attendance & Payroll',
    description:
      'Manage employee records, contracts, digital check-in attendance, sales commissions, bonuses, deductions, and monthly payroll calculations in one HR suite.',
    overviewLead:
      'Replace disconnected timesheets and manual salary spreadsheets. ZYVO HR links employee contracts, kiosk/badge check-ins, leave requests, and POS/sales commissions directly into monthly payroll and local tax calculations.',
    category: 'HR & Telephony',
    icon: Users,
    metaTitle: 'HR, Time Attendance & Payroll Calculation Software | ZYVO ERP',
    metaDescription:
      'All-in-one HR software for SMBs: employee directory, contracts, digital check-in attendance, commissions, leave management, and automated monthly payroll.',
    keywords:
      'HR and payroll software small business, employee time attendance software, sales commission tracking POS, monthly salary calculation ERP, workforce management USA',
    benefits: [
      'Centralize employee files, departments, job positions, employment contracts, and expiring-contract alerts',
      'Track daily hours accurately with digital Check-In/Out, kiosk access codes, and printable ID badges',
      'Calculate monthly net pay automatically—combining base salary, overtime, sales commissions, bonuses, loans, and taxes',
      'Protect sensitive modules with granular role-based user permissions and login audit history',
    ],
    features: [
      'Human Resources dashboard monitoring active staff, weekly events, pending leave, and contract renewals',
      'Time & Attendance Control with 1-click check-in, shift calendars, attendance locations, and ID badge studio',
      'Automated Monthly Salary Analysis computing base pay, extra hours, bonuses, subsidies, taxes, and net pay',
      'Sales & productivity commission rules tied directly to POS and invoice revenue',
      'Employee loans, salary advances, bonuses/deductions, and formal printable payslips',
      'Localized payroll tax & social security calculation modules',
    ],
    useCases: [
      'Retail stores and salons paying base wages plus sales/stylist commissions',
      'Restaurants, clinics, and warehouses tracking shift check-ins and overtime',
      'Growing SMBs formalizing HR contracts, leave approvals, and monthly payroll',
      'Multi-department businesses enforcing strict ERP role permissions',
    ],
    workflowSteps: [
      {
        title: 'Onboard Staff & Set Roles',
        description: 'Create employee profiles with department, position, contract terms, salary structure, and ERP permissions.',
      },
      {
        title: 'Track Attendance, Leave & Commissions',
        description: 'Log daily check-ins, approve leave requests, and accumulate automatic POS/billing commissions.',
      },
      {
        title: 'Run Monthly Payroll in Seconds',
        description: 'Review the consolidated Salary Analysis sheet, print payslips, and post salary payments to Treasury.',
      },
    ],
    kpis: [
      { metric: '1-Click', label: 'Monthly Payroll Sheet', detail: 'Base + overtime + subsidies + commissions − taxes & advances.' },
      { metric: 'Built-In', label: 'Attendance & Badge Studio', detail: 'Kiosk check-in codes, locations, and printable staff badges.' },
      { metric: '100%', label: 'Role & Login Auditability', detail: 'Granular access controls with full login history logs.' },
    ],
    faqs: [
      {
        question: 'Does ZYVO calculate payroll internally or require an external payroll subscription?',
        answer: 'ZYVO includes built-in monthly salary calculation covering base pay, hours worked, overtime, bonuses, subsidies, employee loans/advances, commissions, and payroll tax deductions.',
      },
      {
        question: 'Can stylists, barbers, or sales reps earn automatic commissions?',
        answer: 'Yes. Productivity and commission settings let you reward employees automatically based on the services or products they sell in POS and Billing.',
      },
      {
        question: 'How does ZYVO track employee attendance?',
        answer: 'Employees can check in and out via Attendance Control, authorized attendance locations, access codes, or kiosk devices—complete with an ID badge studio.',
      },
    ],
    relatedSlugs: ['scheduling', 'point-of-sale', 'financial-management', 'customer-queue-management'],
  },
  {
    slug: 'scheduling',
    title: 'Appointment Scheduling & 24/7 Online Booking Calendar',
    shortTitle: 'Appointment Scheduling',
    description:
      'Fill your calendar with interactive 30-minute day schedules, monthly density views, online Marketplace/site bookings, optional Stripe deposits, and SMS reminders.',
    overviewLead:
      'Designed for appointment-driven businesses, ZYVO Appointments unifies online client bookings, front-desk scheduling, department/staff assignment, walk-in queue tickets, and 1-click POS checkout.',
    category: 'HR & Telephony',
    icon: Calendar,
    metaTitle: 'Appointment Scheduling & Online Booking Software | ZYVO ERP',
    metaDescription:
      'Manage client appointments with 30-minute day slots, monthly booking calendars, online booking via ZYVO Marketplace, optional Stripe deposits, and SMS reminders.',
    keywords:
      'appointment scheduling software, online booking calendar SMB, service business scheduling USA, Stripe booking deposit software, salon clinic calendar ERP',
    benefits: [
      'Visualize booking density across the entire month and create appointments in one click on any free 30-min slot',
      'Track Total Appointments, Scheduled, Completed, Cancelled, Completion Rate (%), and Cancellation Rate live',
      'Let clients book 24/7 via ZYVO Marketplace or your external website using the Site Appointments API',
      'Reduce costly no-shows with automated SMS/email reminders and optional Stripe booking deposits',
    ],
    features: [
      'Interactive Monthly Calendar showing daily booking counts paired with a 1-click 30-minute Day Schedule',
      'Real-time operational KPIs (Scheduled, Completed, Today, This Week, Completion & Cancellation rates)',
      'Filter appointments by date period, status, assigned staff member, or department',
      'Direct toggle between List view, Calendar view, and live Walk-In Queue Control',
      'Optional Stripe appointment deposit collection via Site API integration',
      'One-click conversion from completed appointment to itemized POS receipt or invoice',
    ],
    useCases: [
      'Hair salons, braiding studios, barbershops, and med-spas',
      'Medical, dental, physiotherapy, and wellness clinics',
      'Auto detailing, repair shops, and home service dispatchers',
      'Consultants, legal/tax advisors, and training studios',
    ],
    workflowSteps: [
      {
        title: 'Publish Services & Availability',
        description: 'Define your bookable services, durations, departments, and staff members.',
      },
      {
        title: 'Capture Online & Front-Desk Bookings',
        description: 'Clients book online 24/7 or reception clicks any open 30-minute slot to schedule in seconds.',
      },
      {
        title: 'Remind, Serve & Checkout',
        description: 'Send automated reminders, check the client in, and convert the visit into a paid invoice in one click.',
      },
    ],
    kpis: [
      { metric: '30-Min', label: '1-Click Slot Booking', detail: 'Click any open time slot with date & time pre-filled.' },
      { metric: '24/7', label: 'Online Marketplace Booking', detail: 'Capture bookings even after your front desk closes.' },
      { metric: 'Live %', label: 'Completion & No-Show KPIs', detail: 'Track completion and cancellation rates automatically.' },
    ],
    faqs: [
      {
        question: 'Can we accept both pre-booked appointments and unscheduled walk-in clients?',
        answer: 'Yes. The Appointments top bar switches instantly between Calendar view and live Walk-In Queue Control so reception manages both flows effortlessly.',
      },
      {
        question: 'Can we require an online deposit when clients book from our website?',
        answer: 'Yes. ZYVO’s documented Site Appointments API supports optional Stripe deposit payments at booking time to eliminate no-shows.',
      },
      {
        question: 'Does the calendar track completion and cancellation percentages?',
        answer: 'Yes. Eight live KPI cards at the top of Appointments track total bookings, scheduled, completed, cancelled, weekly volume, completion rate, and cancellation rate.',
      },
    ],
    relatedSlugs: ['customer-queue-management', 'marketplace', 'point-of-sale', 'employee-management'],
  },
  {
    slug: 'customer-queue-management',
    title: 'Walk-In Customer Queue Control & Automated SMS Alerts',
    shortTitle: 'Walk-In Queue & SMS',
    description:
      'Eliminate lobby crowding with numbered digital walk-in tickets (A001), live WebSocket status, quick staff assignment, SMS alerts, and 1-click invoice creation.',
    overviewLead:
      'Turn chaotic waiting rooms into calm, high-throughput service floors. ZYVO Queue Control assigns numbered digital tickets, surfaces each client’s 6-month service history, alerts them via SMS when they are next, and bills in one click.',
    category: 'HR & Telephony',
    icon: ListOrdered,
    metaTitle: 'Walk-In Customer Queue Management Software with SMS | ZYVO',
    metaDescription:
      'Digital walk-in queue control for salons, barbershops, clinics, and service counters. Live ticket numbers, Call Next alerts, SMS updates, and 1-click invoicing.',
    keywords:
      'customer queue management software, walk-in waitlist SMS app, salon queue system, barbershop digital ticket queue, clinic waiting room software USA',
    benefits: [
      'Cut walk-aways by up to 60% with numbered tickets, transparent wait status, and automatic SMS alerts',
      'See every waiting customer’s usual services over the last 6 months before they even sit in the chair',
      'Assign or onboard an available staff member on the fly and track Waiting, In Service, and On Break counts',
      'Convert any completed queue ticket directly into a paid invoice with one click ("Create invoice")',
    ],
    features: [
      'Real-time live-connected Queue Control dashboard (Waiting, In Service, Available Employees, Serving, On Break)',
      'Sequential digital ticket numbering (A001, A002…) with "Call next", "Next in line", "Complete", and "No show" controls',
      'Automatic customer service-history badge ("Usual services — last 6 months") on every ticket card',
      'Public shareable queue link and QR access codes for self-service check-in and live display screens',
      'Instant inline employee assignment and break status management',
      'Dedicated Queue Report and automated SMS wait-time & turn notifications',
    ],
    useCases: [
      'High-volume barbershops, braiding studios, and hair salons',
      'Walk-in urgent care clinics, labs, and pharmacies',
      'Retail customer service, repair, and pickup counters',
      'Auto service centers and government/telecom branches',
    ],
    workflowSteps: [
      {
        title: 'Check In Walk-In Client',
        description: 'Customer joins via QR link or front desk—receiving ticket A001 and SMS confirmation.',
      },
      {
        title: 'Call Next & Assign Staff',
        description: 'Click "Call next", view the client’s usual services, and assign an available specialist.',
      },
      {
        title: 'Complete & Invoice Instantly',
        description: 'Click "Create invoice" on the ticket card to bill services and retail add-ons without re-typing.',
      },
    ],
    kpis: [
      { metric: '-60%', label: 'Lobby Walk-Aways', detail: 'Clients wait comfortably knowing they get an SMS alert.' },
      { metric: '6-Month', label: 'Instant Service Recall', detail: 'Ticket card automatically highlights usual past services.' },
      { metric: '1-Click', label: 'Ticket → Invoice', detail: 'Bill directly from the queue card at checkout.' },
    ],
    faqs: [
      {
        question: 'Does the queue board update live across multiple reception tablets and TV screens?',
        answer: 'Yes. ZYVO Queue Control uses live real-time connections plus a public display link so receptionists, specialists, and waiting-room screens stay synchronized.',
      },
      {
        question: 'What if a new barber or technician starts today and isn’t assigned yet?',
        answer: 'Queue Control includes an inline "Add employee now" quick-assign box right inside the ticket card so you never slow down a rush.',
      },
      {
        question: 'Can we track no-shows and average wait performance?',
        answer: 'Yes. Dedicated "No show" actions and the built-in Queue Report tab track wait durations, served counts, and staff throughput.',
      },
    ],
    relatedSlugs: ['scheduling', 'point-of-sale', 'employee-management', 'whatsapp-business-hub'],
  },
  {
    slug: 'logistics',
    title: 'Delivery Dispatch Kanban, Fleet & Last-Mile Logistics Software',
    shortTitle: 'Logistics & Deliveries',
    description:
      'Coordinate online store orders, local courier dispatches, and inter-branch deliveries on a visual Kanban board from Pending to Delivered.',
    overviewLead:
      'Bridge the gap between checkout and doorstep. ZYVO Logistics automatically captures shippable online store and invoice orders into a real-time dispatch Kanban board with delivery service filtering and tracking references.',
    category: 'Operations & Stock',
    icon: Truck,
    metaTitle: 'Delivery Dispatch & Last-Mile Logistics Software | ZYVO ERP',
    metaDescription:
      'Track e-commerce and B2B deliveries from Pending to Delivered on a visual Kanban dispatch board. Manage courier services, delivery guides, and store fulfillment.',
    keywords:
      'delivery management software SMB, last-mile dispatch Kanban, e-commerce order fulfillment ERP, courier tracking software, local delivery software USA',
    benefits: [
      'Visualize every active shipment across Pending, Processing, Shipped, In Transit, Out for Delivery, and Delivered',
      'Eliminate missed online store shipments with automatic order-to-dispatch synchronization',
      'Manage internal courier teams alongside external delivery service providers from one hub',
      'Generate formal Delivery Guides and notify customers via WhatsApp or SMS as orders move',
    ],
    features: [
      'Visual Kanban & List dispatch center with live Total, Pending, In Transit, and Delivered KPI counters',
      'Unique tracking reference numbers (e.g., DLR98NPNCX) with customer destination and order source tags',
      'Configurable Delivery Services catalog (in-house drivers, local couriers, express shipping)',
      'Instant filtering by customer, delivery service, status stage, or tracking code',
      'Formal numbered Delivery Guides linked to B2B and retail invoices',
      'Inter-warehouse stock transfer coordination for multi-location fulfillment',
    ],
    useCases: [
      'Online stores and local retailers offering same-day city delivery',
      'Restaurants, pharmacies, and grocers dispatching local couriers',
      'Wholesalers shipping B2B pallet or parcel orders with Delivery Guides',
      'Multi-branch retailers fulfilling orders from the nearest store warehouse',
    ],
    workflowSteps: [
      {
        title: 'Capture Delivery Orders Automatically',
        description: 'Online store and delivery-flagged invoices appear immediately in the Pending dispatch column.',
      },
      {
        title: 'Assign Delivery Service & Dispatch',
        description: 'Select your courier or driver, print the Delivery Guide, and advance status to Processing / In Transit.',
      },
      {
        title: 'Confirm Delivery & Notify Buyer',
        description: 'Mark shipments Delivered (or handle Failed delivery retries) with full customer audit history.',
      },
    ],
    kpis: [
      { metric: '6 Stages', label: 'End-to-End Kanban Visibility', detail: 'Pending → Processing → Shipped → In Transit → Out → Delivered.' },
      { metric: 'Auto-Sync', label: 'Online Store → Dispatch', detail: 'Zero manual re-entry of customer shipping addresses.' },
      { metric: 'Multi-Carrier', label: 'In-House & Courier Services', detail: 'Filter dispatches by driver or delivery provider.' },
    ],
    faqs: [
      {
        question: 'Do online store orders appear in ZYVO Logistics automatically?',
        answer: 'Yes. As soon as an online store order is placed for delivery, ZYVO creates a tracked delivery card (with reference code and destination) in your Pending column.',
      },
      {
        question: 'Can we switch between a visual Kanban board and a table list view?',
        answer: 'Yes. The Delivery Center includes a 1-click toggle between the multi-column Kanban board and a compact tabular list for high-volume dispatchers.',
      },
      {
        question: 'Can we issue printed Delivery Guides for drivers and B2B clients?',
        answer: 'Yes. ZYVO Billing generates numbered PDF Delivery Guides linked directly to your sales orders and stock exits.',
      },
    ],
    relatedSlugs: ['online-store', 'inventory-management', 'invoicing', 'whatsapp-business-hub'],
  },
  {
    slug: 'purchasing',
    title: 'Purchasing, Supplier Management & Procurement Control Software',
    shortTitle: 'Purchasing & Suppliers',
    description:
      'Centralize vendor records, linked SKU catalogs, purchase orders, goods receiving, and supplier payment tracking to protect your gross margins.',
    overviewLead:
      'Profit starts when you buy, not just when you sell. ZYVO Purchasing links every supplier, purchase order, cost price, and vendor payment directly to your warehouse stock valuation and financial payables.',
    category: 'Operations & Stock',
    icon: ShoppingBag,
    metaTitle: 'Purchasing, Purchase Order & Vendor Management Software | ZYVO',
    metaDescription:
      'Streamline procurement with ZYVO Purchasing: supplier directory, linked product catalogs, digital purchase orders, stock receiving, and supplier payment tracking.',
    keywords:
      'purchasing software small business, purchase order management ERP, supplier directory software, vendor payment tracking, procurement software USA',
    benefits: [
      'Maintain a clean directory of active local wholesalers, manufacturers, and dropshipping suppliers',
      'Link catalog SKUs directly to their primary supplier and track exact unit acquisition costs',
      'Receive incoming purchase orders straight into warehouse stock without double data entry',
      'Monitor unpaid supplier balances and purchasing spend alongside sales revenue in real time',
    ],
    features: [
      'Providers & Suppliers directory with tax IDs, contact details, active status, and linked product counts',
      'Numbered Purchase Orders (e.g., CP-ZY-2026/1) with PDF export and receiving workflows',
      'Dedicated Supplier Payments ledger synced with Treasury bank and cash accounts',
      'Purchasing Reports analyzing procurement spend by supplier, product family, and date period',
      'Automatic acquisition-cost updates feeding Stock Summary profit margin calculations',
      'Native coexistence with CJ Dropshipping and AliExpress automated vendor records',
    ],
    useCases: [
      'Retail chains and supermarkets replenishing hundreds of weekly SKUs',
      'Wholesalers and distributors managing domestic and import suppliers',
      'Restaurants and pharmacies controlling ingredient and medical supply costs',
      'Hybrid merchants combining local wholesale POs with dropshipping vendors',
    ],
    workflowSteps: [
      {
        title: 'Register Vendors & Link SKUs',
        description: 'Add suppliers with tax/payment details and associate them with your inventory items.',
      },
      {
        title: 'Issue Numbered Purchase Orders',
        description: 'Generate clean POs when low-stock alerts trigger and send PDF orders to your vendor.',
      },
      {
        title: 'Receive Stock & Settle Payables',
        description: 'Confirm goods receipt to increment warehouse stock automatically and log vendor payments in Treasury.',
      },
    ],
    kpis: [
      { metric: '100%', label: 'PO → Stock Accuracy', detail: 'Received POs update warehouse quantities & unit costs.' },
      { metric: 'Live', label: 'Supplier Payable Tracking', detail: 'Feeds Fiscal Vault so upcoming bills are never missed.' },
      { metric: 'Unified', label: 'Wholesale + Dropship Vendors', detail: 'Manage local suppliers and CJ/AliExpress in one list.' },
    ],
    faqs: [
      {
        question: 'When we receive a Purchase Order, does our inventory quantity update automatically?',
        answer: 'Yes. Confirming receipt on a purchase order increments the target warehouse stock and logs an auditable movement entry.',
      },
      {
        question: 'Can we track partial payments owed to suppliers?',
        answer: 'Yes. ZYVO Purchasing includes a dedicated Supplier Payments tracker that records partial or full settlements and feeds open payables into your Treasury dashboard.',
      },
      {
        question: 'How does Purchasing connect to profit reports?',
        answer: 'Your supplier purchase costs flow directly into both the Stock Summary (51% margin view) and the Billing Report (Total Sales vs. Total Purchases).',
      },
    ],
    relatedSlugs: ['inventory-management', 'dropshipping', 'financial-management', 'invoicing'],
  },
  {
    slug: 'contracts-agreements',
    title: 'B2B Client Contracts & Commercial Agreements Management',
    shortTitle: 'Client Contracts',
    description:
      'Draft, standardize, and issue numbered commercial client contracts using reusable templates—linked directly to CRM profiles and recurring billing.',
    overviewLead:
      'Close B2B deals faster without scattered Word documents. ZYVO Client Contracts lets commercial teams maintain approved contract templates, generate numbered PDF agreements from live client data, and pair them with recurring subscriptions.',
    category: 'Finance & Billing',
    isNew: true,
    icon: FileSignature,
    metaTitle: 'B2B Client Contract Management & Commercial Templates | ZYVO ERP',
    metaDescription:
      'Create reusable contract templates, issue numbered PDF commercial agreements, and link client contracts directly to CRM profiles and recurring billing in ZYVO.',
    keywords:
      'client contract management software, commercial agreement templates ERP, B2B contract PDF generator, service retainer contracts SMB, CRM contract tracking',
    benefits: [
      'Standardize your legal and commercial terms with reusable Contract Templates',
      'Generate sequentially numbered PDF client contracts populated directly from CRM customer records',
      'Track every agreement from Draft through Issued, Active, and Expired in one searchable archive',
      'Pair executed B2B agreements with automated Customer Subscriptions so no retainer goes unbilled',
    ],
    features: [
      'Client Contracts workspace with contract number search, status filters, and client lookup',
      'Reusable Contract Templates builder for service retainers, SLAs, leases, and supply agreements',
      'Draft-to-Issued workflow generating clean, numbered commercial PDF documents',
      'Direct integration with CRM Clients directory (1-click "Client contracts" access)',
      'Seamless pairing with Recurring Subscriptions and Installment Invoices',
      'Centralized audit trail of commercial terms per corporate account',
    ],
    useCases: [
      'B2B service agencies, IT providers, and maintenance contractors',
      'Equipment rental, leasing, and wholesale supply companies',
      'Consulting, accounting, and professional advisory firms',
      'Private clinics, schools, and corporate wellness providers',
    ],
    workflowSteps: [
      {
        title: 'Build Reusable Contract Templates',
        description: 'Standardize your clauses, SLA terms, and commercial conditions once in Contract Templates.',
      },
      {
        title: 'Draft & Issue Numbered PDFs',
        description: 'Select any CRM client, customize deal terms, and issue an official numbered commercial PDF.',
      },
      {
        title: 'Link Automated Retainer Billing',
        description: 'Attach a monthly or annual Customer Subscription so invoicing runs automatically over the contract term.',
      },
    ],
    kpis: [
      { metric: 'Minutes', label: 'Template → Numbered PDF', detail: 'Eliminate manual copy-paste errors in Word docs.' },
      { metric: '100%', label: 'CRM & Billing Alignment', detail: 'Every contract lives alongside invoices and subscriptions.' },
      { metric: 'Zero', label: 'Unbilled Retainer Leakage', detail: 'Pair contracts directly with Stripe or manual subscriptions.' },
    ],
    faqs: [
      {
        question: 'Can we create multiple templates for different types of services?',
        answer: 'Yes. The Contract Templates manager lets you maintain distinct templates for monthly retainers, one-off projects, maintenance SLAs, or wholesale supply terms.',
      },
      {
        question: 'Are contracts linked to our existing ERP customer database?',
        answer: 'Yes. Contracts pull client company details directly from your ZYVO Clients directory and can be filtered by client or contract number at any time.',
      },
      {
        question: 'Can ZYVO automatically bill the monthly fee specified in a client contract?',
        answer: 'Yes. Set up a corresponding plan in Customer Subscriptions to generate recurring invoices and collect Stripe or bank payments automatically.',
      },
    ],
    relatedSlugs: ['recurring-billing-subscriptions', 'crm-sales-pipeline', 'invoicing', 'employee-management'],
  },
  {
    slug: 'marketing-analytics',
    title: 'Email, Two-Way SMS Campaigns & Omnichannel Marketing Analytics',
    shortTitle: 'Email, SMS & ROI Analytics',
    description:
      'Run targeted Email and two-way SMS campaigns using live ERP customer segments—and track delivery, open, reply, and sales attribution in real time.',
    overviewLead:
      'Stop exporting CSVs to disconnected email and SMS tools. ZYVO Connect lets you email and text your exact buyer segments using personalized merge variables (`{{name}}`, `{{company_name}}`) while tracking every reply and subscription event.',
    category: 'WhatsApp & AI',
    icon: BarChart3,
    metaTitle: 'Email, Two-Way SMS Marketing & Campaign Analytics | ZYVO ERP',
    metaDescription:
      'Launch targeted Email and two-way SMS marketing campaigns directly from your ERP customer database. Merge templates, inbound webhooks, and real-time reply analytics.',
    keywords:
      'ERP email and SMS marketing, two-way SMS campaign software, customer retention marketing SMB, omnichannel campaign analytics, Telnyx SMS marketing ERP',
    benefits: [
      'Reach customers across Email, two-way SMS, and WhatsApp without ever exporting or syncing contact CSVs',
      'Achieve sky-high engagement with personalized SMS merge templates and real-time inbound reply webhooks',
      'Automate transactional & lifecycle emails (subscription invoices, payment reminders, promotions)',
      'Compare campaign volume, delivery status, open rates, and response rates across every channel',
    ],
    features: [
      'ZYVO Connect Email Marketing (Dashboard, Campaigns, Sent Emails log, Templates, Automations, Contacts)',
      'ZYVO Connect Two-Way SMS Marketing with Telnyx inbound webhook inbox and live Response Rate (%) KPIs',
      'Dynamic merge-tag template builder (`{{name}}`, `{{company_name}}`) for 1-click personalized outreach',
      'Shared Contact Groups across CRM, WhatsApp, Email, and SMS modules',
      'Automated subscription & billing lifecycle email triggers with delivery status audit',
      'Cross-channel analytics pairing Email/SMS outreach with WhatsApp Intelligence & Google Business metrics',
    ],
    useCases: [
      'Retailers & salons texting flash promotions and restock alerts to VIP buyers',
      'Subscription businesses automating renewal receipts and payment-recovery alerts',
      'Service companies confirming appointments and collecting post-visit reviews',
      'B2B distributors announcing new catalogs and seasonal price lists',
    ],
    workflowSteps: [
      {
        title: 'Pick a Live ERP Customer Segment',
        description: 'Target all buyers or select a synced Customer Group without manual list uploads.',
      },
      {
        title: 'Personalize Email or SMS Template',
        description: 'Use reusable templates with dynamic customer variables and launch or automate your send.',
      },
      {
        title: 'Handle Replies & Track Revenue',
        description: 'Receive inbound SMS replies directly in your ZYVO SMS Inbox and measure campaign conversion.',
      },
    ],
    kpis: [
      { metric: 'Two-Way', label: 'Inbound SMS Inbox', detail: 'Customers can reply directly to your SMS campaigns.' },
      { metric: '0 CSVs', label: 'Native ERP Contact Sync', detail: 'New POS and online buyers are immediately reachable.' },
      { metric: '4 Channels', label: 'Email + SMS + WhatsApp + Maps', detail: 'Complete retention engine under one roof.' },
    ],
    faqs: [
      {
        question: 'Can customers reply to SMS campaigns sent from ZYVO?',
        answer: 'Yes. ZYVO SMS Marketing configures an inbound webhook so customer replies land right inside your ZYVO SMS Inbox and increment your campaign Response Rate.',
      },
      {
        question: 'Does Email Marketing also log automated billing and subscription emails?',
        answer: 'Yes. The Recent Sends log gives you full transparency into both marketing broadcasts and automated subscription/invoice emails with exact timestamps and delivery status.',
      },
      {
        question: 'Are marketing contact lists kept in sync when new customers buy at POS?',
        answer: 'Automatically. ZYVO Connect reads directly from your live ERP customer base and shared Customer Groups.',
      },
    ],
    relatedSlugs: ['whatsapp-business-hub', 'ai-marketing-studio', 'crm-sales-pipeline', 'meta-facebook-shopping'],
  },
  {
    slug: 'api-developer-platform',
    title: 'Developer Platform, Multi-Company REST API & HMAC Webhooks',
    shortTitle: 'REST API & Multi-Company',
    description:
      'Build custom storefronts, consolidate multi-subsidiary holding groups, integrate external accounting BI, and stream real-time HMAC-signed webhooks.',
    overviewLead:
      'Built for multi-entity groups, accounting firms, and engineering teams, ZYVO provides 18 documented public REST API guides, secure Multi-Company consolidation keys (`mca_...`), an Accounting ledger API, and signed HMAC push webhooks.',
    category: 'Developer & API',
    isNew: true,
    icon: Code2,
    metaTitle: 'ERP REST API, Multi-Company Consolidation & Webhooks | ZYVO Developers',
    metaDescription:
      'Integrate with ZYVO ERP using 18 public REST API guides: headless Site API, Multi-Company group consolidation, Accounting ledger API, and HMAC-SHA256 push webhooks.',
    keywords:
      'ERP REST API documentation, multi-company consolidation ERP, headless POS e-commerce API, accounting ledger API, HMAC webhook ERP integration',
    benefits: [
      'Consolidate sales, inventory, HR, purchases, and finance across multiple subsidiaries with one `mca_...` API key',
      'Power custom Next.js, React, or mobile storefronts & booking flows using the documented Site API',
      'Stream real-time changes (customers, products, sales, employees, suppliers, purchases) via HMAC webhooks',
      'Connect external accounting platforms and BI warehouses to the structured `/api/v1/aggregate/accounting` namespace',
    ],
    features: [
      '18 public English Markdown API specifications at app.zyvoerp.com/documentation/developers',
      'Site API suite: external products & services, price lists, media uploads, appointments, Stripe deposits & contacts',
      'Multi-Company Consolidation API (`/api/v1/aggregate/multi-company`) with secure company linking codes',
      'Accounting Namespace API (`/api/v1/aggregate/accounting`) exposing chart of accounts, journals & fiscal reports',
      'Partner Webhook Push manager with `whsec_` HMAC tokens, per-resource toggles, strict mode & delivery retry logs',
      'Granular period (`from`/`to`), company, status, search, and pagination filters across all endpoints',
    ],
    useCases: [
      'Holding groups, franchises, and multi-entity owners consolidating group KPIs',
      'CPA and accounting practices pulling real-time client journals and fiscal ledgers',
      'Agencies & developers building custom headless e-commerce or booking websites',
      'Vertical SaaS partners (clinics, pharmacies, hospitality hubs) syncing via HMAC webhooks',
    ],
    workflowSteps: [
      {
        title: 'Link Companies or Generate Store Key',
        description: 'Generate secure company linking codes and issue a scoped `mca_...` API key or storefront key.',
      },
      {
        title: 'Build with 18 Public API Guides',
        description: 'Follow clear REST documentation for Site API, Multi-Company aggregation, media uploads, and Stripe deposits.',
      },
      {
        title: 'Stream Events via HMAC Webhooks',
        description: 'Configure `whsec_` push webhooks for selected resources and monitor every delivery attempt in real time.',
      },
    ],
    kpis: [
      { metric: '18 Guides', label: 'Public English API Docs', detail: 'Open developer documentation at app.zyvoerp.com.' },
      { metric: 'Multi-Entity', label: 'Group Consolidation API', detail: 'Query one or dozens of linked companies in one call.' },
      { metric: 'whsec_', label: 'Signed Push Webhooks', detail: 'Real-time outbound sync with full delivery & retry logs.' },
    ],
    faqs: [
      {
        question: 'Where can our developers read the ZYVO REST API documentation?',
        answer: 'All 18 integration specifications—covering Site API, Multi-Company API, Accounting namespace, media uploads, and Stripe appointment deposits—are publicly accessible at https://app.zyvoerp.com/documentation/developers.',
      },
      {
        question: 'How does Multi-Company API linking keep subsidiary data secure?',
        answer: 'Each subsidiary administrator explicitly generates a single-use linking code inside their own account, and the parent key (`mca_...`) only exposes authorized namespaces.',
      },
      {
        question: 'Can ZYVO push real-time updates to our external warehouse or BI server?',
        answer: 'Yes. Partner Webhook Push lets you toggle exact resources (`companies`, `customers`, `products`, `sales`, `employees`, `suppliers`, `purchases`), sign payloads with a `whsec_` secret, and inspect every delivery log.',
      },
    ],
    relatedSlugs: ['online-store', 'financial-management', 'invoicing', 'marketplace'],
  },
];

export function getSolutionBySlug(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}
