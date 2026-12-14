import type { MarketCode } from '@/lib/markets/types';
import { getMarket } from '@/lib/markets/registry';
import { PROGRAMMATIC_INDUSTRIES } from '@/lib/ai/seo-engine/types';
import { getLocalCity, getMarketLocalCities, type LocalCity } from './local-cities';
import type { MarketModuleSlug } from './market-modules';

export interface LocalErpPageContent {
  industry: string;
  industryLabel: string;
  citySlug: string;
  cityName: string;
  districts: string[];
  title: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  heroModuleSlug: MarketModuleSlug;
  recommendedModules: MarketModuleSlug[];
  operationalChallenges: string[];
  localComplianceSummary: string;
  content: string[];
  faq: { question: string; answer: string }[];
  cta: string;
}

interface IndustryBlueprint {
  label: string;
  heroModule: MarketModuleSlug;
  recommended: MarketModuleSlug[];
  painPoints: string[];
  dailyWorkflow: string;
}

const INDUSTRY_BLUEPRINTS: Record<string, IndustryBlueprint> = {
  restaurants: {
    label: 'restaurants, maquis et cafés',
    heroModule: 'restaurant-pos',
    recommended: ['restaurant-pos', 'point-of-sale', 'inventory-management', 'whatsapp-business-hub'],
    painPoints: [
      'Bons papier égarés entre les serveurs en salle et la cuisine aux heures de pointe',
      'Écarts de stock sur les boissons, viandes et ingrédients coûteux (Food Cost non maîtrisé)',
      'Difficulté à séparer les encaissements espèces, Mobile Money et livraisons à emporter en fin de service',
    ],
    dailyWorkflow:
      'plan de salle interactif, commandes à emporter (Takeaway), écran cuisine KDS en temps réel et fiches recettes déduisant automatiquement chaque ingrédient vendu',
  },
  pharmacies: {
    label: 'pharmacies et parapharmacies',
    heroModule: 'inventory-management',
    recommended: ['inventory-management', 'point-of-sale', 'purchasing', 'financial-management'],
    painPoints: [
      'Pertes sèches liées aux médicaments et produits parapharmaceutiques arrivant à péremption en rayon',
      'Ruptures imprévues sur les références à forte rotation faute d\'alertes de réapprovisionnement',
      'Files d\'attente au comptoir lors des pics de fréquentation et suivi complexe des grossistes répartiteurs',
    ],
    dailyWorkflow:
      'traçabilité stricte des dates d\'expiration (« Expiring soon »), mise en quarantaine, lecture code-barres ultra-rapide en caisse POS et gestion rigoureuse des bons de commande fournisseurs',
  },
  'retail-stores': {
    label: 'boutiques, prêts-à-porter et commerces de détail',
    heroModule: 'point-of-sale',
    recommended: ['point-of-sale', 'inventory-management', 'whatsapp-business-hub', 'meta-facebook-shopping'],
    painPoints: [
      'Coulage en magasin et écarts entre le stock théorique et les articles réellement en rayon',
      'Ventes sur WhatsApp, Facebook et Instagram non synchronisées avec le stock de la boutique physique',
      'Manque de visibilité sur les articles les plus rentables et le capital immobilisé (+60 jours sans vente)',
    ],
    dailyWorkflow:
      'caisse tactile avec mode hors-ligne PWA, gestion des tailles/couleurs, étiquettes codes-barres et synchronisation directe avec WhatsApp Business, Facebook Shopping et votre boutique en ligne',
  },
  salons: {
    label: 'salons de coiffure, barbiers et instituts de beauté',
    heroModule: 'customer-queue-management',
    recommended: ['customer-queue-management', 'scheduling', 'employee-management', 'marketplace'],
    painPoints: [
      'Clients qui repartent devant une salle d\'attente bondée sans visibilité sur leur heure de passage',
      'Calcul manuel fastidieux des commissions par coiffeur, barbier ou esthéticienne en fin de mois',
      'Rendez-vous oubliés (« no-shows ») faute de rappels SMS automatiques et d\'agenda en ligne 24h/24',
    ],
    dailyWorkflow:
      'tickets numériques de file d\'attente (A001) avec alerte SMS, agenda par tranches de 30 minutes, réservation sur ZYVO Marketplace et calcul automatique des commissions employés',
  },
  clinics: {
    label: 'cliniques, cabinets médicaux et centres de soins',
    heroModule: 'scheduling',
    recommended: ['scheduling', 'customer-queue-management', 'invoicing', 'cloud-telephony-video'],
    painPoints: [
      'Engorgement de l\'accueil entre patients sur rendez-vous et urgences sans rendez-vous',
      'Suivi dispersé des factures patients, prises en charge assurances et règlements échelonnés',
      'Besoin de confidentialité stricte grâce à des permissions d\'accès séparées entre accueil, soins et direction',
    ],
    dailyWorkflow:
      'planning médical par praticien et département, contrôle de salle d\'attente en direct, facturation conforme avec assurances/échéanciers et téléconsultation vidéo HD sécurisée',
  },
  supermarkets: {
    label: 'supermarchés, superettes et commerces de gros',
    heroModule: 'point-of-sale',
    recommended: ['point-of-sale', 'inventory-management', 'purchasing', 'financial-management'],
    painPoints: [
      'Ralentissements aux caisses lors des coupures internet ou d\'électricité avec des milliers de références',
      'Gestion multi-caissiers exigeant un contrôle strict des remises, annulations et fonds de caisse',
      'Réapprovisionnement quotidien entre l\'entrepôt central et plusieurs points de vente urbains',
    ],
    dailyWorkflow:
      'multi-sessions de caisse verrouillées par PIN, lecture code-barres instantanée même hors-ligne, transferts inter-magasins contrôlés et Coffre Fiscal protégeant votre TVA et votre trésorerie',
  },
};

