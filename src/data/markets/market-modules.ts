export const MARKET_SOLUTION_SLUGS = [
  'point-of-sale',
  'restaurant-pos',
  'whatsapp-business-hub',
  'ai-marketing-studio',
  'meta-facebook-shopping',
  'crm-sales-pipeline',
  'cloud-telephony-video',
  'inventory-management',
  'invoicing',
  'recurring-billing-subscriptions',
  'financial-management',
  'online-store',
  'marketplace',
  'dropshipping',
  'employee-management',
  'scheduling',
  'customer-queue-management',
  'logistics',
  'purchasing',
  'contracts-agreements',
  'marketing-analytics',
  'api-developer-platform',
] as const;

export type MarketModuleSlug = (typeof MARKET_SOLUTION_SLUGS)[number];

export const MODULE_CATEGORY_LABELS = {
  vente: 'Vente, Caisse & Commerce',
  marketing: 'WhatsApp, IA & Omnicanal',
  operations: 'Stock, Achats & Logistique',
  finance: 'Finance, Facturation & Contrats',
  rh: 'RH, Agenda & Téléphonie',
  plateforme: 'API, Multi- Sociétés & Intégrations',
} as const;

export type MarketModuleCategory = keyof typeof MODULE_CATEGORY_LABELS;

export interface MarketModuleLabel {
  slug: MarketModuleSlug;
  title: string;
  shortDescription: string;
  category: MarketModuleCategory;
  isNew?: boolean;
}

