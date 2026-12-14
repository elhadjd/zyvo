import type { MarketCode } from '@/lib/markets/types';
import type { GnSeoPageMeta } from '@/data/markets/gn-seo';
import type { MarketModuleSlug } from '@/data/markets/market-modules';

export interface SolutionContent {
  title: string;
  breadcrumb: string;
  subtitle: string;
  overviewLead: string;
  benefits: string[];
  features: string[];
  workflowSteps: { title: string; description: string }[];
  kpis: { metric: string; label: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: MarketModuleSlug[];
  seoKeywords: string[];
}

interface CountryContext {
  code: 'gn' | 'sn' | 'ci';
  country: string;
  inCountry: string;
  adjectivePl: string;
  capital: string;
  districts: string;
  secondaryCities: string;
  currency: string;
  mobileMoney: string;
  banks: string;
  taxAuthority: string;
  taxId: string;
  payrollTax: string;
  starterPrice: string;
}

const COUNTRY_CTX: Record<'gn' | 'sn' | 'ci', CountryContext> = {
  gn: {
    code: 'gn',
    country: 'Guinée',
    inCountry: 'en Guinée',
    adjectivePl: 'guinéennes',
    capital: 'Conakry',
    districts: 'Kaloum, Ratoma, Matam, Dixinn et Madina',
    secondaryCities: 'Kindia, Labé, Kankan et Nzérékoré',
    currency: 'GNF',
    mobileMoney: 'Orange Money et MTN Mobile Money (MoMo)',
    banks: 'Ecobank Guinée, BICIGUI, UBA et Vista Bank',
    taxAuthority: 'DGI Guinée',
    taxId: 'NIF / RCCM',
    payrollTax: 'RTS et cotisations CNSS (5 %)',
    starterPrice: '180 000 FG/mois',
  },
  sn: {
    code: 'sn',
    country: 'Sénégal',
    inCountry: 'au Sénégal',
    adjectivePl: 'sénégalaises',
    capital: 'Dakar',
    districts: 'Plateau, Almadies, Sandaga, Pikine et Guédiawaye',
    secondaryCities: 'Thiès, Saint-Louis, Mbour, Kaolack et Touba',
    currency: 'FCFA',
    mobileMoney: 'Wave, Orange Money et Free Money',
    banks: 'CBAO Attijariwafa, Ecobank Sénégal, BHS et Banque Atlantique',
    taxAuthority: 'DGID Sénégal',
    taxId: 'NINEA / RCCM',
    payrollTax: 'IRPP, TRIMF et cotisations IPRES (5,6 %)',
    starterPrice: '11 950 FCFA/mois',
  },
  ci: {
    code: 'ci',
    country: "Côte d'Ivoire",
    inCountry: "en Côte d'Ivoire",
    adjectivePl: 'ivoiriennes',
    capital: 'Abidjan',
    districts: 'Cocody, Plateau, Marcory, Adjamé et Yopougon',
    secondaryCities: 'Bouaké, Yamoussoukro, San-Pédro et Korhogo',
    currency: 'FCFA',
    mobileMoney: 'Orange Money, MTN MoMo, Moov Money et Wave',
    banks: 'SGCI, Ecobank CI, SIB, NSIA Banque et Banque Atlantique',
    taxAuthority: "DGI Côte d'Ivoire",
    taxId: 'NCC (Compte contribuable) / RCCM',
    payrollTax: 'ITS réformé et cotisations CNPS (6,3 %)',
    starterPrice: '11 950 FCFA/mois',
  },
};

function buildCountrySolutions(c: CountryContext): Record<MarketModuleSlug, SolutionContent> {
  return {
    'point-of-sale': {
      title: `Logiciel Caisse (POS) Tactile & Hors-Ligne ${c.inCountry}`,
      breadcrumb: 'Caisse POS',
      subtitle: `Encaissez en moins de 5 secondes en espèces (${c.currency}), carte ou ${c.mobileMoney} — avec mode hors-ligne PWA pour continuer à vendre même lors des coupures réseau à ${c.capital}.`,
      overviewLead: `Conçu pour les boutiques, superettes, pharmacies et commerces à fort trafic de ${c.districts} comme de ${c.secondaryCities}, ZYVO POS synchronise chaque ticket avec votre stock, votre trésorerie et votre TVA 18 % en temps réel.`,
      benefits: [
        `Encaissement tactile ultra-rapide en ${c.currency} avec lecteur code-barres USB/Bluetooth`,
        `Suivi précis des paiements ${c.mobileMoney}, espèces et cartes par session caissier`,
        `Mode hors-ligne PWA intégré : zéro perte de vente en cas d'instabilité 3G/4G ou Wi-Fi`,
        'Verrouillage par code PIN et permissions strictes sur les remises, annulations et remboursements',
        'Déduction immédiate du stock et clôture de caisse (rapport Z) sans écart en fin de journée',
      ],
      features: [
        'Catalogue visuel avec filtres rapides par famille, favoris et recherche instantanée SKU',
        'Panier actif avec calcul automatique TVA 18 % (ou exonération), remises et multi-paiements',
        'Gestion multi-caisses (ouverture avec fond de caisse, entrées/sorties espèces, clôture)',
        'Impression thermique ESC/POS 80 mm et envoi du reçu par WhatsApp ou e-mail',
        'Synchronisation temps réel avec la gestion de stock multi-magasins et la trésorerie',
        'Fonctionne sur PC Windows, Mac, iPad et tablettes Android abordables',
      ],
      workflowSteps: [
        {
          title: 'Ouvrez la session caissier',
          description: `Déclarez le fond de caisse en ${c.currency} et connectez votre douchette code-barres ou imprimante tickets.`,
        },
        {
          title: 'Scannez ou touchez les articles',
          description: 'Ajoutez les produits en 1 clic ; les variantes, promotions et taxes se calculent automatiquement.',
        },
        {
          title: 'Encaissez & clôturez sans erreur',
          description: `Validez le règlement (${c.mobileMoney}, espèces, carte) et obtenez votre rapport de clôture instantané.`,
        },
      ],
      kpis: [
        { metric: '< 5 sec', label: 'Temps par encaissement', detail: 'Interface tactile fluide pensée pour les heures de pointe.' },
        { metric: '100 %', label: 'Continuité hors-ligne', detail: 'Moteur PWA local qui synchronise dès le retour internet.' },
        { metric: 'Temps réel', label: 'Stock & Trésorerie liés', detail: 'Chaque vente met à jour vos marges et vos journaux.' },
      ],
      faqs: [
        {
          question: `ZYVO POS continue-t-il de fonctionner si internet coupe à ${c.capital} ?`,
          answer: 'Oui. Le mode PWA hors-ligne garde votre catalogue actif en mémoire locale afin d\'encaisser sans interruption et synchronise automatiquement toutes les ventes dès le rétablissement de la connexion.',
        },
        {
          question: `Peut-on tracer séparément les encaissements ${c.mobileMoney} et les espèces ?`,
          answer: `Oui. Chaque mode de paiement (${c.mobileMoney}, espèces en ${c.currency}, virement ou carte) est comptabilisé séparément dans la session de caisse et la trésorerie.`,
        },
        {
          question: 'Quel matériel faut-il pour installer ZYVO POS en boutique ?',
          answer: 'Une simple tablette Android, un iPad ou un ordinateur portable suffit, complété au besoin par une imprimante thermique 80 mm et un lecteur code-barres standard.',
        },
      ],
      relatedSlugs: ['restaurant-pos', 'inventory-management', 'invoicing', 'whatsapp-business-hub'],
      seoKeywords: [
        `logiciel caisse POS ${c.country}`,
        `caisse enregistreuse ${c.capital}`,
        `POS ${c.mobileMoney.split(',')[0]} ${c.country}`,
        `logiciel boutique ${c.capital}`,
        `caisse tactile hors ligne ${c.country}`,
      ],
    },
    'restaurant-pos': {
      title: `POS Restaurant, Gestion des Tables & Écran Cuisine (KDS) ${c.inCountry}`,
      breadcrumb: 'POS Restaurant & KDS',
      subtitle: `Pilotez votre salle, vos commandes à emporter, vos réservations et votre écran cuisine (KDS) en direct — idéal pour restaurants, maquis, cafés et lounges à ${c.capital}.`,
      overviewLead: `Fini les bons papier perdus entre la salle et la cuisine : ZYVO Restaurant POS relie vos serveurs sur tablette à l'écran cuisine et déduit automatiquement les ingrédients de votre stock.`,
      benefits: [
        'Plan de salle multi-espaces (salle climatisée, terrasse, VIP) avec statut des tables en direct',
        'Envoi instantané des commandes vers l\'écran cuisine (Kitchen Display System) sans erreur',
        'Onglet dédié Vente à emporter (Takeaway) et gestion intégrée des réservations clients',
        `Partage d'addition par convive ou article et encaissement rapide en ${c.currency} ou Mobile Money`,
        'Déduction automatique des matières premières grâce aux fiches recettes (produits composés)',
      ],
      features: [
        'Création illimitée de salles et de tables avec suivi du nombre de commandes actives',
        'Terminal Cuisine (KDS) temps réel affichant les plats en attente de préparation',
        'Module Réservations intégré pour planifier vos services du midi et du soir',
        'Fiches techniques & consommation dérivée pour contrôler le coût matière (Food Cost)',
        'Permissions par serveur, chef de rang et caissier avec suivi du chiffre d\'affaires par employé',
        'Publication directe de votre carte digitale sur ZYVO Marketplace',
      ],
      workflowSteps: [
        {
          title: 'Ouvrez une table ou une commande à emporter',
          description: 'Sélectionnez la table sur le plan de salle ou basculez sur l\'onglet Takeaway au comptoir.',
        },
        {
          title: 'Transmettez en cuisine en 1 clic',
          description: 'Les plats s\'affichent instantanément sur l\'écran KDS de la cuisine par ordre d\'arrivée.',
        },
        {
          title: 'Encaissez & contrôlez vos coûts matière',
          description: `Imprimez l'addition en ${c.currency}, encaissez via ${c.mobileMoney} et suivez la marge nette du service.`,
        },
      ],
      kpis: [
        { metric: '0 Bon perdu', label: 'Liaison Salle → Cuisine', detail: 'Transmission numérique instantanée vers le KDS.' },
        { metric: '3 Modes', label: 'Tables, À emporter & Réservations', detail: 'Tout votre établissement dans une seule session.' },
        { metric: 'Food Cost', label: 'Fiches Recettes Liées', detail: 'Déduction automatique des ingrédients vendus.' },
      ],
      faqs: [
        {
          question: `Ce module convient-il aussi bien aux grands restaurants qu'aux maquis et fast-foods à ${c.capital} ?`,
          answer: 'Tout à fait. Vous pouvez utiliser le plan de salle complet pour le service à table ou uniquement le mode comptoir / vente à emporter pour la restauration rapide.',
        },
        {
          question: 'Faut-il un écran propriétaire coûteux pour la cuisine ?',
          answer: 'Non. N\'importe quelle tablette Android ou écran connecté en Wi-Fi affiche la vue Cuisine (KDS) de ZYVO.',
        },
        {
          question: 'Peut-on gérer un bar/restaurant et une boutique dans le même compte ZYVO ?',
          answer: 'Oui. ZYVO permet d\'ouvrir simultanément une session caisse retail et une session Restaurant sous la même comptabilité.',
        },
      ],
      relatedSlugs: ['point-of-sale', 'inventory-management', 'marketplace', 'employee-management'],
      seoKeywords: [
        `logiciel restaurant ${c.country}`,
        `caisse POS restaurant ${c.capital}`,
        `logiciel maquis café ${c.capital}`,
        `écran cuisine KDS ${c.country}`,
        `gestion tables restaurant ${c.country}`,
      ],
    },
    'whatsapp-business-hub': {
      title: `WhatsApp Business Hub — Boîte Unifiée, Campagnes de Masse & Rapports ${c.inCountry}`,
      breadcrumb: 'WhatsApp Business',
      subtitle: `Transformez WhatsApp en machine commerciale pour votre PME ${c.inCountry} : boîte de réception d'équipe Cloud API, groupes clients, campagnes de masse et agent IA 24h/24.`,
      overviewLead: `${c.capital} et toute l'Afrique de l'Ouest vendent sur WhatsApp. ZYVO connecte l'API officielle Meta WhatsApp Cloud directement à votre catalogue, vos factures et votre CRM pour répondre en équipe et diffuser des promotions ciblées.`,
      benefits: [
        'Centralisez tous vos messages clients WhatsApp dans une boîte partagée entre vos vendeurs',
        'Lancez des campagnes WhatsApp de masse programmées avec modèles approuvés par Meta',
        'Créez des Groupes de contacts WhatsApp synchronisés automatiquement avec Clients, Email et SMS',
        'Suivez vos taux de délivrabilité, de lecture et de réponse (individuel vs campagnes de groupe)',
        'Activez l\'agent IA DeepSeek pour répondre aux questions prix/stock 24h/24 avec transfert humain',
      ],
      features: [
        'Connexion officielle Meta WhatsApp Business Cloud API multi-numéros',
        'Partage direct de fiches produits ERP et envoi de factures PDF dans la conversation',
        'Gestionnaire de Groupes WhatsApp unifié avec tout le module Marketing & CRM',
        'File d\'envoi programmée (Campaign Queue) avec suivi en direct des envois et réponses',
        'Tableau de bord WhatsApp Intelligence & Strategy (tendances 7j, 30j, 90j et export CSV)',
        'Relances automatiques de paniers abandonnés et factures échues sur WhatsApp',
      ],
      workflowSteps: [
        {
          title: 'Connectez votre numéro WhatsApp Business',
          description: 'Reliez votre compte Meta Business à ZYVO en quelques minutes sans serveur externe.',
        },
        {
          title: 'Segmentez vos groupes & planifiez vos envois',
          description: 'Ciblez vos clients VIP ou par quartier avec des campagnes templates programmées.',
        },
        {
          title: 'Convertissez chaque discussion en vente',
          description: `Envoyez produits et factures en ${c.currency} directement dans le chat et mesurez le ROI.`,
        },
      ],
      kpis: [
        { metric: '95 %+', label: 'Taux d\'ouverture WhatsApp', detail: 'Le canal n°1 utilisé quotidiennement par vos clients.' },
        { metric: '24h/24', label: 'Réponses IA connectées ERP', detail: 'Informe sur vos stocks et prix même la nuit.' },
        { metric: '100 %', label: 'Groupes synchronisés CRM', detail: 'Un groupe créé sert pour WhatsApp, SMS et Email.' },
      ],
      faqs: [
        {
          question: 'S\'agit-il de l\'API officielle Meta WhatsApp Business Cloud ?',
          answer: 'Oui. ZYVO utilise l\'intégration officielle Meta Cloud API avec gestion des modèles approuvés, garantissant la sécurité de votre numéro professionnel.',
        },
        {
          question: 'Plusieurs commerciaux peuvent-ils répondre sur le même numéro WhatsApp ?',
          answer: 'Oui. Toute votre équipe commerciale accède à la boîte unifiée depuis PC ou mobile tout en consultant l\'historique client ERP.',
        },
        {
          question: 'Comment mesurer la performance de nos campagnes WhatsApp de masse ?',
          answer: 'L\'onglet Rapports (WhatsApp Intelligence) affiche les courbes d\'envois, lectures et taux de réponse pour les messages 1-à-1 comme pour les campagnes de groupe.',
        },
      ],
      relatedSlugs: ['ai-marketing-studio', 'meta-facebook-shopping', 'crm-sales-pipeline', 'marketing-analytics'],
      seoKeywords: [
        `WhatsApp Business CRM ${c.country}`,
        `campagne WhatsApp masse ${c.capital}`,
        `logiciel marketing WhatsApp ${c.country}`,
        `API WhatsApp ERP ${c.country}`,
        `boîte réception WhatsApp équipe ${c.capital}`,
      ],
    },
    'ai-marketing-studio': {
      title: `Studio Marketing IA, Agent WhatsApp Autonome & Copilote ERP ${c.inCountry}`,
      breadcrumb: 'Studio Marketing IA',
      subtitle: `Automatisez vos ventes et votre visibilité locale à ${c.capital} grâce à un agent IA WhatsApp relié à votre stock, un copilote vocal intégré et la gestion Google Maps.`,
      overviewLead: `ZYVO met l'intelligence artificielle concrète au service des PME ${c.adjectivePl} : réponses automatiques intelligentes sur WhatsApp, relances proactives, optimisation Google Business Profile et campagnes Email/SMS coordonnées.`,
      benefits: [
        'Agent IA WhatsApp entraîné sur votre catalogue, vos commandes et vos statuts de paiement en direct',
        'Simulateur intégré, horaires d\'ouverture configurables et transfert fluide vers un conseiller humain',
        'Copilote ZYVO AI Assistant (voix et texte) accessible en bas de chaque écran pour guider vos équipes',
        `Pilotage complet de votre fiche Google Maps à ${c.capital} (horaires, offres, photos et avis clients)`,
        'Relances automatiques par segment pour récupérer paniers, impayés et livraisons en attente',
      ],
      features: [
        'Tableau de bord AI Automation avec base de connaissances personnalisée et journaux d\'audit',
        'Simulateur conversationnel pour tester les réponses IA en français ou anglais avant activation',
        'Assistant vocal et écrit ZYVO AI contextuel à l\'écran ouvert dans l\'ERP',
        'Hub Google Business Profile & Maps (posts promotionnels, Q&R, modèles de réponses aux avis)',
        'Orchestration multicanale avec ZYVO Connect Email Marketing et SMS bidirectionnel',
        'Mesure en temps réel du temps de réponse moyen (latence ms) et du nombre de transferts humains',
      ],
      workflowSteps: [
        {
          title: 'Activez le contexte ERP & vos règles',
          description: 'Autorisez l\'agent IA à consulter votre catalogue produits, vos horaires et vos documents métiers.',
        },
        {
          title: 'Validez dans le Simulateur IA',
          description: 'Testez les scénarios clients et ajustez le ton avant d\'activer les réponses automatiques.',
        },
        {
          title: 'Captez plus de clients sur Google & WhatsApp',
          description: `Publiez vos offres sur Google Maps à ${c.capital} pendant que l'IA qualifie les prospects 24h/24.`,
        },
      ],
      kpis: [
        { metric: '< 2 sec', label: 'Temps de réponse IA', detail: 'Aucun prospect perdu le soir ou le week-end.' },
        { metric: 'Maps + IA', label: 'SEO Local Google intégré', detail: 'Gérez avis et publications Google sans quitter ZYVO.' },
        { metric: 'Voix & Chat', label: 'Copilote sur chaque écran', detail: 'Accélère la prise en main par tous vos collaborateurs.' },
      ],
      faqs: [
        {
          question: 'L\'agent IA répond-il en français aux clients ?',
          answer: 'Oui. Vous configurez les langues autorisées (français, anglais, etc.), la base de connaissances et le passage immédiat à un humain dès que nécessaire.',
        },
        {
          question: 'En quoi Google Business Profile aide-t-il mon commerce local ?',
          answer: `Lorsque des clients cherchent une boutique, une clinique ou un restaurant à ${c.capital} sur Google Maps, une fiche active avec offres et avis récents place votre entreprise en tête.`,
        },
        {
          question: 'Peut-on tester l\'IA sans qu\'elle réponde tout de suite aux vrais clients ?',
          answer: 'Oui. L\'onglet Simulateur vous permet de dialoguer avec l\'agent en privé avant d\'activer le bouton Agent actif.',
        },
      ],
      relatedSlugs: ['whatsapp-business-hub', 'meta-facebook-shopping', 'marketing-analytics', 'marketplace'],
      seoKeywords: [
        `intelligence artificielle PME ${c.country}`,
        `agent IA WhatsApp ${c.capital}`,
        `marketing automatisé IA ${c.country}`,
        `gestion Google Maps entreprise ${c.capital}`,
        `ERP avec IA ${c.country}`,
      ],
    },
    'meta-facebook-shopping': {
      title: `Meta Business, Pages Facebook & Synchronisation Facebook Shopping ${c.inCountry}`,
      breadcrumb: 'Facebook Shopping',
      subtitle: `Synchronisez automatiquement vos produits et prix (${c.currency}) vers Facebook Shops, Instagram Shopping et WhatsApp tout en gérant vos Pages et commentaires.`,
      overviewLead: `Le commerce social est incontournable ${c.inCountry}. ZYVO élimine la double saisie en reliant directement votre stock ERP à vos catalogues Meta, vos Pages Facebook et votre messagerie Instagram.`,
      benefits: [
        'Synchronisation en 1 clic de votre catalogue produits ERP (photos, prix, stock) vers Meta Catalogs',
        'Mise à jour automatique des disponibilités pour ne jamais vendre sur Facebook un article épuisé en boutique',
        'Publication de posts, calendrier éditorial et modération des commentaires Facebook depuis ZYVO',
        'Création de collections produits thématiques et diagnostic d\'éligibilité Instagram Shopping',
        'Liaison directe du catalogue Meta avec WhatsApp Business pour conclure les ventes en messagerie',
      ],
      features: [
        'Espace Meta Business unifié (Vue d\'ensemble, Boîte de réception, Facebook, Shopping, Catalogues, Ads)',
        'Outil de réconciliation et réparation automatique des écarts entre stock ERP et catalogue Meta',
        'Gestionnaire de Pages Facebook : publications programmées, médiathèque, commentaires et statistiques',
        'Actions rapides sur commentaires (répondre, aimer, masquer, supprimer) avec webhooks actifs',
        'Partage instantané des fiches produits du catalogue vers vos discussions WhatsApp',
        'Gestion multi-catalogues pour les entreprises exploitant plusieurs enseignes',
      ],
      workflowSteps: [
        {
          title: 'Connectez Meta Business en OAuth',
          description: 'Reliez votre Page Facebook, votre compte Instagram Pro et votre Business Manager en toute sécurité.',
        },
        {
          title: 'Synchronisez produits & collections',
          description: 'Sélectionnez les articles de votre stock ZYVO à publier sur votre boutique Facebook & Instagram.',
        },
        {
          title: 'Animez vos pages & encaissez',
          description: 'Programmez vos posts, répondez aux commentaires et traitez les commandes dans votre ERP.',
        },
      ],
      kpis: [
        { metric: '1 Clic', label: 'Sync Stock → Facebook Shop', detail: 'Zéro fichier CSV manuel à réimporter chaque semaine.' },
        { metric: '3 Réseaux', label: 'Facebook, Instagram & WhatsApp', detail: 'Un seul catalogue alimente tout votre écosystème Meta.' },
        { metric: 'Direct', label: 'Modération Commentaires', detail: 'Transformez les commentaires sous vos posts en clients.' },
      ],
      faqs: [
        {
          question: 'Si je vends le dernier article à la caisse POS, Facebook Shopping est-il mis à jour ?',
          answer: 'Oui. La synchronisation et l\'outil de réconciliation ZYVO alignent votre catalogue Meta sur les quantités réelles de votre stock ERP.',
        },
        {
          question: 'Peut-on programmer nos publications Facebook à l\'avance dans ZYVO ?',
          answer: 'Oui. Le module Pages Facebook intègre un éditeur de publications, une bibliothèque média, un calendrier de programmation et le suivi des performances.',
        },
        {
          question: 'Ce module fonctionne-t-il avec WhatsApp Business ?',
          answer: 'Oui. Vous pouvez lier votre catalogue Meta à votre numéro WhatsApp Business et envoyer des fiches produits directement dans vos discussions clients.',
        },
      ],
      relatedSlugs: ['whatsapp-business-hub', 'online-store', 'ai-marketing-studio', 'dropshipping'],
      seoKeywords: [
        `Facebook Shopping ${c.country}`,
        `vendre sur Facebook Instagram ${c.capital}`,
        `synchronisation catalogue Meta ERP ${c.country}`,
        `gestion page Facebook PME ${c.capital}`,
        `social commerce ${c.country}`,
      ],
    },
    'crm-sales-pipeline': {
      title: `CRM, Fiche Client 360° & Fidélisation Commerciale ${c.inCountry}`,
      breadcrumb: 'CRM & Clients 360°',
      subtitle: `Centralisez particuliers et entreprises B2B ${c.inCountry} : historique complet d'achats, créances en ${c.currency}, lien QR d'inscription et relance WhatsApp en 1 clic.`,
      overviewLead: `Contrairement aux CRM isolés de la facturation, ZYVO CRM réunit sur une seule fiche chaque ticket POS, facture B2B, abonnement, contrat, solde restant dû et échange WhatsApp/SMS.`,
      benefits: [
        `Vue 360° instantanée : volume d'affaires en ${c.currency}, panier moyen, factures et encours client`,
        'Inscription client express en magasin via lien public et QR Code imprimable au comptoir',
        'Segmentation en Groupes Clients pour appliquer des tarifs VIP ou envoyer des offres ciblées',
        'Bouton WhatsApp direct sur chaque ligne client pour relancer un devis ou un impayé en 1 seconde',
        `Distinction claire entre clients Particuliers et Sociétés B2B (avec ${c.taxId})`,
      ],
      features: [
        'Répertoire Clients complet avec recherche instantanée par nom, code, téléphone, e-mail ou parrain',
        'Générateur de lien d\'inscription & QR Code client + import massif Excel/CSV',
        'Groupes de clients partagés automatiquement avec la Facturation, WhatsApp, Email et SMS',
        'Rapports Clients analytiques sur 3 mois, 1 an ou 2 ans (nouveaux acheteurs, panier moyen, créances)',
        'Accès direct aux Contrats commerciaux, Abonnements et assurances/prises en charge',
        'Export PDF, Excel et CSV de votre base et de vos statistiques commerciales',
      ],
      workflowSteps: [
        {
          title: 'Enregistrez chaque client sans friction',
          description: 'À la caisse, via votre boutique en ligne ou par scan du QR Code comptoir, votre base s\'enrichit seule.',
        },
        {
          title: 'Segmentez vos meilleurs acheteurs',
          description: `Identifiez vos clients à fort panier moyen en ${c.currency} et classez-les par groupe d'intérêt.`,
        },
        {
          title: 'Fidélisez & recouvrez plus vite',
          description: 'Lancez une campagne WhatsApp/SMS de réachat ou relancez un solde ouvert en un clic.',
        },
      ],
      kpis: [
        { metric: '360°', label: 'Ventes + Factures + WhatsApp', detail: 'Toute la relation client au même endroit.' },
        { metric: 'QR Code', label: 'Acquisition en point de vente', detail: 'Vos clients s\'inscrivent depuis leur smartphone.' },
        { metric: 'En direct', label: 'Suivi Panier Moyen & Créances', detail: 'Exports PDF/Excel prêts pour vos réunions commerciales.' },
      ],
      faqs: [
        {
          question: 'Faut-il ressaisir les ventes de la caisse dans le CRM ?',
          answer: 'Jamais. Chaque vente POS, commande en ligne ou facture B2B alimente instantanément la fiche et les statistiques du client.',
        },
        {
          question: 'Comment fonctionne le QR Code d\'inscription client ?',
          answer: 'ZYVO génère un lien et un QR Code dédiés à votre entreprise : le client le scanne en boutique, remplit ses coordonnées et apparaît immédiatement dans votre CRM.',
        },
        {
          question: `Peut-on suivre les créances clients B2B en ${c.currency} ?`,
          answer: `Oui. Le tableau de bord Rapports Clients affiche le volume total, le ticket moyen et les créances ouvertes (Open AR) en ${c.currency} avec détail par société.`,
        },
      ],
      relatedSlugs: ['whatsapp-business-hub', 'contracts-agreements', 'invoicing', 'marketing-analytics'],
      seoKeywords: [
        `logiciel CRM ${c.country}`,
        `gestion clients PME ${c.capital}`,
        `fidélisation client SMS WhatsApp ${c.country}`,
        `suivi créances clients ${c.capital}`,
        `CRM intégré ERP ${c.country}`,
      ],
    },
    'cloud-telephony-video': {
      title: `Téléphonie Cloud, Softphone WebRTC & Visioconférence HD ${c.inCountry}`,
      breadcrumb: 'Téléphonie & Visio',
      subtitle: `Appelez vos clients depuis votre navigateur et organisez vos réunions vidéo HD avec salle d'attente — sans standard physique ni abonnement externe coûteux.`,
      overviewLead: `ZYVO Connect réunit la téléphonie professionnelle cloud (lignes virtuelles, softphone WebRTC, contrôle du budget d'appels) et un module d'appels & visioconférences internes/externes façon Meet.`,
      benefits: [
        'Passez et recevez des appels professionnels directement dans le navigateur grâce au softphone WebRTC',
        'Attribuez des lignes téléphoniques et permissions par opérateur avec protection du budget prépayé',
        'Créez des salles de visioconférence HD en 1 clic avec lien invité et salle d\'attente modérée',
        'Consultez l\'historique complet des appels, la consommation par membre et les rapports télécom',
        'Notifications push pour être alerté d\'un appel entrant même lorsque l\'onglet est réduit',
      ],
      features: [
        'Assistant d\'activation Téléphonie Cloud en 5 étapes avec portefeuille et tarifs maîtrisés',
        'Softphone navigateur WebRTC zéro installation compatible PC, Mac et casque standard',
        'Gestion des lignes téléphoniques (Caller ID sortant et routage des appels entrants)',
        'Module Appels & Conférences avec création instantanée de réunions vidéo/audio',
        'Salle d\'attente sécurisée : vos invités externes rejoignent via un simple lien sans compte ERP',
        'Annuaire interne des collaborateurs connectés pour les appels d\'équipe instantanés',
      ],
      workflowSteps: [
        {
          title: 'Configurez vos lignes & opérateurs',
          description: 'Activez la téléphonie cloud, affectez un numéro et autorisez vos commerciaux ou téléconseillers.',
        },
        {
          title: 'Appelez en 1 clic depuis le navigateur',
          description: 'Gérez vos appels entrants/sortants via le softphone WebRTC tout en consultant le dossier client.',
        },
        {
          title: 'Lancez vos visioconférences clients',
          description: 'Ouvrez une salle vidéo HD avec salle d\'attente pour vos démonstrations, conseils ou réunions multi-sites.',
        },
      ],
      kpis: [
        { metric: '0 Matériel', label: '100 % Navigateur WebRTC', detail: 'Aucun autocommutateur PABX ni poste SIP à acheter.' },
        { metric: 'Budget sûr', label: 'Portefeuille & Tarifs contrôlés', detail: 'Zéro dépassement imprévu sur vos appels sortants.' },
        { metric: 'Visio HD', label: 'Salle d\'attente invités', detail: 'Réunions clients professionnelles incluses dans l\'ERP.' },
      ],
      faqs: [
        {
          question: 'Mes clients doivent-ils installer une application pour rejoindre une visioconférence ZYVO ?',
          answer: 'Non. Vous partagez un simple lien web sécurisé ; votre interlocuteur clique depuis son téléphone ou son ordinateur et patiente dans la salle d\'attente jusqu\'à votre admission.',
        },
        {
          question: 'Comment contrôler le budget téléphonique de nos équipes commerciales ?',
          answer: 'Le module intègre un portefeuille prépayé (Wallet & usage) et des permissions par opérateur afin d\'éviter tout hors-forfait.',
        },
        {
          question: `Peut-on relier plusieurs agences entre ${c.capital} et ${c.secondaryCities.split(',')[0]} ?`,
          answer: 'Oui. Les appels vocaux internes et les visioconférences entre collaborateurs d\'une même entreprise fonctionnent instantanément via internet.',
        },
      ],
      relatedSlugs: ['crm-sales-pipeline', 'whatsapp-business-hub', 'employee-management', 'scheduling'],
      seoKeywords: [
        `téléphonie cloud entreprise ${c.country}`,
        `standard téléphonique virtuel ${c.capital}`,
        `softphone CRM ${c.country}`,
        `logiciel visioconférence PME ${c.country}`,
        `centre d'appels cloud ${c.capital}`,
      ],
    },
    'inventory-management': {
      title: `Gestion de Stock Multi-Entrepôts, Codes-Barres & Valorisation ${c.inCountry}`,
      breadcrumb: 'Gestion de Stock',
      subtitle: `Maîtrisez vos quantités, vos marges en ${c.currency}, vos dates de péremption et vos transferts entre magasins à ${c.capital} et en région.`,
      overviewLead: `Le coulage et les ruptures de stock coûtent cher aux PME ${c.adjectivePl}. ZYVO trace chaque entrée, vente, transfert, casse ou péremption avec valorisation financière en temps réel.`,
      benefits: [
        `Tableau de bord Stock Summary affichant valeur de vente, coût d'achat et marge estimée (%) en ${c.currency}`,
        'Alertes automatiques de rupture, produits proches de la péremption et articles sans vente depuis +60 jours',
        `Transferts contrôlés entre votre dépôt central et vos boutiques (${c.districts})`,
        'Gestion des variantes (tailles, couleurs), produits composés (packs) et étiquettes codes-barres',
        'Historique immuable de tous les mouvements pour éliminer les écarts d\'inventaire',
      ],
      features: [
        'Synthèse de valorisation du stock avec classement Top 10 meilleures ventes et rotations lentes (export PDF)',
        'Catalogue articles complet : codes-barres, SKU, quarantaine, dates d\'expiration et impression d\'étiquettes',
        'Gestion multi-magasins et multi-entrepôts avec bons de transfert inter-sites',
        'Suivi dédié du stock endommagé/périmé (Impaired Inventory) et sorties pour usage interne',
        'Ajustements d\'inventaire physique et import rapide de catalogue par fichier Excel/CSV',
        'Produits composés et consommation dérivée pour ateliers, boulangeries et restaurants',
      ],
      workflowSteps: [
        {
          title: 'Importez vos articles & codes-barres',
          description: `Créez ou importez votre catalogue avec prix d'achat, prix de vente en ${c.currency} et seuils d'alerte.`,
        },
        {
          title: 'Gérez réceptions & transferts magasins',
          description: 'Alimentez vos points de vente depuis l\'entrepôt principal avec traçabilité complète par utilisateur.',
        },
        {
          title: 'Optimisez votre trésorerie immobilisée',
          description: 'Repérez le stock dormant (+60 jours) et vos articles les plus rentables en un coup d\'œil.',
        },
      ],
      kpis: [
        { metric: 'Marge %', label: 'Valorisation en Temps Réel', detail: `Coût d'acquisition vs valeur de vente en ${c.currency}.` },
        { metric: 'Multi-Sites', label: 'Transferts Inter-Boutiques', detail: 'Contrôle total entre dépôt et magasins.' },
        { metric: 'Zéro Coulage', label: 'Journal Complet des Mouvements', detail: 'Chaque entrée, sortie, casse ou péremption est tracée.' },
      ],
      faqs: [
        {
          question: 'ZYVO gère-t-il les dates de péremption pour pharmacies, cosmétiques et alimentation ?',
          answer: 'Oui. Chaque article peut inclure des détails d\'expiration avec un filtre « Expiring soon », une mise en quarantaine et un registre dédié des produits périmés ou endommagés.',
        },
        {
          question: 'Puis-je imprimer mes propres étiquettes codes-barres depuis ZYVO ?',
          answer: 'Oui. Le bouton « Labels » du catalogue produits génère des étiquettes codes-barres prêtes à imprimer pour équiper vos rayons.',
        },
        {
          question: `Comment suivre le stock entre plusieurs boutiques à ${c.capital} ?`,
          answer: 'Vous créez autant d\'entrepôts ou magasins que nécessaire, filtrez l\'état du stock par site ou consolidé (« All Stores ») et validez chaque transfert inter-magasins.',
        },
      ],
      relatedSlugs: ['point-of-sale', 'purchasing', 'dropshipping', 'logistics'],
      seoKeywords: [
        `logiciel gestion stock ${c.country}`,
        `inventaire multi-magasins ${c.capital}`,
        `logiciel codes-barres stock ${c.country}`,
        `gestion entrepôt PME ${c.capital}`,
        `suivi péremption stock ${c.country}`,
      ],
    },
    invoicing: {
      title: `Facturation, Devis & Conformité TVA 18 % (${c.taxAuthority}) ${c.inCountry}`,
      breadcrumb: 'Facturation & Devis',
      subtitle: `Émettez des devis, factures professionnelles avec ${c.taxId}, bons de livraison et avoirs conformes SYSCOHADA — avec suivi précis des règlements en ${c.currency}.`,
      overviewLead: `Professionnalisez votre gestion commerciale ${c.inCountry} : transformez vos devis en factures PDF numérotées, tracez chaque acompte (${c.mobileMoney}, virement, espèces, Stripe) et préparez sereinement vos déclarations ${c.taxAuthority}.`,
      benefits: [
        `Factures et devis PDF aux normes commerciales avec mentions ${c.taxId} et TVA 18 %`,
        `Tableau de bord clair : Total facturé, Reste à payer, Factures payées et alertes de retard en ${c.currency}`,
        'Émission conforme des Avoirs (Credit Notes), Notes de facturation et Bons de livraison',
        `Réconciliation multi-paiements : espèces, virements (${c.banks.split(',')[0]}), ${c.mobileMoney} et carte`,
        'Rapport analytique des ventes comparant chiffre d\'affaires, coût d\'achat et bénéfice net',
      ],
      features: [
        'Cycle complet Brouillon → Confirmée → Payée avec numérotation séquentielle inaltérable',
        'Bouton Vente rapide (Quick Sale) et conversion instantanée d\'un devis en facture',
        'Journal dédié des Paiements reçus avec reçus numérotés et filtrage par méthode ou période',
        'Gestion des promotions, remises commerciales et grilles tarifaires par groupe client',
        'Export en 1 clic des factures et rapports de facturation en PDF, Excel et CSV pour votre comptable',
        'Envoi immédiat de la facture PDF au client sur WhatsApp ou par e-mail',
      ],
      workflowSteps: [
        {
          title: 'Créez un devis ou une facture conforme',
          description: `Sélectionnez le client, ajoutez vos articles/services en ${c.currency} avec calcul automatique de la TVA.`,
        },
        {
          title: 'Enregistrez acomptes et règlements',
          description: `Encaissez par ${c.mobileMoney}, virement bancaire, espèces ou lien carte et éditez le reçu officiel.`,
        },
        {
          title: 'Analysez vos marges & exportez',
          description: `Consultez le bénéfice net généré et transmettez les journaux propres pour vos déclarations ${c.taxAuthority}.`,
        },
      ],
      kpis: [
        { metric: 'TVA 18 %', label: `Prêt pour la ${c.taxAuthority}`, detail: `Mentions ${c.taxId}, avoirs normés et exports SYSCOHADA.` },
        { metric: '2x Plus vite', label: 'Suivi des Impayés', detail: 'Visualisation immédiate du Reste à payer par client.' },
        { metric: 'Marge Nette', label: 'Ventes vs Coûts d\'achat', detail: 'Rentabilité réelle calculée sur la période choisie.' },
      ],
      faqs: [
        {
          question: `Les factures générées par ZYVO respectent-elles les exigences ${c.taxAuthority} et SYSCOHADA ?`,
          answer: `Oui. ZYVO intègre l'identifiant fiscal (${c.taxId}), la numérotation séquentielle, le détail HT / TVA 18 % / TTC en ${c.currency} ainsi que la gestion stricte des avoirs.`,
        },
        {
          question: 'Peut-on enregistrer un paiement partiel (acompte) sur une facture B2B ?',
          answer: 'Oui. ZYVO calcule automatiquement le solde restant dû (« Rest to pay ») après chaque acompte et propose même un module dédié de factures échelonnées.',
        },
        {
          question: 'Puis-je envoyer directement une facture PDF sur le WhatsApp de mon client ?',
          answer: 'Oui. En un clic, vous téléchargez ou partagez la facture PDF par WhatsApp et e-mail pour accélérer le règlement.',
        },
      ],
      relatedSlugs: ['recurring-billing-subscriptions', 'financial-management', 'contracts-agreements', 'crm-sales-pipeline'],
      seoKeywords: [
        `logiciel facturation ${c.country}`,
        `devis facture TVA 18 ${c.capital}`,
        `facturation ${c.taxId.split(' ')[0]} ${c.country}`,
        `logiciel facturation SYSCOHADA ${c.country}`,
        `suivi paiements factures ${c.capital}`,
      ],
    },
    'recurring-billing-subscriptions': {
      title: `Abonnements Clients, Facturation Récurrente & Paiements Échelonnés ${c.inCountry}`,
      breadcrumb: 'Abonnements & Échéanciers',
      subtitle: `Sécurisez vos revenus récurrents en ${c.currency} : abonnements mensuels/annuels, prélèvements automatiques par carte (Stripe) et facilités de paiement en plusieurs fois.`,
      overviewLead: `Idéal pour les agences, prestataires B2B, salles de sport, écoles, cliniques et vendeurs d'équipements ${c.inCountry}, ce module automatise vos échéances, vos relances et vos reçus.`,
      benefits: [
        'Automatisez vos abonnements quotidiens, hebdomadaires, mensuels ou annuels avec suivi du MRR',
        'Proposez des paiements échelonnés (Installment Invoices) pour vendre plus facilement vos offres à forte valeur',
        'Option de prélèvement automatique par carte via Stripe ou règlement local (virement / Mobile Money)',
        'Détection immédiate des échéances en retard (« Past due ») avec notification e-mail automatique',
        'Génération automatique des factures et reçus comptables à chaque renouvellement',
      ],
      features: [
        'Tableau de bord Abonnements Clients : actifs, en retard, Stripe actifs et revenu mensuel récurrent',
        'Envoi d\'un lien sécurisé au client pour enregistrer sa carte ou renouveler son abonnement',
        'Module Factures Échelonnées (Installment Invoices) avec barre de progression des versements',
        'Alertes automatiques par e-mail lors de l\'émission d\'une échéance ou d\'un échec de débit',
        'Historique complet des cycles facturés relié à la fiche client CRM et à la trésorerie',
        'Combinaison fluide avec le module Contrats Clients pour vos prestations B2B annuelles',
      ],
      workflowSteps: [
        {
          title: 'Créez l\'abonnement ou l\'échéancier',
          description: `Définissez le client, le montant en ${c.currency}, la périodicité (ou le nombre de tranches) et la date de début.`,
        },
        {
          title: 'Activez le règlement automatique ou local',
          description: `Encaissez par lien carte Stripe automatique ou validez les versements ${c.mobileMoney} / bancaires.`,
        },
        {
          title: 'Suivez vos revenus récurrents sans oubli',
          description: 'ZYVO émet les factures à chaque échéance et relance automatiquement les retards.',
        },
      ],
      kpis: [
        { metric: 'Zéro Oubli', label: 'Facturation Automatisée', detail: 'Plus aucun abonnement ou loyer mensuel non facturé.' },
        { metric: 'Échéanciers', label: 'Vente en Plusieurs Fois', detail: 'Augmentez votre taux de closing sur les gros paniers.' },
        { metric: 'Relances', label: 'Alertes Retard Intégrées', detail: 'Emails automatiques en cas d\'échéance impayée.' },
      ],
      faqs: [
        {
          question: `Peut-on gérer des abonnements payés par ${c.mobileMoney} ou virement sans carte Stripe ?`,
          answer: `Oui. Le prélèvement carte Stripe est optionnel : vous pouvez gérer tous vos abonnements et échéanciers en ${c.currency} et pointer les règlements Mobile Money, espèces ou banque.`,
        },
        {
          question: 'À quels secteurs servent les factures échelonnées (Installment Invoices) ?',
          answer: 'Elles sont très prisées par les vendeurs d\'électroménager, informatique, mobilier, solaire, cliniques dentaires et organismes de formation.',
        },
        {
          question: 'Chaque échéance génère-t-elle un reçu conforme ?',
          answer: 'Oui. Chaque paiement validé génère automatiquement son reçu officiel rattaché à la facture et mis à jour en trésorerie.',
        },
      ],
      relatedSlugs: ['invoicing', 'contracts-agreements', 'financial-management', 'crm-sales-pipeline'],
      seoKeywords: [
        `logiciel facturation récurrente ${c.country}`,
        `gestion abonnements clients ${c.capital}`,
        `facture paiement échelonné ${c.country}`,
        `vente en plusieurs fois logiciel ${c.capital}`,
        `suivi échéances clients ${c.country}`,
      ],
    },
    'financial-management': {
      title: `Trésorerie, Coffre Fiscal & Pilotage Financier SYSCOHADA ${c.inCountry}`,
      breadcrumb: 'Trésorerie & Finance',
      subtitle: `Pilotez votre liquidité réelle en ${c.currency} : comptes bancaires (${c.banks.split(',')[0]}), caisses, coffre fiscal, seuil de rentabilité et prévisions à 30/60/90 jours.`,
      overviewLead: `Ne confondez plus solde en caisse et trésorerie disponible. Le Centre d'Intelligence Financière ZYVO isole automatiquement la TVA et les charges sociales à reverser, les salaires et les dettes fournisseurs pour révéler votre cash réellement libre.`,
      benefits: [
        `Coffre Fiscal & Cash Libre : déduit automatiquement TVA 18 %, charges (${c.payrollTax.split(' ')[0]}), salaires et fournisseurs`,
        'Projection de flux de trésorerie à 30, 60 et 90 jours (entrées prévues vs sorties engagées)',
        `Suivi unifié de vos comptes bancaires (${c.banks}), portefeuilles Mobile Money et caisses espèces`,
        'Calcul automatique du point d\'équilibre (Break-Even) et de votre autonomie financière (Runway)',
        'Alertes intelligentes sur les factures clients en retard et le capital immobilisé en stock dormant',
      ],
      features: [
        'Centre d\'Intelligence Financière (Vue générale, Ventes, Stock, Clients, Fournisseurs, RH, Dépenses, Banques)',
        'Gestion multi-comptes bancaires et caisses avec rapprochement des mouvements par mode de paiement',
        'Journal consolidé des Mouvements et Dépenses filtrable par catégorie, utilisateur, montant et module',
        'Support multi-devises (' + c.currency + ', USD, EUR) pour vos importations et règlements internationaux',
        'Exports comptables instantanés en Excel, CSV et PDF compatibles avec les cabinets SYSCOHADA',
        'Indicateur de poids salarial sur chiffre d\'affaires et marge opérationnelle nette en direct',
      ],
      workflowSteps: [
        {
          title: 'Déclarez vos banques, caisses & wallets',
          description: `Configurez vos comptes (${c.banks.split(',')[0]}, caisses boutiques, ${c.mobileMoney.split(',')[0]}) dans ZYVO.`,
        },
        {
          title: 'Centralisez ventes, dépenses & salaires',
          description: 'Chaque opération POS, facture, achat ou paie alimente automatiquement votre journal financier.',
        },
        {
          title: 'Décidez avec 90 jours d\'avance',
          description: 'Surveillez votre Coffre Fiscal et vos prévisions de trésorerie avant chaque investissement.',
        },
      ],
      kpis: [
        { metric: '30/60/90j', label: 'Prévision de Trésorerie', detail: 'Anticipez vos encaissements et décaissements futurs.' },
        { metric: 'Coffre Fiscal', label: 'TVA & Charges Protégées', detail: `Gardez toujours de côté ce qui revient à la ${c.taxAuthority}.` },
        { metric: 'SYSCOHADA', label: 'Exports PDF / Excel / CSV', detail: 'Journaux structurés prêts pour votre expert-comptable.' },
      ],
      faqs: [
        {
          question: 'Qu\'est-ce que le « Coffre Fiscal & Caixa Livre Real » dans ZYVO ?',
          answer: `C'est un indicateur exclusif qui retranche de votre solde bancaire les taxes collectées (TVA, ${c.payrollTax}), les salaires en attente et les factures fournisseurs afin d'afficher la trésorerie réellement disponible.`,
        },
        {
          question: 'Mon expert-comptable peut-il récupérer facilement les écritures ?',
          answer: 'Oui. Tous les rapports financiers et journaux de mouvements s\'exportent en 1 clic au format Excel, CSV ou PDF, et une API Comptable dédiée est également disponible.',
        },
        {
          question: `Peut-on suivre plusieurs caisses et comptes bancaires en ${c.currency} et en USD ?`,
          answer: 'Oui. ZYVO gère plusieurs comptes bancaires, caisses espèces et devises pour refléter fidèlement la réalité des entreprises importatrices et multi-sites.',
        },
      ],
      relatedSlugs: ['invoicing', 'purchasing', 'recurring-billing-subscriptions', 'api-developer-platform'],
      seoKeywords: [
        `logiciel trésorerie PME ${c.country}`,
        `comptabilité SYSCOHADA ${c.capital}`,
        `gestion financière entreprise ${c.country}`,
        `prévision flux trésorerie ${c.currency}`,
        `logiciel dépenses recettes ${c.capital}`,
      ],
    },
    'online-store': {
      title: `Boutique en Ligne & E-Commerce Synchronisé Caisse POS ${c.inCountry}`,
      breadcrumb: 'Boutique en Ligne',
      subtitle: `Vendez 24h/24 à ${c.capital} et dans tout le pays avec une boutique mobile-first synchronisée en direct avec votre stock et vos paiements ${c.mobileMoney}.`,
      overviewLead: `Plus besoin de gérer un site web déconnecté de votre magasin : ZYVO Commerce OS publie les articles de votre stock en 1 clic, génère des liens de commande publics pour WhatsApp/Instagram et centralise chaque commande.`,
      benefits: [
        'Publication en 1 clic des articles de votre stock ERP vers votre boutique en ligne — zéro double saisie',
        'Synchronisation instantanée des quantités entre vos ventes au comptoir POS et vos ventes web',
        'Expérience mobile ultra-rapide pensée pour les acheteurs sur smartphone 4G',
        'Liens publics de commande partageables dans votre bio Instagram, Facebook ou statut WhatsApp',
        'Clé API incluse pour connecter un site e-commerce sur mesure à votre stock ZYVO',
      ],
      features: [
        'Gestionnaire Commerce Products affichant produits publiés, articles en stock et valeur catalogue',
        'Hub ZYVO Commerce OS pour gérer vos domaines, liens de commande publics et contacts entrants',
        'Catalogue mobile responsive avec variantes, recherche rapide, panier et tunnel de commande fluide',
        'Injection directe des commandes web dans la Facturation et le tableau Kanban Logistique',
        'Protection automatique contre la vente d\'articles en rupture de stock',
        'Diffusion conjointe vers ZYVO Marketplace et Facebook / Instagram Shopping',
      ],
      workflowSteps: [
        {
          title: 'Activez votre boutique Commerce OS',
          description: 'Créez votre vitrine en ligne ou copiez votre lien de commande public en quelques minutes.',
        },
        {
          title: 'Sélectionnez les produits à publier',
          description: `Vos photos, variantes et prix en ${c.currency} issus du stock ERP s'affichent immédiatement en ligne.`,
        },
        {
          title: 'Encaissez & livrez vos commandes',
          description: `Recevez les commandes directement dans ZYVO et pilotez la livraison à ${c.capital} ou en région.`,
        },
      ],
      kpis: [
        { metric: '< 15 min', label: 'Mise en Ligne Initiale', detail: 'Publiez directement depuis votre inventaire existant.' },
        { metric: '0 Écart', label: 'Stock Magasin ↔ Web', detail: 'Une seule base de stock en temps réel.' },
        { metric: 'Mobile-First', label: 'Optimisé Réseaux Sociaux', detail: 'Parfait pour convertir votre trafic WhatsApp & Instagram.' },
      ],
      faqs: [
        {
          question: 'Dois-je recréer mes fiches produits pour lancer ma boutique en ligne ?',
          answer: 'Non. Vous cochez simplement dans ZYVO Commerce Products les articles existants de votre stock que vous souhaitez rendre visibles en ligne.',
        },
        {
          question: 'Comment mes clients paient-ils leurs achats en ligne ?',
          answer: `Vous pouvez proposer le paiement mobile (${c.mobileMoney}), le paiement par carte ou le paiement à la livraison avec suivi complet dans ZYVO.`,
        },
        {
          question: 'Où arrivent les commandes passées sur la boutique ?',
          answer: 'Elles arrivent instantanément dans votre facturation ZYVO et créent une carte de livraison dans le module Logistique.',
        },
      ],
      relatedSlugs: ['marketplace', 'meta-facebook-shopping', 'logistics', 'dropshipping'],
      seoKeywords: [
        `créer boutique en ligne ${c.country}`,
        `plateforme e-commerce ${c.capital}`,
        `vendre en ligne ${c.mobileMoney.split(',')[0]} ${c.country}`,
        `site e-commerce synchronisé stock ${c.country}`,
        `commande en ligne WhatsApp ${c.capital}`,
      ],
    },
    marketplace: {
      title: `ZYVO Marketplace — Annuaire Local, Produits, Menus & Réservations ${c.inCountry}`,
      breadcrumb: 'ZYVO Marketplace',
      subtitle: `Attirez de nouveaux clients locaux sur marketplace.zyvoerp.com : exposez vos produits, votre carte restaurant ou vos prestations réservables en ligne 24h/24.`,
      overviewLead: `Un ERP classique ne gère que vos clients actuels ; ZYVO Marketplace vous en apporte de nouveaux. Publiez votre vitrine vérifiée, vos horaires, vos avis clients et vos services réservables directement depuis ZYVO.`,
      benefits: [
        'Visibilité locale gratuite auprès des acheteurs cherchant par ville et par secteur d\'activité',
        'Prise de rendez-vous en ligne 24h/24 pour salons, barbiers, cliniques et prestataires de services',
        'Publication conjointe de vos produits retail, de vos services réservables et de votre menu restaurant',
        'Collecte d\'avis clients vérifiés, galerie photos et badge « Ouvert maintenant » pour rassurer les acheteurs',
        'Coach de croissance (Growth Coach) et score SEO intégrés pour maximiser vos vues et commandes',
      ],
      features: [
        'Portail public marketplace.zyvoerp.com avec recherche par ville, catégorie et sélections vérifiées',
        'Portail Admin Marchand suivant vos vues profil, commandes, rendez-vous, avis et taux de complétion',
        'Affectation des membres de l\'équipe aux prestations réservables avec durées et tarifs transparents',
        'Synchronisation native avec votre agenda Rendez-vous, votre stock et votre facturation ZYVO',
        'Gestion des horaires d\'ouverture, galerie photos HD et liens de partage WhatsApp / réseaux sociaux',
        'Optimisation automatique du référencement local pour apparaître sur Google',
      ],
      workflowSteps: [
        {
          title: 'Complétez votre profil marchand',
          description: `Renseignez votre adresse à ${c.capital} ou en région, vos horaires, photos et membres d'équipe.`,
        },
        {
          title: 'Publiez produits, services ou menu',
          description: `Activez en 1 clic les articles ou prestations de votre compte ZYVO avec tarifs en ${c.currency}.`,
        },
        {
          title: 'Recevez réservations & commandes',
          description: 'Chaque réservation ou achat client sur la Marketplace atterrit directement dans votre ERP.',
        },
      ],
      kpis: [
        { metric: '24h/24', label: 'Acquisition Clients Locaux', detail: 'Vos services restent réservables même boutique fermée.' },
        { metric: '3-en-1', label: 'Produits, Services & Menus', detail: 'Conçu pour commerces, salons, cliniques et restaurants.' },
        { metric: 'Growth Coach', label: 'Score SEO Intégré', detail: 'Recommandations concrètes pour booster vos visites.' },
      ],
      faqs: [
        {
          question: 'Quel est le lien entre ZYVO ERP et marketplace.zyvoerp.com ?',
          answer: 'ZYVO Marketplace est la place de marché officielle connectée nativement à ZYVO ERP : vos produits, menus et créneaux d\'agenda publiés se synchronisent sans aucune ressaisie.',
        },
        {
          question: 'Les salons de coiffure et cliniques peuvent-ils y recevoir des réservations ?',
          answer: 'Oui. Les clients choisissent la prestation, voient la durée et le tarif, puis réservent un créneau qui s\'ajoute automatiquement à votre calendrier ZYVO.',
        },
        {
          question: 'Comment suivre le nombre de visiteurs sur notre page Marketplace ?',
          answer: 'Votre tableau de bord Marketplace Admin affiche en direct le nombre de vues, le score de complétion, les commandes, les rendez-vous et les avis reçus.',
        },
      ],
      relatedSlugs: ['online-store', 'scheduling', 'restaurant-pos', 'ai-marketing-studio'],
      seoKeywords: [
        `marketplace locale entreprises ${c.country}`,
        `annuaire réservation en ligne ${c.capital}`,
        `vendre produits services en ligne ${c.country}`,
        `ZYVO Marketplace ${c.country}`,
        `visibilité locale PME ${c.capital}`,
      ],
    },
    dropshipping: {
      title: `Dropshipping CJ & AliExpress + Portefeuille USD Intégré ${c.inCountry}`,
      breadcrumb: 'Dropshipping CJ & AliExpress',
      subtitle: `Importez en 1 clic plus de 6 000 produits CJ Dropshipping et vos catalogues AliExpress dans ZYVO — et réglez vos fournisseurs via le Portefeuille USD intégré.`,
      overviewLead: `Lancez ou élargissez votre catalogue e-commerce ${c.inCountry} sans immobiliser des millions en stock initial. ZYVO intègre nativement CJ Dropshipping et AliExpress directement dans son module Achats & Boutique en ligne.`,
      benefits: [
        'Accès direct à +6 000 articles CJ Dropshipping et synchronisation OAuth officielle AliExpress dans ZYVO',
        'Import en 1 clic des photos, variantes, descriptions et prix fournisseurs vers votre catalogue ERP',
        'Portefeuille USD Entreprise (Company Wallet) intégré avec recharge par preuve de virement ou Mobile Money',
        'Combinaison libre de produits en stock local et de produits en dropshipping sur votre boutique en ligne',
        'Suivi automatisé des commandes fournisseurs, de la logistique et des webhooks d\'expédition',
      ],
      features: [
        'Hub CJ Dropshipping complet (Vue d\'ensemble, Catalogue 6 000+ produits, Commandes, Logistique, Webhooks)',
        'Espace AliExpress Dropshipping OAuth reliant automatiquement les SKU fournisseurs à vos articles ZYVO',
        'Création automatique des fiches fournisseurs CJ Dropshipping et AliExpress dans le module Achats',
        'Portefeuille USD dédié affichant solde disponible, solde réservé et téléversement de justificatif de recharge',
        'Publication immédiate des articles importés vers votre Boutique en ligne et Facebook Shopping',
        'Contrôle précis de vos marges commerciales entre coût fournisseur USD et prix de vente',
      ],
      workflowSteps: [
        {
          title: 'Activez CJ ou AliExpress en 1 clic',
          description: 'Ouvrez le menu Dropship dans ZYVO et connectez votre espace CJ Dropshipping ou AliExpress.',
        },
        {
          title: 'Importez vos produits gagnants',
          description: 'Recherchez parmi des milliers de références, vérifiez la livraison et importez-les dans votre catalogue.',
        },
        {
          title: 'Rechargez le Wallet USD & expédiez',
          description: 'Alimentez votre Portefeuille USD par transfert/Mobile Money et pilotez vos commandes fournisseurs.',
        },
      ],
      kpis: [
        { metric: '6 000+', label: 'Produits CJ Consultables', detail: 'Recherche et import direct sans quitter ZYVO.' },
        { metric: 'Wallet USD', label: 'Paiement Fournisseur Simplifié', detail: 'Rechargez localement et payez vos commandes en USD.' },
        { metric: '0 Extension', label: 'CJ + AliExpress Natifs', detail: 'Aucun plugin payant externe requis.' },
      ],
      faqs: [
        {
          question: `Comment payer des fournisseurs en dollars (USD) depuis ${c.capital} ?`,
          answer: 'ZYVO inclut un Portefeuille USD (Company Wallet) : vous téléversez votre preuve de virement bancaire ou Mobile Money local et votre crédit validé permet de régler vos commandes CJ directement dans l\'ERP.',
        },
        {
          question: 'Puis-je mélanger mon propre stock physique et des articles en dropshipping ?',
          answer: 'Oui. Les produits importés depuis CJ ou AliExpress cohabitent parfaitement avec vos articles stockés localement.',
        },
        {
          question: 'Faut-il payer un abonnement Shopify en plus pour faire du dropshipping avec ZYVO ?',
          answer: 'Non. La boutique en ligne, la synchronisation Facebook Shopping et les connecteurs CJ/AliExpress sont déjà intégrés dans ZYVO.',
        },
      ],
      relatedSlugs: ['online-store', 'purchasing', 'meta-facebook-shopping', 'inventory-management'],
      seoKeywords: [
        `dropshipping ${c.country}`,
        `CJ Dropshipping AliExpress ${c.capital}`,
        `lancer e-commerce sans stock ${c.country}`,
        `portefeuille USD fournisseurs ${c.country}`,
        `logiciel dropshipping Afrique ${c.country}`,
      ],
    },
    'employee-management': {
      title: `Gestion RH, Pointage Présence, Commissions & Paie (${c.payrollTax.split(' ')[0]}) ${c.inCountry}`,
      breadcrumb: 'RH, Pointage & Paie',
      subtitle: `Gérez vos équipes à ${c.capital} et en région : dossiers employés, contrats, pointage digital, commissions vendeurs et calcul mensuel des salaires en ${c.currency}.`,
      overviewLead: `Remplacez les cahiers de pointage et les fichiers Excel fragiles. ZYVO RH relie les présences, les congés, les avances sur salaire et les commissions POS directement au calcul de la paie et des retenues légales (${c.payrollTax}).`,
      benefits: [
        'Dossier complet par collaborateur : département, poste, contrat de travail et alerte fin de contrat (30j)',
        'Pointage digital (Check-in/Check-out), codes d\'accès kiosque, lieux autorisés et studio de badges employés',
        `Calcul automatique de la paie mensuelle en ${c.currency} (salaire de base, heures sup., primes, avances, retenues)`,
        'Commissions automatiques sur les ventes encaissées en caisse POS ou facturation',
        'Rôles et permissions granulaires protégeant vos marges, remises et données comptables',
      ],
      features: [
        'Portail Ressources Humaines : Équipe, Départements, Postes, Contrats, Congés, Prêts et Événements',
        'Contrôle d\'assiduité (Attendance Control) avec calendrier mensuel et historique des pointages',
        'Studio de création de badges d\'identification employés et gestion de terminaux kiosques',
        'Feuille d\'Analyse des Salaires (Salary Calculation) prête à imprimer chaque mois',
        `Module fiscalité salariale & sécurité sociale adapté (${c.payrollTax})`,
        'Journal complet des connexions utilisateurs (Access Records) pour une sécurité maximale',
      ],
      workflowSteps: [
        {
          title: 'Créez vos fiches employés & permissions',
          description: `Définissez poste, contrat, salaire en ${c.currency}, règles de commission et droits d'accès ERP.`,
        },
        {
          title: 'Suivez pointages, congés & avances',
          description: 'Enregistrez les présences quotidiennes, absences, bonus et acomptes tout au long du mois.',
        },
        {
          title: 'Générez la paie mensuelle en 1 clic',
          description: 'Vérifiez le récapitulatif net à payer par employé, imprimez les états et passez l\'écriture en trésorerie.',
        },
      ],
      kpis: [
        { metric: '1 Clic', label: 'Calcul Mensuel des Salaires', detail: 'Base + heures sup. + primes + commissions − retenues.' },
        { metric: 'Kiosque & Badge', label: 'Pointage Anti-Fraude', detail: 'Contrôle précis des heures réellement travaillées.' },
        { metric: '100 %', label: 'Traçabilité des Accès', detail: 'Protégez votre caisse et vos rapports sensibles.' },
      ],
      faqs: [
        {
          question: `ZYVO calcule-t-il directement les salaires en ${c.currency} avec primes et avances ?`,
          answer: `Oui. L'écran Analyse des salaires consolide automatiquement le salaire de base, les heures supplémentaires, les primes/indemnités, les prêts ou avances et les taxes pour afficher le net à payer en ${c.currency}.`,
        },
        {
          question: 'Comment fonctionnent les commissions pour coiffeurs, barbiers ou vendeurs ?',
          answer: 'Vous paramétrez un taux ou barème de commission par employé ; chaque vente ou prestation réalisée sous son profil alimente automatiquement sa rémunération variable.',
        },
        {
          question: `Peut-on simuler les retenues salariales (${c.payrollTax}) ?`,
          answer: `Oui. En plus du module paie intégré à l'ERP, ZYVO met gratuitement à votre disposition un calculateur de salaire net et charges locales dans la rubrique Outils gratuits.`,
        },
      ],
      relatedSlugs: ['scheduling', 'point-of-sale', 'financial-management', 'customer-queue-management'],
      seoKeywords: [
        `logiciel RH paie ${c.country}`,
        `gestion employés pointage ${c.capital}`,
        `calcul salaire ${c.payrollTax.split(' ')[0]} ${c.country}`,
        `commissions vendeurs logiciel ${c.capital}`,
        `gestion présence personnel ${c.country}`,
      ],
    },
    scheduling: {
      title: `Agenda en Ligne & Gestion des Rendez-vous Clients ${c.inCountry}`,
      breadcrumb: 'Rendez-vous & Agenda',
      subtitle: `Remplissez votre planning 24h/24 à ${c.capital} : calendrier mensuel interactif, créneaux de 30 minutes en 1 clic, rappels SMS et réservation sur ZYVO Marketplace.`,
      overviewLead: `Pensé pour les salons de coiffure, instituts de beauté, cliniques médicales, cabinets dentaires et consultants ${c.inCountry}, ZYVO Rendez-vous élimine les doublons d'agenda et réduit drastiquement les rendez-vous manqués.`,
      benefits: [
        'Vue mensuelle claire du volume de rendez-vous couplée à un planning journalier par tranches de 30 minutes',
        'Création d\'un rendez-vous en 1 clic sur n\'importe quel créneau libre avec affectation par département/employé',
        'Suivi en direct des KPI : Total, Planifiés, Terminés, Annulés et Taux de complétion (%)',
        'Réservation en ligne 24h/24 via ZYVO Marketplace ou votre propre site web (API Site)',
        'Bascule instantanée vers la File d\'attente digitale et facturation directe en fin de prestation',
      ],
      features: [
        'Calendrier mensuel + planning horaire journalier interactif (« Available — click to book »)',
        'Huit cartes KPI opérationnelles mesurant l\'activité du jour, de la semaine et le taux d\'annulation',
        'Rappels automatiques par SMS et e-mail pour diviser par deux les absences (« no-shows »)',
        'Filtres avancés par période, statut, collaborateur et département',
        'Option d\'acompte en ligne à la réservation pour sécuriser vos créneaux à forte demande',
        'Conversion immédiate du rendez-vous honoré en ticket POS ou facture client',
      ],
      workflowSteps: [
        {
          title: 'Paramétrez vos prestations & équipes',
          description: `Définissez vos services, durées, tarifs en ${c.currency} et spécialistes disponibles.`,
        },
        {
          title: 'Captez réservations en ligne & à l\'accueil',
          description: 'Vos clients réservent 24h/24 ou votre réceptionniste clique sur un créneau libre en 2 secondes.',
        },
        {
          title: 'Rappelez, accueillez & encaissez',
          description: 'Envoyez le rappel SMS automatique puis transformez la visite en facture payée en un clic.',
        },
      ],
      kpis: [
        { metric: '30 min', label: 'Créneaux Réservables en 1 Clic', detail: 'Date et heure pré-remplies instantanément.' },
        { metric: '24h/24', label: 'Réservation en Ligne', detail: 'Synchronisé avec votre page ZYVO Marketplace.' },
        { metric: '-50 %', label: 'Rendez-vous Manqués', detail: 'Grâce aux rappels automatiques SMS et e-mail.' },
      ],
      faqs: [
        {
          question: 'Peut-on gérer à la fois des clients sur rendez-vous et des clients sans rendez-vous ?',
          answer: 'Oui. La barre supérieure du module permet de basculer en un clic entre le Calendrier des rendez-vous et le Contrôle de file d\'attente (Queue Control).',
        },
        {
          question: 'Nos clients peuvent-ils réserver eux-mêmes sur internet ?',
          answer: 'Oui. Dès que vos services sont publiés sur ZYVO Marketplace (ou via notre API sur votre site), les clients réservent leurs créneaux en autonomie.',
        },
        {
          question: 'Puis-je filtrer le planning par coiffeur, médecin ou salle ?',
          answer: 'Oui. Vous filtrez instantanément l\'agenda par collaborateur, département, statut ou plage de dates.',
        },
      ],
      relatedSlugs: ['customer-queue-management', 'marketplace', 'employee-management', 'point-of-sale'],
      seoKeywords: [
        `logiciel prise de rendez-vous ${c.country}`,
        `agenda en ligne salon clinique ${c.capital}`,
        `planning employés rendez-vous ${c.country}`,
        `réservation en ligne PME ${c.capital}`,
        `rappel SMS rendez-vous ${c.country}`,
      ],
    },
    'customer-queue-management': {
      title: `File d'Attente Digitale & Notifications SMS Clients ${c.inCountry}`,
      breadcrumb: 'File d\'Attente & SMS',
      subtitle: `Fluidifiez l'accueil de vos salons, barbiers, cliniques et agences à ${c.capital} avec des tickets numériques (A001), alertes SMS et facturation en 1 clic.`,
      overviewLead: `Aux heures d'affluence, une salle d'attente désorganisée fait fuir jusqu'à 60 % des clients pressés. ZYVO Queue Control attribue un ticket numérique en direct, affiche les prestations habituelles du client et l'alerte par SMS dès que son tour approche.`,
      benefits: [
        'Tickets numériques séquentiels (A001, A002…) avec statut temps réel (En attente, En service, En pause)',
        'Affichage automatique des prestations habituelles du client sur les 6 derniers mois dès son arrivée',
        'Bouton « Call next » et notifications SMS automatiques pour que le client patiente sereinement',
        'Affectation express d\'un employé disponible directement depuis la carte du ticket',
        'Bouton « Create invoice » sur le ticket pour encaisser immédiatement la prestation terminée',
      ],
      features: [
        'Tableau de pilotage live par WebSocket (Waiting, In service, Available employees, Serving, On break)',
        'Lien public d\'affichage pour écran TV en salle d\'attente et check-in client par QR Code',
        'Création et assignation rapide d\'un collaborateur à la volée pendant les pics d\'activité',
        'Gestion des absences (« No show »), passages au suivant et clôture de prestation',
        'Onglet Rapports dédié pour analyser le temps d\'attente moyen et la cadence par employé',
        'Intégration native avec l\'Agenda Rendez-vous, le CRM Clients et la Caisse POS',
      ],
      workflowSteps: [
        {
          title: 'Enregistrez l\'arrivée en 3 secondes',
          description: 'À l\'accueil ou par QR Code, le client reçoit son numéro A001 et une confirmation SMS.',
        },
        {
          title: 'Appelez le suivant & assignez un spécialiste',
          description: 'Cliquez sur « Call next », consultez ses services habituels et affectez le collaborateur libre.',
        },
        {
          title: 'Facturez en 1 clic sans ressaisie',
          description: `Cliquez sur « Create invoice » pour encaisser la prestation en ${c.currency} ou Mobile Money.`,
        },
      ],
      kpis: [
        { metric: '-60 %', label: 'Clients Perdus à l\'Attente', detail: 'Transparence totale sur l\'ordre de passage et alertes SMS.' },
        { metric: '6 Mois', label: 'Mémoire Client Instantanée', detail: 'Affiche automatiquement ses services favoris.' },
        { metric: '1 Clic', label: 'Ticket → Facture Payée', detail: 'Zéro oubli de facturation aux heures de pointe.' },
      ],
      faqs: [
        {
          question: 'Peut-on afficher la file d\'attente sur un téléviseur dans notre salon ou clinique ?',
          answer: 'Oui. L\'icône de lien public génère un écran d\'affichage en temps réel que vous pouvez projeter sur n\'importe quelle Smart TV ou tablette murale.',
        },
        {
          question: 'Ce module fonctionne-t-il pour un salon fonctionnant uniquement sans rendez-vous ?',
          answer: 'Absolument. Il est conçu spécifiquement pour absorber un fort flux de clients sans rendez-vous tout en calculant le chiffre d\'affaires par coiffeur ou praticien.',
        },
        {
          question: 'Les clients reçoivent-ils un SMS quand leur tour arrive ?',
          answer: 'Oui. Connecté au module SMS / WhatsApp de ZYVO, le système prévient automatiquement le client sur son téléphone portable.',
        },
      ],
      relatedSlugs: ['scheduling', 'point-of-sale', 'employee-management', 'whatsapp-business-hub'],
      seoKeywords: [
        `gestion file d'attente SMS ${c.country}`,
        `ticket file d'attente salon clinique ${c.capital}`,
        `logiciel salle d'attente ${c.country}`,
        `logiciel barbier salon coiffure ${c.capital}`,
        `appel client SMS guichet ${c.country}`,
      ],
    },
    logistics: {
      title: `Logistique, Tableau Kanban des Livraisons & Flotte ${c.inCountry}`,
      breadcrumb: 'Logistique & Livraisons',
      subtitle: `Pilotez toutes vos livraisons à ${c.capital} (${c.districts}) et vers ${c.secondaryCities} sur un tableau Kanban visuel de la commande jusqu'à la remise client.`,
      overviewLead: `Avec l'essor de la vente sur WhatsApp et des boutiques en ligne ${c.inCountry}, la maîtrise du dernier kilomètre fait toute la différence. ZYVO Logistique relie automatiquement vos ventes à vos livreurs et prestataires de transport.`,
      benefits: [
        'Tableau Kanban en 6 étapes : En attente, En préparation, Expédié, En transit, En cours de livraison, Livré',
        'Création automatique d\'une fiche de livraison référencée (ex. DLR98NPNCX) dès qu\'une commande web tombe',
        'Gestion de vos propres coursiers moto/auto comme de vos sociétés de livraison partenaires',
        'Édition de Bons de livraison PDF numérotés pour sécuriser le transport et la réception client',
        'Filtrage instantané par client, service de livraison, commune ou statut (y compris échecs à reprogrammer)',
      ],
      features: [
        'Centre de livraisons bi-mode (vue Kanban visuelle ou liste tabulaire haute densité)',
        'Compteurs temps réel : Total expéditions, En attente, En transit et Livrées',
        'Catalogue configurable des Services de livraison (tarifs par zone, coursiers internes, transporteurs)',
        'Bons de livraison officiels liés à la facturation et aux sorties de stock',
        'Coordination avec les transferts inter-magasins pour expédier depuis la boutique la plus proche',
        'Notifications clients WhatsApp / SMS à chaque étape d\'avancement du colis',
      ],
      workflowSteps: [
        {
          title: 'Réceptionnez automatiquement les commandes à livrer',
          description: 'Chaque achat e-commerce ou facture avec livraison apparaît dans la colonne « Pending ».',
        },
        {
          title: 'Affectez le livreur & imprimez le bon',
          description: `Assignez le coursier pour ${c.capital} ou le transporteur régional et éditez le bon de livraison.`,
        },
        {
          title: 'Validez la remise au client',
          description: 'Passez la carte sur « Delivered » pour clôturer le dossier avec une traçabilité complète.',
        },
      ],
      kpis: [
        { metric: '6 Étapes', label: 'Suivi Kanban Temps Réel', detail: 'Visibilité complète sur chaque colis en circulation.' },
        { metric: 'Auto-Sync', label: 'Boutique Web → Livraison', detail: 'Zéro oubli d\'expédition ni ressaisie d\'adresse.' },
        { metric: 'Multi-Zones', label: `${c.capital} & Régions`, detail: 'Gérez coursiers urbains et expéditions interurbaines.' },
      ],
      faqs: [
        {
          question: 'Les commandes de notre boutique en ligne ZYVO arrivent-elles toutes seules en Logistique ?',
          answer: 'Oui. Dès la validation d\'une commande à livrer, ZYVO crée automatiquement la carte de suivi avec son code unique et l\'adresse du client.',
        },
        {
          question: 'Peut-on gérer plusieurs livreurs moto ou partenaires externes ?',
          answer: 'Oui. Le sous-module « Delivery services » vous permet d\'enregistrer vos différents livreurs ou agences et de filtrer le tableau Kanban par prestataire.',
        },
        {
          question: 'Comment gérer un colis dont le client était absent ?',
          answer: 'Le statut « Failed » isole immédiatement les livraisons échouées afin que votre équipe relance le client sur WhatsApp et reprogramme la course.',
        },
      ],
      relatedSlugs: ['online-store', 'inventory-management', 'invoicing', 'whatsapp-business-hub'],
      seoKeywords: [
        `logiciel logistique livraison ${c.country}`,
        `suivi coursiers livraisons ${c.capital}`,
        `gestion expéditions e-commerce ${c.country}`,
        `bon de livraison logiciel ${c.capital}`,
        `ERP transport distribution ${c.country}`,
      ],
    },
    purchasing: {
      title: `Achats, Bons de Commande & Gestion Fournisseurs ${c.inCountry}`,
      breadcrumb: 'Achats & Fournisseurs',
      subtitle: `Contrôlez vos coûts d'approvisionnement en ${c.currency} et en devises : répertoire fournisseurs, bons de commande numérotés, réceptions stock et suivi des règlements.`,
      overviewLead: `Votre marge commerciale se gagne dès l'achat. ZYVO Achats centralise vos grossistes locaux à ${c.capital} comme vos fournisseurs internationaux, met à jour votre stock à réception et trace chaque dette fournisseur.`,
      benefits: [
        'Répertoire complet de vos fournisseurs actifs avec articles rattachés et historique complet d\'achats',
        'Émission de Bons de commande numérotés (ex. CP-ZY-2026/1) évitant tout achat non autorisé',
        'Mise à jour automatique des quantités en entrepôt et du coût d\'acquisition lors de la réception',
        `Suivi précis des paiements fournisseurs (acomptes, soldes en ${c.currency} ou USD) relié à la Trésorerie`,
        'Rapports d\'achats détaillés pour négocier de meilleurs tarifs auprès de vos grossistes',
      ],
      features: [
        'Annuaire Fournisseurs (Providers) avec identifiant fiscal, contacts, référence et nombre de SKU liés',
        'Création et export PDF des bons de commande fournisseurs avec suivi de statut',
        'Journal dédié des Paiements Fournisseurs synchronisé avec vos comptes bancaires et caisses',
        'Alimentation directe du Coffre Fiscal (dettes fournisseurs à payer) et du calcul de marge nette',
        'Rapports analytiques d\'approvisionnement par fournisseur, période et catégorie d\'articles',
        'Intégration transparente avec les fournisseurs automatisés CJ Dropshipping et AliExpress',
      ],
      workflowSteps: [
        {
          title: 'Référencez vos fournisseurs & coûts',
          description: 'Enregistrez vos grossistes locaux et importateurs et liez-leur vos articles de stock.',
        },
        {
          title: 'Émettez vos bons de commande',
          description: 'Générez un bon de commande PDF propre dès qu\'une alerte de réapprovisionnement apparaît.',
        },
        {
          title: 'Réceptionnez & réglez en toute maîtrise',
          description: 'Validez l\'entrée en stock et suivez vos échéances fournisseurs dans la Trésorerie.',
        },
      ],
      kpis: [
        { metric: '100 %', label: 'Liaison Achat → Stock', detail: 'Chaque réception incrémente automatiquement l\'entrepôt.' },
        { metric: 'Marge Vraie', label: 'Coûts d\'Achat Actualisés', detail: 'Calcul exact de votre bénéfice net sur chaque vente.' },
        { metric: 'Zéro Fuite', label: 'Dettes Fournisseurs Tracées', detail: 'Intégrées dans vos prévisions de trésorerie à 90 jours.' },
      ],
      faqs: [
        {
          question: 'La réception d\'une commande fournisseur met-elle le stock à jour automatiquement ?',
          answer: 'Oui. La validation de réception ajoute immédiatement les quantités au magasin choisi et enregistre le mouvement d\'entrée dans l\'audit de stock.',
        },
        {
          question: 'Peut-on payer un fournisseur en plusieurs versements ?',
          answer: 'Oui. Le sous-module Paiements d\'achats trace chaque acompte versé et maintient le solde exact restant dû au fournisseur.',
        },
        {
          question: 'Peut-on gérer à la fois des grossistes locaux et des fournisseurs d\'importation ?',
          answer: `Oui. Vous gérez vos fournisseurs locaux en ${c.currency} ainsi que vos partenaires internationaux et dropshipping dans le même répertoire.`,
        },
      ],
      relatedSlugs: ['inventory-management', 'financial-management', 'dropshipping', 'invoicing'],
      seoKeywords: [
        `logiciel gestion achats fournisseurs ${c.country}`,
        `bon de commande entreprise ${c.capital}`,
        `approvisionnement stock PME ${c.country}`,
        `suivi dettes fournisseurs ${c.capital}`,
        `ERP achats négoce ${c.country}`,
      ],
    },
    'contracts-agreements': {
      title: `Gestion des Contrats Clients B2B & Modèles Commerciaux ${c.inCountry}`,
      breadcrumb: 'Contrats Clients B2B',
      subtitle: `Standardisez et émettez vos contrats commerciaux PDF numérotés ${c.inCountry} à partir de modèles réutilisables reliés à votre CRM et vos abonnements.`,
      overviewLead: `Sécurisez vos prestations récurrentes, locations, contrats de maintenance et accords de fourniture B2B à ${c.capital} sans jongler avec des fichiers Word dispersés.`,
      benefits: [
        'Bibliothèque de Modèles de contrats (Contract Templates) pour harmoniser vos clauses commerciales',
        'Génération rapide de contrats PDF numérotés pré-remplis avec les données officielles du client CRM',
        'Suivi centralisé par numéro de contrat, client et statut (Brouillon, Émis, Actif, Expiré)',
        'Couplage direct avec le module Abonnements pour facturer automatiquement les mensualités du contrat',
        'Archivage cloud sécurisé accessible en un clic depuis la fiche Client 360°',
      ],
      features: [
        'Espace Contrats Clients avec moteur de recherche par numéro, filtre de statut et filtre par société',
        'Éditeur de modèles de contrats commerciaux réutilisables par toute l\'équipe de vente',
        'Workflow Brouillon → Émission officielle d\'un PDF commercial numéroté',
        'Lien natif dans la barre d\'actions du répertoire Clients CRM',
        'Articulation fluide avec la Facturation B2B, les Échéanciers et les Abonnements récurrents',
        'Droits d\'accès restreints pour protéger vos conditions tarifaires et accords cadres',
      ],
      workflowSteps: [
        {
          title: 'Créez vos modèles types',
          description: 'Préparez vos modèles de contrat de prestation, maintenance ou fourniture une seule fois.',
        },
        {
          title: 'Générez le contrat PDF numéroté',
          description: `Sélectionnez votre client B2B (${c.taxId}), ajustez les conditions et émettez le PDF officiel.`,
        },
        {
          title: 'Automatisez la facturation associée',
          description: `Rattachez un abonnement en ${c.currency} afin qu'aucune mensualité contractuelle ne soit oubliée.`,
        },
      ],
      kpis: [
        { metric: '2 min', label: 'Modèle → Contrat PDF', detail: 'Émission propre et numérotée sans erreur de copier-coller.' },
        { metric: 'Zéro Oubli', label: 'Contrat + Abonnement Liés', detail: 'Chaque contrat actif est facturé à bonne date.' },
        { metric: '100 %', label: 'Archivage Client Centralisé', detail: 'Retrouvez tout engagement B2B en 2 secondes.' },
      ],
      faqs: [
        {
          question: 'Quels types d\'entreprises utilisent le module Contrats Clients ?',
          answer: 'Les sociétés de services B2B, agences digitales, entreprises de sécurité/nettoyage, prestataires informatiques, bailleurs d\'équipements, cliniques conventionnées et grossistes.',
        },
        {
          question: 'Peut-on créer plusieurs modèles de contrats différents ?',
          answer: 'Oui. Le gestionnaire « Contract templates » permet d\'enregistrer autant de modèles types que nécessaire selon vos offres.',
        },
        {
          question: 'Les contrats sont-ils reliés à la facturation ?',
          answer: 'Oui. Le contrat est rattaché au dossier client CRM, ce qui vous permet d\'activer en parallèle un abonnement mensuel ou annuel automatique.',
        },
      ],
      relatedSlugs: ['recurring-billing-subscriptions', 'crm-sales-pipeline', 'invoicing', 'financial-management'],
      seoKeywords: [
        `logiciel gestion contrats clients ${c.country}`,
        `modèle contrat commercial B2B ${c.capital}`,
        `suivi contrats maintenance PME ${c.country}`,
        `générateur contrat PDF ERP ${c.capital}`,
      ],
    },
    'marketing-analytics': {
      title: `Campagnes Email, SMS Bidirectionnel & Analytique Marketing ${c.inCountry}`,
      breadcrumb: 'Email, SMS & Analyses',
      subtitle: `Fidélisez votre clientèle ${c.inCountry} avec des campagnes SMS à fort taux de réponse, des e-mails automatisés et des rapports de performance reliés à vos ventes.`,
      overviewLead: `Pourquoi exporter vos clients vers des outils externes coûteux ? ZYVO Connect puise directement dans votre base clients ERP pour envoyer des SMS personnalisés (\`{{name}}\`) et des campagnes e-mail tout en mesurant chaque réponse.`,
      benefits: [
        'Campagnes SMS bidirectionnelles : vos clients répondent directement et vous lisez leurs réponses dans ZYVO',
        'Campagnes Email Marketing + automatisations transactionnelles (abonnements, factures, relances)',
        'Zéro export CSV : vos nouveaux clients POS et e-commerce sont immédiatement ciblables',
        'Modèles personnalisés avec variables dynamiques (`{{name}}`, `{{company_name}}`) pour un impact maximal',
        'Vue analytique croisée avec vos rapports WhatsApp Intelligence et votre fiche Google Maps',
      ],
      features: [
        'Hub ZYVO Connect SMS Marketing (Dashboard, Campagnes, Historique, Boîte de réception, Rapports, Modèles)',
        'Webhook SMS entrant temps réel affichant le taux de réponse exact (%) de chaque campagne',
        'Hub ZYVO Connect Email Marketing avec journal complet des envois récents et automatisations',
        'Partage natif des Groupes de contacts avec le CRM et WhatsApp Business Hub',
        'Suivi détaillé des e-mails automatiques de facturation et d\'alerte d\'abonnement',
        'Tableaux de bord de performance commerciale en ' + c.currency,
      ],
      workflowSteps: [
        {
          title: 'Choisissez votre segment client ERP',
          description: 'Sélectionnez toute votre base ou un Groupe Client précis (VIP, inactifs, B2B).',
        },
        {
          title: 'Personnalisez votre modèle SMS ou Email',
          description: 'Insérez le prénom du client et votre offre promotionnelle en quelques secondes.',
        },
        {
          title: 'Recevez les réponses & encaissez',
          description: 'Traitez les réponses SMS entrantes dans la boîte ZYVO et suivez les ventes générées.',
        },
      ],
      kpis: [
        { metric: 'Bidirectionnel', label: 'Boîte Réception SMS', detail: 'Mesurez et traitez chaque réponse client en direct.' },
        { metric: '0 Export CSV', label: 'Base ERP Connectée', detail: 'Synchronisation native avec la caisse et la facturation.' },
        { metric: '4 Canaux', label: 'SMS + Email + WhatsApp + Maps', detail: 'Toute votre acquisition et fidélisation réunies.' },
      ],
      faqs: [
        {
          question: 'Les clients peuvent-ils répondre à nos SMS promotionnels ?',
          answer: 'Oui. Grâce au webhook entrant configuré dans ZYVO SMS Marketing, chaque réponse client s\'affiche dans l\'onglet Inbox et incrémente votre taux de réponse.',
        },
        {
          question: 'Les e-mails de facturation et d\'abonnement sont-ils aussi tracés ?',
          answer: 'Oui. Le journal « Recent sends » d\'Email Marketing trace aussi bien vos campagnes marketing que chaque facture ou alerte envoyée automatiquement.',
        },
        {
          question: 'Puis-je réutiliser les mêmes groupes de clients que sur WhatsApp ?',
          answer: 'Oui. Les groupes créés dans le CRM ou dans WhatsApp Contact Groups sont automatiquement partagés avec Email et SMS.',
        },
      ],
      relatedSlugs: ['whatsapp-business-hub', 'ai-marketing-studio', 'crm-sales-pipeline', 'meta-facebook-shopping'],
      seoKeywords: [
        `campagne SMS marketing ${c.country}`,
        `logiciel emailing SMS PME ${c.capital}`,
        `fidélisation client SMS ${c.country}`,
        `analyse ventes marketing ${c.capital}`,
        `marketing omnicanal ERP ${c.country}`,
      ],
    },
    'api-developer-platform': {
      title: `Plateforme Développeurs, API REST Multi-Sociétés & Webhooks ${c.inCountry}`,
      breadcrumb: 'API REST & Multi-Sociétés',
      subtitle: `Consolidez un groupe multi-filiales ${c.inCountry}, connectez votre cabinet comptable ou alimentez un site web sur mesure grâce aux 18 guides API REST publics et webhooks HMAC.`,
      overviewLead: `Pour les groupes multi-entreprises, réseaux de franchises, cabinets d'expertise comptable et équipes techniques à ${c.capital}, ZYVO offre une architecture ouverte, documentée et hautement sécurisée.`,
      benefits: [
        'Consolidation Multi-Sociétés (`/api/v1/aggregate/multi-company`) réunissant plusieurs filiales sous une clé `mca_...`',
        'Namespace API Comptable (`/api/v1/aggregate/accounting`) exposant plan comptable, journaux et grands livres',
        '18 guides publics de documentation technique pour connecter sites e-commerce, agendas et paiements',
        'Webhooks sortants signés HMAC (`whsec_`) poussant vos données en temps réel avec journal de livraison',
        'Contrôle strict par code de liaison à usage unique généré par chaque société du groupe',
      ],
      features: [
        'Portail public Developer Docs (`app.zyvoerp.com/documentation/developers`) avec 18 spécifications complètes',
        'Suite Site API : catalogue produits/services externe, grilles de prix, médias, rendez-vous et formulaires contacts',
        'Générateur de clés d\'accès Multi-Company API avec filtres par période, société, statut et pagination',
        'Gestionnaire Partner Webhook Push permettant de cocher les ressources à synchroniser (`sales`, `products`, `customers`…)',
        'Mode strict optionnel et historique détaillé de chaque tentative d\'envoi webhook (succès, erreurs, relances)',
        'Isolation totale des permissions et authentification par jetons chiffrés',
      ],
      workflowSteps: [
        {
          title: 'Générez vos codes de liaison ou clés API',
          description: 'Reliez vos différentes filiales ou récupérez votre clé boutique depuis les paramètres ZYVO.',
        },
        {
          title: 'Intégrez via les 18 guides REST publics',
          description: 'Vos développeurs disposent d\'exemples clairs pour le catalogue, la comptabilité ou la consolidation.',
        },
        {
          title: 'Activez les Webhooks temps réel',
          description: 'Recevez instantanément chaque nouvelle vente, client ou mouvement dans vos outils tiers ou BI.',
        },
      ],
      kpis: [
        { metric: '18 Guides', label: 'Documentation API Publique', detail: 'Spécifications complètes accessibles librement.' },
        { metric: 'Multi-Filiales', label: 'Consolidation Groupe', detail: 'Pilotez toutes vos sociétés depuis un seul tableau BI.' },
        { metric: 'HMAC whsec_', label: 'Webhooks Signés Temps Réel', detail: 'Journal de livraison et de relance intégré.' },
      ],
      faqs: [
        {
          question: 'Où nos développeurs peuvent-ils consulter la documentation API de ZYVO ?',
          answer: 'Toute la documentation technique (18 guides couvrant Site API, Multi-Company API, Comptabilité et Médias) est publique sur https://app.zyvoerp.com/documentation/developers.',
        },
        {
          question: `Un groupe possédant plusieurs sociétés à ${c.capital} et en région peut-il consolider ses chiffres ?`,
          answer: 'Oui. Chaque filiale génère un code de liaison sécurisé que la société mère associe à une clé `mca_...` pour interroger ventes, stocks, RH et trésorerie consolidés.',
        },
        {
          question: 'Peut-on connecter ZYVO à un portail métier externe (clinique, hub groupe, BI) ?',
          answer: 'Oui. Le module Partner Webhook Push envoie automatiquement chaque modification sélectionnée vers votre serveur partenaire avec signature HMAC.',
        },
      ],
      relatedSlugs: ['financial-management', 'online-store', 'invoicing', 'marketplace'],
      seoKeywords: [
        `API REST ERP ${c.country}`,
        `consolidation multi-sociétés logiciel ${c.capital}`,
        `API comptabilité SYSCOHADA ${c.country}`,
        `webhooks ERP e-commerce ${c.country}`,
        `logiciel gestion groupe filiales ${c.capital}`,
      ],
    },
  };
}

const SOLUTIONS_BY_COUNTRY: Record<'gn' | 'sn' | 'ci', Record<MarketModuleSlug, SolutionContent>> = {
  gn: buildCountrySolutions(COUNTRY_CTX.gn),
  sn: buildCountrySolutions(COUNTRY_CTX.sn),
  ci: buildCountrySolutions(COUNTRY_CTX.ci),
};

export function getMarketSolutionContent(
  marketCode: MarketCode,
  slug: string
): SolutionContent | undefined {
  const key = marketCode === 'sn' || marketCode === 'ci' ? marketCode : 'gn';
  return SOLUTIONS_BY_COUNTRY[key][slug as MarketModuleSlug];
}

export function getMarketSolutionPageSeo(
  marketCode: MarketCode,
  solutionSlug: string
): GnSeoPageMeta | null {
  if (marketCode !== 'gn' && marketCode !== 'sn' && marketCode !== 'ci') return null;
  const content = SOLUTIONS_BY_COUNTRY[marketCode][solutionSlug as MarketModuleSlug];
  if (!content) return null;
  const ctx = COUNTRY_CTX[marketCode];

  return {
    title: `${content.breadcrumb} ${ctx.country} — ${content.title.replace(/\s+(en Guinée|au Sénégal|en Côte d'Ivoire)$/i, '')} | ZYVO`,
    description: content.subtitle,
    keywords: content.seoKeywords.join(', '),
    path: `/${marketCode}/solutions/${solutionSlug}`,
    h1: content.title,
    ogTitle: `${content.title} | ZYVO ${ctx.country}`,
    breadcrumb: content.breadcrumb,
    schemaType: 'product',
  };
}