function getFiscalAndPaymentContext(marketCode: MarketCode) {
  if (marketCode === 'sn') {
    return {
      payments: 'Wave, Orange Money, Free Money, espèces (FCFA) et virements CBAO / Ecobank / BHS',
      fiscal: 'conformité SYSCOHADA révisé, mentions NINEA / RCCM, TVA à 18 % pour la DGID Sénégal et paie IRPP / IPRES',
      taxToolHref: '/outils/calculateur-tva',
    };
  }
  if (marketCode === 'ci') {
    return {
      payments: 'Orange Money, MTN MoMo, Moov Money, Wave, espèces (FCFA) et banques locales (SGCI, Ecobank CI, SIB, NSIA)',
      fiscal: 'conformité SYSCOHADA, numéro de compte contribuable (NCC / RCCM), TVA à 18 % DGI Côte d\'Ivoire et paie ITS / CNPS',
      taxToolHref: '/outils/calculateur-tva',
    };
  }
  return {
    payments: 'Orange Money, MTN Mobile Money (MoMo), espèces en francs guinéens (GNF) et banques locales (Ecobank, BICIGUI, UBA)',
    fiscal: 'conformité OHADA / SYSCOHADA, mentions NIF / RCCM, TVA à 18 % DGI Guinée et retenues salariales RTS / CNSS',
    taxToolHref: '/outils/calculateur-tva',
  };
}