const MODULE_DEFINITIONS: MarketModuleLabel[] = [
  {
    slug: 'point-of-sale',
    title: 'Caisse (POS) tactile',
    shortDescription: 'Encaissement ultra-rapide, mode hors-ligne PWA, tickets et Mobile Money.',
    category: 'vente',
  },
  {
    slug: 'restaurant-pos',
    title: 'POS Restaurant & Cuisine (KDS)',
    shortDescription: 'Plan de salle, gestion des tables, commandes à emporter et écran cuisine.',
    category: 'vente',
    isNew: true,
  },
  {
    slug: 'online-store',
    title: 'Boutique en ligne',
    shortDescription: 'Catalogue e-commerce synchronisé en temps réel avec votre stock et votre caisse.',
    category: 'vente',
  },
  {
    slug: 'marketplace',
    title: 'ZYVO Marketplace',
    shortDescription: 'Visibilité locale, prise de rendez-vous et commandes en ligne sur marketplace.zyvoerp.com.',
    category: 'vente',
    isNew: true,
  },
  {
    slug: 'whatsapp-business-hub',
    title: 'WhatsApp Business Hub',
    shortDescription: 'Boîte de réception unifiée, campagnes de masse, groupes clients et rapports de conversion.',
    category: 'marketing',
    isNew: true,
  },
  {
    slug: 'ai-marketing-studio',
    title: 'Studio Marketing IA & Copilote',
    shortDescription: 'Agent IA WhatsApp connecté à l\'ERP, assistant vocal, Google Business, Email & SMS.',
    category: 'marketing',
    isNew: true,
  },
  {
    slug: 'meta-facebook-shopping',
    title: 'Meta & Facebook Shopping',
    shortDescription: 'Synchronisation catalogue Facebook/Instagram Shops, gestion Pages, posts et commentaires.',
    category: 'marketing',
    isNew: true,
  },
  {
    slug: 'crm-sales-pipeline',
    title: 'CRM & Fiche Client 360°',
    shortDescription: 'Segmentation groupes clients, historique d\'achats, relances WhatsApp et cycle de vie.',
    category: 'marketing',
    isNew: true,
  },
  {
    slug: 'marketing-analytics',
    title: 'Campagnes Email, SMS & ROI',
    shortDescription: 'Automatisation Email/SMS, suivi des taux de réponse et analytique multicanale.',
    category: 'marketing',
  },
  {
    slug: 'inventory-management',
    title: 'Gestion de stock & entrepôts',
    shortDescription: 'Valorisation temps réel, variantes, codes-barres, alertes rupture et transferts inter-magasins.',
    category: 'operations',
  },
  {
    slug: 'purchasing',
    title: 'Achats & fournisseurs',
    shortDescription: 'Bons de commande, base fournisseurs, réceptions marchandises et contrôle des coûts.',
    category: 'operations',
  },
  {
    slug: 'dropshipping',
    title: 'Dropshipping CJ & AliExpress',
    shortDescription: 'Import catalogue CJ Dropshipping & AliExpress en 1 clic et portefeuille USD intégré.',
    category: 'operations',
    isNew: true,
  },
  {
    slug: 'logistics',
    title: 'Logistique & livraisons',
    shortDescription: 'Tableau Kanban des expéditions, suivi coursiers et livraisons du dernier kilomètre.',
    category: 'operations',
  },
  {
    slug: 'invoicing',
    title: 'Facturation, Devis & TVA',
    shortDescription: 'Factures professionnelles, devis, avoirs et conformité fiscale DGI / SYSCOHADA.',
    category: 'finance',
  },
  {
    slug: 'recurring-billing-subscriptions',
    title: 'Abonnements & Paiements Échelonnés',
    shortDescription: 'Facturation récurrente automatique, prélèvements Stripe et échéanciers clients.',
    category: 'finance',
    isNew: true,
  },
  {
    slug: 'financial-management',
    title: 'Trésorerie & Pilotage Financier',
    shortDescription: 'Comptes bancaires, caisses, seuil de rentabilité et prévisions de trésorerie 30/60/90j.',
    category: 'finance',
  },
  {
    slug: 'contracts-agreements',
    title: 'Contrats Clients B2B',
    shortDescription: 'Modèles de contrats commerciaux, émission PDF numérotée et suivi des engagements.',
    category: 'finance',
    isNew: true,
  },
  {
    slug: 'employee-management',
    title: 'RH, Paie & Pointage',
    shortDescription: 'Dossiers employés, pointage présence, commissions, bulletins de paie et charges sociales.',
    category: 'rh',
  },
  {
    slug: 'scheduling',
    title: 'Rendez-vous & Agenda en ligne',
    shortDescription: 'Calendrier de réservation 24h/24, créneaux de 30 min et rappels automatiques.',
    category: 'rh',
  },
  {
    slug: 'customer-queue-management',
    title: 'File d\'attente digitale & SMS',
    shortDescription: 'Tickets de file d\'attente en temps réel, appel guichet et alertes SMS pour salons/cliniques.',
    category: 'rh',
  },
  {
    slug: 'cloud-telephony-video',
    title: 'Téléphonie Cloud & Visioconférence',
    shortDescription: 'Softphone WebRTC navigateur, lignes virtuelles et salles vidéo HD avec salle d\'attente.',
    category: 'rh',
    isNew: true,
  },
  {
    slug: 'api-developer-platform',
    title: 'API REST, Multi-Sociétés & Webhooks',
    shortDescription: 'Consolidation groupe multi-entreprises, API comptable et webhooks HMAC temps réel.',
    category: 'plateforme',
    isNew: true,
  },
];

const NAV_MODULE_SLUGS: MarketModuleSlug[] = [
  'point-of-sale',
  'whatsapp-business-hub',
  'ai-marketing-studio',
  'crm-sales-pipeline',
  'inventory-management',
  'invoicing',
  'financial-management',
  'marketplace',
  'cloud-telephony-video',
  'employee-management',
];

export function getMarketModuleLabels(): MarketModuleLabel[] {
  return MODULE_DEFINITIONS;
}

export function getSolutionsNavSubmenu(): { label: string; href: string }[] {
  const items = NAV_MODULE_SLUGS.map((slug) => {
    const mod = MODULE_DEFINITIONS.find((m) => m.slug === slug)!;
    return { label: mod.title, href: `/solutions/${mod.slug}` };
  });
  return [...items, { label: 'Toutes les 22 solutions →', href: '/solutions' }];
}
