import type { MarketConfig } from '@/lib/markets/types';
import { getSolutionsNavSubmenu } from '@/data/markets/market-modules';

export const ciMarket: MarketConfig = {
  code: 'ci',
  countryName: 'Côte d\'Ivoire',
  countryNameLocal: 'Côte d\'Ivoire',
  flag: '🇨🇮',
  locale: 'fr_CI',
  hreflang: 'fr-CI',
  language: 'fr',
  languageLabel: 'Français',
  currency: 'XOF',
  currencySymbol: 'FCFA',
  timezone: 'Africa/Abidjan',
  routePrefix: '/ci',
  active: true,
  contact: {
    email: 'commercial@zyvoerp.com',
    supportEmail: 'support@zyvoerp.com',
    phone: '+1 9735249725',
    whatsapp: '+19735249725',
    address: {
      street: 'Cocody',
      district: 'Cocody',
      city: 'Abidjan',
      country: 'CI',
    },
  },
  tagline: 'Logiciel de gestion d\'entreprise pour les PME ivoiriennes',
  description:
    'ZYVO aide les commerçants, restaurateurs, salons, pharmacies et entreprises de services en Côte d\'Ivoire à digitaliser leurs opérations : caisse, stock, clients, employés, facturation et rapports — optimisé pour mobile, Orange Money, MTN MoMo et connexions locales.',
  trustMessage:
    'La plateforme cloud conçue pour les réalités du marché ivoirien — mobile-first, Orange Money & MTN MoMo et support en français.',
  valueProposition:
    'Pensé pour Abidjan et les régions : simple à prendre en main, même avec une connexion limitée.',
  signup: {
    language: 'fr',
    country: { id: 54, name: 'Côte d\'Ivoire', code: 'ci' },
    currency: { code: 'XOF', currency: 'West African CFA Franc', digits: 0, number: 952 },
  },
  hero: {
    eyebrow:
      'Logiciel de gestion pour boutiques, restaurants, salons et pharmacies en Côte d\'Ivoire',
    title: 'Logiciel de gestion d\'entreprise pour les PME ivoiriennes',
    subtitle:
      'Caisse (POS), inventaire, clients, employés, rendez-vous, facturation et tableaux de bord — un système simple, en français, adapté au marché ivoirien.',
    valueProposition:
      'Orange Money, MTN MoMo, Moov Money, mode hors-ligne partiel et interface légère pour les connexions 4G d\'Abidjan, Bouaké, Yamoussoukro et Korhogo.',
    primaryCta: 'Essai gratuit 7 jours',
    secondaryCta: 'Demander une démo',
    trustBadges: ['Essai gratuit', 'Sans carte bancaire', 'Support en français'],
    highlights: ['Mobile-first', 'Orange Money & MTN MoMo', 'Multi-boutiques', 'Support local'],
    audiencesLabel: 'Conçu pour',
    audiences: [
      'Boutiques & superettes',
      'Restaurants & maquis',
      'Salons & coiffure',
      'Pharmacies',
      'Quincailleries',
      'Transport & logistique',
      'Services B2B',
      'Commerce de gros',
    ],
    imageAlt:
      'Tableau de bord ZYVO montrant les ventes, le stock et la gestion d\'équipe pour une PME en Côte d\'Ivoire',
  },
  stats: [
    { value: '90%', label: 'des PME utilisent le mobile comme outil principal' },
    { value: '4G', label: 'optimisé pour les connexions locales' },
    { value: '7 jours', label: 'd\'essai gratuit sans engagement' },
    { value: '24h', label: 'support commercial en français' },
  ],
  whyLocal: {
    title: 'Pourquoi ZYVO en Côte d\'Ivoire ?',
    subtitle:
      'Le marché du logiciel en Côte d\'Ivoire évolue vite : digitalisation des caisses, traçabilité du stock, conformité fiscale DGI et paiements Orange Money et MTN MoMo. ZYVO répond aux besoins réels des entrepreneurs ivoiriens.',
    points: [
      {
        title: 'Paiements mobiles intégrés',
        description:
          'Encaissez et suivez les paiements Orange Money, MTN MoMo et Moov Money directement à la caisse. Réduisez les erreurs de caisse et gardez une trace claire de chaque transaction en FCFA.',
      },
      {
        title: 'Conçu pour la connexion locale',
        description:
          'Interface légère, synchronisation intelligente et mode dégradé pour continuer à vendre même quand le réseau fluctue — lors des coupures à Abidjan, Bouaké ou dans les régions.',
      },
      {
        title: 'Gestion multi-points de vente',
        description:
          'Gérez plusieurs boutiques à Cocody, Plateau, Marcory, Yopougon ou dans les régions depuis un seul tableau de bord. Stock, ventes et équipes centralisés.',
      },
      {
        title: 'Facturation & conformité DGI',
        description:
          'Générez des factures conformes avec NCC (Compte contribuable), suivez la TVA à 18 % et préparez vos déclarations pour la DGI Côte d\'Ivoire. Moins de paperasse, plus de visibilité sur votre marge.',
      },
      {
        title: 'Formation & onboarding en français',
        description:
          'Équipe de mise en route, tutoriels en français et accompagnement WhatsApp pour vos caissiers et gérants — pas besoin d\'être expert en informatique.',
      },
      {
        title: 'Tarifs en FCFA',
        description:
          'Plans transparents en FCFA, facturation mensuelle ou annuelle, sans surprise. Paiement par Orange Money, MTN MoMo, Wave, virement ou espèces.',
      },
    ],
  },
  mobileMoney: {
    title: 'Paiements adaptés au marché ivoirien',
    subtitle:
      'En Côte d\'Ivoire, Orange Money, MTN Mobile Money, Moov Money et Wave dominent les paiements quotidiens. ZYVO s\'adapte aux habitudes de vos clients.',
    methods: [
      {
        name: 'Orange Money',
        description:
          'Référence incontournable en Côte d\'Ivoire. Enregistrez les encaissements Orange Money à la caisse et réconciliez automatiquement votre journal en FCFA.',
      },
      {
        name: 'MTN Mobile Money (MoMo)',
        description:
          'Acceptez et tracez chaque paiement MTN MoMo à la caisse comme en ligne. Idéal pour les boutiques, salons, maquis et pharmacies à Abidjan et Bouaké.',
      },
      {
        name: 'Moov Money & Wave',
        description:
          'Suivez vos règlements Moov Money et Wave Côte d\'Ivoire dans le même journal de trésorerie pour offrir tous les choix à vos acheteurs.',
      },
      {
        name: 'Espèces & Banques locales',
        description:
          'Gérez les espèces (FCFA) et vos comptes bancaires ivoiriens (SGCI, Ecobank CI, SIB, NSIA Banque, Banque Atlantique CI) dans un seul grand livre.',
      },
    ],
    note:
      'Tracez l\'ensemble de vos encaissements Mobile Money, espèces et virements par session caissier avec rapprochement financier complet en FCFA.',
  },
  industries: [
    {
      id: 'retail',
      name: 'Boutiques & commerce de détail',
      description:
        'Superettes, boutiques de mode, électronique et quincailleries à Abidjan et en province. Gestion stock, codes-barres et caisse rapide en FCFA.',
      href: '/industries/retail',
      icon: 'store',
    },
    {
      id: 'restaurants',
      name: 'Restaurants & maquis',
      description:
        'Caisse rapide, gestion des menus, commandes et suivi des ventes journalières pour restaurants, maquis et traiteurs.',
      href: '/industries/restaurants',
      icon: 'utensils',
    },
    {
      id: 'salons',
      name: 'Salons & coiffure',
      description:
        'Rendez-vous, file d\'attente SMS, gestion des prestations et commissions pour salons de coiffure et instituts de beauté.',
      href: '/industries/salons',
      icon: 'scissors',
    },
    {
      id: 'pharmacies',
      name: 'Pharmacies & parapharmacies',
      description:
        'Suivi des lots, dates de péremption, ventes OTC et rapports pour pharmacies urbaines et de quartier en Côte d\'Ivoire.',
      href: '/industries/pharmacies',
      icon: 'pill',
    },
    {
      id: 'logistics',
      name: 'Transport & logistique',
      description:
        'Suivi des expéditions, clients, facturation et flotte pour entreprises de transport et distribution en Côte d\'Ivoire.',
      href: '/industries/logistics',
      icon: 'truck',
    },
    {
      id: 'services',
      name: 'Services & B2B',
      description:
        'Devis, factures, suivi clients et projets pour cabinets, prestataires et entreprises de services.',
      href: '/industries/services',
      icon: 'building',
    },
  ],
  features: [
    {
      title: 'Caisse (POS) rapide',
      description:
        'Encaissement en quelques secondes, tickets personnalisés, mode hors-ligne PWA et gestion multi-caissiers sur PC ou tablette.',
    },
    {
      title: 'WhatsApp Business & IA',
      description:
        'Boîte de réception unifiée Cloud API, campagnes WhatsApp de masse, groupes clients et agent IA 24h/24.',
    },
    {
      title: 'Inventaire & stock',
      description:
        'Alertes de rupture, dates de péremption, transferts inter-magasins et valorisation du stock en temps réel en FCFA.',
    },
    {
      title: 'Clients & fidélité',
      description:
        'Fiche Client 360°, QR Code d\'inscription, crédit B2B, groupes clients et campagnes SMS bidirectionnelles.',
    },
    {
      title: 'Marketplace & E-commerce',
      description:
        'Boutique en ligne synchronisée, Facebook Shopping, Dropshipping CJ/AliExpress et visibilité sur ZYVO Marketplace.',
    },
    {
      title: 'Employés & permissions',
      description:
        'Pointage présence, rôles, commissions automatiques et calcul mensuel des salaires (ITS / CNPS).',
    },
    {
      title: 'Rendez-vous & file d\'attente',
      description:
        'Agenda en ligne par tranches de 30 min, tickets numériques de file d\'attente et alertes SMS pour salons et cliniques.',
    },
    {
      title: 'Comptabilité & rapports',
      description:
        'Trésorerie multi-banques, Coffre Fiscal TVA 18 %, prévisions à 90 jours et exports Excel/PDF SYSCOHADA.',
    },
  ],
  pricing: {
    title: 'Tarifs transparents en FCFA',
    subtitle:
      'Des plans adaptés aux PME ivoiriennes — de la boutique de quartier au réseau multi-magasins. Essai gratuit de 7 jours.',
    annualLabel: 'Annuel',
    monthlyLabel: 'Mensuel',
    savingsNote: 'Économisez 20 % avec la facturation annuelle',
    plans: [
      {
        id: 'starter',
        name: 'Essentiel',
        description: 'Pour les petites boutiques et commerces qui démarrent',
        monthlyPrice: 14_950,
        annualPrice: 11_950,
        currency: 'XOF',
        currencySymbol: 'FCFA',
        users: 'Jusqu\'à 3 utilisateurs',
        features: [
          'Caisse (POS) & mode hors-ligne',
          'Inventaire & codes-barres',
          'Facturation & devis TVA 18 %',
          'CRM Clients & QR inscription',
          'Support en français',
        ],
        cta: 'Essai gratuit 7 jours',
        popular: false,
      },
      {
        id: 'growth',
        name: 'Croissance',
        description: 'Pour les entreprises en expansion à Abidjan et dans les régions',
        monthlyPrice: 29_950,
        annualPrice: 23_950,
        currency: 'XOF',
        currencySymbol: 'FCFA',
        users: 'Jusqu\'à 10 utilisateurs',
        features: [
          'Tout Essentiel',
          'WhatsApp Business Hub & SMS',
          'Boutique en ligne & ZYVO Marketplace',
          'RH, Pointage & Paie (ITS/CNPS)',
          'Rendez-vous & File d\'attente',
          'Trésorerie & Coffre Fiscal',
        ],
        cta: 'Essai gratuit 7 jours',
        popular: true,
      },
      {
        id: 'business',
        name: 'Entreprise',
        description: 'Pour les groupes, chaînes et opérations multi-sites',
        monthlyPrice: 59_950,
        annualPrice: 47_950,
        currency: 'XOF',
        currencySymbol: 'FCFA',
        users: 'Utilisateurs illimités',
        features: [
          'Tout Croissance',
          'Multi-magasins & Logistique',
          'Studio IA, Facebook Shopping & Dropshipping',
          'Téléphonie Cloud & Visioconférence HD',
          'API REST Multi-Sociétés & Webhooks',
          'Gestionnaire de compte dédié',
        ],
        cta: 'Contacter les ventes',
        popular: false,
      },
    ],
    footnote:
      'Tarifs indicatifs en FCFA. Paiement par Orange Money, MTN MoMo, Wave, virement ou arrangement local. TVA applicable selon la réglementation en vigueur.',
  },
  faqs: [
    {
      question: 'ZYVO est-il conforme au SYSCOHADA et à la DGI en Côte d\'Ivoire ?',
      answer:
        'Oui. La Côte d\'Ivoire est membre de l\'OHADA et applique le référentiel comptable SYSCOHADA. ZYVO génère des factures numérotées avec NCC, suit la TVA à 18 % et exporte les journaux de ventes pour vos déclarations à la Direction Générale des Impôts (DGI). Consultez votre expert-comptable pour la conformité spécifique à votre secteur.',
    },
    {
      question: 'Quel est le meilleur logiciel de caisse pour une boutique à Abidjan ?',
      answer:
        'ZYVO offre une caisse POS cloud adaptée aux boutiques de Cocody, Plateau, Yopougon, Marcory et en province : encaissement rapide, Orange Money, MTN MoMo, Moov Money, Wave, gestion stock et rapports en FCFA. Essai gratuit de 7 jours sans carte bancaire internationale.',
    },
    {
      question: 'ZYVO fonctionne-t-il avec une connexion internet lente ?',
      answer:
        'Oui. ZYVO est optimisé pour les connexions 4G courantes en Côte d\'Ivoire. La caisse continue de fonctionner en mode PWA hors-ligne et synchronise les données dès que le réseau revient.',
    },
    {
      question: 'Puis-je payer en FCFA ?',
      answer:
        'Absolument. Tous nos plans sont facturés en FCFA (XOF). Nous acceptons Orange Money, MTN MoMo, Wave, le virement bancaire et d\'autres moyens de paiement locaux sur demande.',
    },
    {
      question: 'Orange Money, MTN MoMo, Moov Money et Wave sont-ils supportés ?',
      answer:
        'Vous enregistrez et ventilez tous vos encaissements Orange Money, MTN MoMo, Moov Money et Wave directement à la caisse avec rapprochement complet par session caissier et en trésorerie.',
    },
    {
      question: 'ZYVO est-il conforme aux exigences de la DGI ?',
      answer:
        'ZYVO génère des factures avec mentions légales (NCC, TVA 18 %), avoirs numérotés, journaux de ventes et exports Excel/CSV pour faciliter vos déclarations fiscales.',
    },
    {
      question: 'Puis-je gérer plusieurs boutiques à Abidjan ?',
      answer:
        'Oui, à partir du plan Croissance. Vous centralisez le stock, les ventes et les rapports de Cocody, Plateau, Yopougon, Marcory ou d\'autres communes depuis un seul compte.',
    },
    {
      question: 'Proposez-vous une formation en français ?',
      answer:
        'Oui. Nous offrons des tutoriels en français, une documentation complète et un accompagnement WhatsApp pour la mise en route de votre équipe.',
    },
    {
      question: 'Quel matériel faut-il pour utiliser ZYVO ?',
      answer:
        'Un smartphone Android, une tablette ou un ordinateur avec navigateur moderne suffit. Pour la caisse, nous recommandons une tablette ou un PC avec imprimante thermique 80 mm.',
    },
    {
      question: 'Y a-t-il un essai gratuit ?',
      answer:
        'Oui, 7 jours d\'essai gratuit avec accès complet. Aucune carte bancaire internationale requise pour démarrer.',
    },
  ],
  pages: {
    home: {
      title: 'ZYVO Côte d\'Ivoire — Logiciel de gestion ERP, POS & WhatsApp pour PME à Abidjan',
      description:
        'Digitalisez votre boutique, restaurant, salon ou pharmacie en Côte d\'Ivoire. Caisse POS, WhatsApp Business, stock, RH et comptabilité en français — Orange Money, MTN MoMo, FCFA, essai gratuit 7 jours.',
      keywords:
        'logiciel gestion entreprise Côte d\'Ivoire, POS Abidjan, caisse enregistreuse Côte d\'Ivoire, ERP PME Côte d\'Ivoire, WhatsApp Business CRM Abidjan, Orange Money MTN MoMo caisse, logiciel boutique Abidjan',
      path: '/ci',
    },
    features: {
      title: 'Fonctionnalités — Plateforme tout-en-un pour entreprises ivoiriennes',
      description:
        'Découvrez les fonctionnalités ZYVO : caisse POS, inventaire, employés, rendez-vous, file d\'attente SMS, comptabilité et rapports — adaptés au marché ivoirien.',
      keywords: 'fonctionnalités ZYVO Côte d\'Ivoire, POS inventaire Abidjan, logiciel caisse Côte d\'Ivoire',
      path: '/ci/features',
    },
    pricing: {
      title: 'Tarifs ZYVO Côte d\'Ivoire — Plans en FCFA dès 11 950 FCFA/mois',
      description:
        'Tarifs ZYVO en FCFA à partir de 11 950 FCFA/mois (annuel). Essai gratuit 7 jours pour les PME ivoiriennes. Comparez Essentiel, Croissance et Entreprise.',
      keywords: 'tarifs ZYVO Côte d\'Ivoire, prix logiciel gestion Abidjan, ERP FCFA',
      path: '/ci/pricing',
    },
    about: {
      title: 'À propos de ZYVO en Côte d\'Ivoire',
      description:
        'ZYVO accompagne la digitalisation des PME ivoiriennes — d\'Abidjan aux régions. Découvrez notre mission et notre approche locale.',
      keywords: 'ZYVO Côte d\'Ivoire, entreprise logiciel Abidjan',
      path: '/ci/about',
    },
    contact: {
      title: 'Contactez ZYVO Côte d\'Ivoire — Devis & démonstration',
      description:
        'Demandez une démo ou un devis pour votre entreprise en Côte d\'Ivoire. Support en français, réponse sous 24h ouvrées.',
      keywords: 'contact ZYVO Côte d\'Ivoire, démo logiciel Abidjan',
      path: '/ci/contact',
    },
    faq: {
      title: 'FAQ — Questions fréquentes ZYVO Côte d\'Ivoire',
      description:
        'Réponses aux questions sur ZYVO en Côte d\'Ivoire : Orange Money, MTN MoMo, TVA DGI, multi-boutiques Abidjan et essai gratuit.',
      keywords: 'FAQ ZYVO Côte d\'Ivoire, questions logiciel gestion Abidjan',
      path: '/ci/faq',
    },
    demo: {
      title: 'Réserver une démo — ZYVO Côte d\'Ivoire',
      description:
        'Planifiez une démonstration gratuite de ZYVO pour votre entreprise en Côte d\'Ivoire. Présentation en français par notre équipe.',
      keywords: 'démo ZYVO Côte d\'Ivoire, présentation logiciel Abidjan',
      path: '/ci/demo',
    },
    solutions: {
      title: 'Solutions — Outils de gestion pour entreprises ivoiriennes',
      description:
        'Solutions ZYVO pour la caisse, l\'inventaire, les employés, la logistique et plus — adaptées aux PME en Côte d\'Ivoire.',
      keywords: 'solutions gestion Côte d\'Ivoire, POS inventaire Abidjan',
      path: '/ci/solutions',
    },
  },
  navigation: [
    {
      label: 'Solutions',
      href: '/solutions',
      submenu: getSolutionsNavSubmenu(),
    },
    {
      label: 'Secteurs',
      href: '/industries',
      submenu: [
        { label: 'Boutiques & retail', href: '/industries/retail' },
        { label: 'Restaurants & maquis', href: '/industries/restaurants' },
        { label: 'Salons & coiffure', href: '/industries/salons' },
        { label: 'Pharmacies', href: '/industries/pharmacies' },
        { label: 'Transport & logistique', href: '/industries/logistics' },
      ],
    },
    {
      label: 'Produit',
      href: '/features',
      submenu: [
        { label: 'Fonctionnalités', href: '/features' },
        { label: 'Tarifs', href: '/pricing' },
        { label: 'FAQ', href: '/faq' },
        { label: 'Outils gratuits — QR, codes-barres & fiscal', href: '/outils' },
      ],
    },
    {
      label: 'Entreprise',
      href: '/about',
      submenu: [
        { label: 'À propos', href: '/about' },
        { label: 'Partenariats', href: '/partnerships' },
        { label: 'Services web & logiciel', href: '/services' },
        { label: 'Contact', href: '/contact' },
        { label: 'Blog', href: '/blog' },
      ],
    },
    {
      label: 'Services',
      href: '/services',
      submenu: [
        { label: 'Sites web sur mesure', href: '/services/custom-website-development' },
        { label: 'Logiciels métier', href: '/services/custom-software-development' },
        { label: 'Maintenance', href: '/services/website-maintenance-services' },
      ],
    },
  ],
  footerTagline:
    'Accompagner la digitalisation des PME ivoiriennes — d\'Abidjan à Bouaké, Yamoussoukro et Man.',
};