export function buildLocalErpPage(
  marketCode: MarketCode,
  industry: string,
  citySlug: string
): LocalErpPageContent | null {
  const city = getLocalCity(marketCode, citySlug);
  if (!city) return null;

  const industryDef = PROGRAMMATIC_INDUSTRIES.find((i) => i.slug === industry);
  if (!industryDef) return null;

  const market = getMarket(marketCode);
  const blueprint = INDUSTRY_BLUEPRINTS[industry] ?? INDUSTRY_BLUEPRINTS['retail-stores'];
  const ctx = getFiscalAndPaymentContext(marketCode);
  const districtsList = city.districts ?? [];
  const districtsText = districtsList.length
    ? ` — notamment dans les quartiers et zones commerciales de ${districtsList.join(', ')} —`
    : '';
  const currency = market.currencySymbol;

  const headline = `Logiciel ERP & Caisse POS pour ${blueprint.label} à ${city.name}`;
  const metaTitle = `Logiciel ${blueprint.label.split(',')[0]} ${city.name} — Caisse POS, Stock & WhatsApp | ZYVO ${market.countryNameLocal}`;
  const metaDescription = `Gérez vos ${blueprint.label} à ${city.name} (${market.countryNameLocal}) avec ZYVO : ${blueprint.dailyWorkflow.slice(0, 95)}… Tarifs en ${currency}, essai gratuit 7 jours.`;

  const content = [
    `À ${city.name}${districtsText}, les dirigeants de ${blueprint.label} opèrent dans un environnement commercial dynamique où la rapidité d'encaissement, la maîtrise du stock et la fidélisation sur mobile déterminent directement la rentabilité nette en ${currency}.`,
    `Avec ZYVO ERP, votre établissement à ${city.name} remplace les cahiers manuels et les logiciels déconnectés par une plateforme unifiée : ${blueprint.dailyWorkflow}. Chaque transaction enregistrée au comptoir ou en ligne met instantanément à jour votre inventaire, votre fiche client CRM et votre trésorerie.`,
    `Adapté aux réalités terrain de ${market.countryNameLocal}, ZYVO trace séparément tous vos modes de règlement (${ctx.payments}) par session caissier. En cas de fluctuation du réseau 3G/4G ou fibre à ${city.name}, le moteur PWA hors-ligne permet à vos équipes de continuer à servir vos clients sans perte de chiffre d'affaires.`,
    `Sur le plan administratif et comptable, ZYVO sécurise votre croissance grâce à une gestion structurée : ${ctx.fiscal}. Vos journaux de ventes, rapports de marge et mouvements de trésorerie s'exportent en un clic aux formats PDF, Excel et CSV pour votre cabinet comptable.`,
    `Pour accélérer votre acquisition locale à ${city.name}, ZYVO intègre également le WhatsApp Business Hub (campagnes de masse, groupes clients et agent IA 24h/24), la synchronisation Facebook & Instagram Shopping ainsi que la publication directe de vos offres sur ZYVO Marketplace.`,
  ];

  const faq = [
    {
      question: `Quels modules ZYVO sont inclus pour les ${blueprint.label} à ${city.name} ?`,
      answer: `Un seul abonnement ZYVO donne accès à la caisse POS hors-ligne, la gestion de stock multi-magasins, la facturation TVA en ${currency}, le CRM WhatsApp, la gestion RH/commissions et la trésorerie — sans frais cachés par module.`,
    },
    {
      question: `Comment ZYVO gère-t-il les paiements mobiles et espèces à ${city.name} ?`,
      answer: `Chaque encaissement (${ctx.payments}) est ventilé dans la session du caissier et dans le grand livre de trésorerie, éliminant les écarts de caisse en fin de journée.`,
    },
    {
      question: `Que se passe-t-il en cas de coupure internet dans notre point de vente à ${city.name} ?`,
      answer: `Grâce à l'architecture PWA hors-ligne de ZYVO, votre caisse conserve le catalogue actif localement, continue d'éditer les tickets et synchronise automatiquement les écritures dès le retour de la connexion.`,
    },
    {
      question: `Combien coûte ZYVO en ${currency} et comment démarrer à ${city.name} ?`,
      answer: `Vous bénéficiez de 7 jours d'essai gratuit complet sans carte bancaire internationale, suivis de plans transparents en ${currency} avec support et accompagnement WhatsApp en français.`,
    },
  ];

  return {
    industry,
    industryLabel: blueprint.label,
    citySlug,
    cityName: city.name,
    districts: districtsList,
    title: `ZYVO — ${blueprint.label} à ${city.name}`,
    headline,
    metaTitle,
    metaDescription,
    keywords: `logiciel ${industry} ${city.name}, caisse POS ${city.name}, ERP ${blueprint.label.split(',')[0]} ${city.name}, gestion stock ${city.name}, ZYVO ${market.countryNameLocal}`,
    heroModuleSlug: blueprint.heroModule,
    recommendedModules: blueprint.recommended,
    operationalChallenges: blueprint.painPoints,
    localComplianceSummary: `${ctx.fiscal} · Paiements : ${ctx.payments}.`,
    content,
    faq,
    cta: `Démarrez votre essai gratuit 7 jours pour votre activité à ${city.name}`,
  };
}

export function getAllLocalErpParams(marketCode: MarketCode): { industry: string; city: string }[] {
  const cities = getMarketLocalCities(marketCode);
  if (!cities.length) return [];

  const params: { industry: string; city: string }[] = [];
  for (const industry of PROGRAMMATIC_INDUSTRIES) {
    for (const city of cities) {
      params.push({ industry: industry.slug, city: city.slug });
    }
  }
  return params;
}
