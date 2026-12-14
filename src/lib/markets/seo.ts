import type { MarketCode } from '@/lib/markets/types';
import { getGnPageSeo, getGnSeoPath } from '@/data/markets/gn-seo';
import { getSnPageSeo } from '@/data/markets/sn-seo';
import { getCiPageSeo } from '@/data/markets/ci-seo';
import type { GnSeoPageMeta } from '@/data/markets/gn-seo';
import { GN_HOME_SEO_CONTENT } from '@/data/markets/gn-seo';
import { SN_HOME_SEO_CONTENT } from '@/data/markets/sn-seo';
import { CI_HOME_SEO_CONTENT } from '@/data/markets/ci-seo';
import { getMarketSolutionPageSeo } from '@/data/markets/solution-content';
import { PROGRAMMATIC_INDUSTRIES } from '@/lib/ai/seo-engine/types';
import { getMarket } from '@/lib/markets/registry';
import { getLocalErpPageSeo, isLocalErpSlug } from '@/lib/markets/local-erp-seo';
import { getPartnershipPageSeo, isPartnershipSlug } from '@/lib/partnerships/seo';
import { getDevelopmentServicesPageSeo, isDevelopmentServicesSlug } from '@/lib/development-services/seo';
import { getTaxToolsPageSeo, isTaxToolsSlug } from '@/lib/markets/tax-tools-seo';
import { getCodeToolsPageSeo } from '@/lib/markets/code-tools-seo';
import { getInvoiceToolsSeo } from '@/lib/markets/invoice-tools-seo';
import { getTemplateLibrarySeo } from '@/lib/markets/invoice-template-seo';

export type MarketSeoPageMeta = GnSeoPageMeta;

const PROGRAMMATIC_NAMES_FR: Record<string, string> = {
  restaurants: 'Restaurants & Maquis',
  pharmacies: 'Pharmacies & Officines',
  'retail-stores': 'Boutiques & Commerces',
  salons: 'Salons de Coiffure & Beauté',
  clinics: 'Cliniques & Cabinets Médicaux',
  supermarkets: 'Supermarchés & Superettes',
};

export function getMarketPageSeo(marketCode: MarketCode, slug: string[]): MarketSeoPageMeta | null {
  if (isPartnershipSlug(slug)) {
    return getPartnershipPageSeo(marketCode, slug);
  }
  if (isDevelopmentServicesSlug(slug)) {
    return getDevelopmentServicesPageSeo(marketCode, slug);
  }
  if (isLocalErpSlug(slug)) {
    const localSeo = getLocalErpPageSeo(marketCode, slug[1], slug[2]);
    if (localSeo) return localSeo;
  }
  if (slug[0] === 'erp' && slug.length === 2) {
    const prog = PROGRAMMATIC_INDUSTRIES.find((p) => p.slug === slug[1]);
    if (prog && (marketCode === 'gn' || marketCode === 'sn' || marketCode === 'ci')) {
      const market = getMarket(marketCode);
      const label = PROGRAMMATIC_NAMES_FR[prog.slug] ?? prog.slug;
      return {
        title: `Logiciel ERP ${label} ${market.countryNameLocal} — Caisse POS, Stock & WhatsApp | ZYVO`,
        description: `Solution ERP cloud pour ${label.toLowerCase()} en ${market.countryNameLocal} : caisse POS hors-ligne, stock temps réel, Mobile Money, facturation TVA 18 % et WhatsApp Business en ${market.currencySymbol}.`,
        keywords: `logiciel ${label.toLowerCase()} ${market.countryNameLocal}, ERP ${prog.slug} ${market.contact.address.city}, caisse POS ${market.countryNameLocal}`,
        path: `/${marketCode}/erp/${prog.slug}`,
        h1: `Logiciel de gestion ERP pour ${label.toLowerCase()} — ${market.countryNameLocal}`,
        breadcrumb: label,
        schemaType: 'service',
      };
    }
  }
  if (slug[0] === 'solutions' && slug.length === 2) {
    const solSeo = getMarketSolutionPageSeo(marketCode, slug[1]);
    if (solSeo) return solSeo;
  }
  if (isTaxToolsSlug(slug)) {
    const templateSeo = getTemplateLibrarySeo(marketCode, slug);
    if (templateSeo) return templateSeo;
    const invoiceSeo = getInvoiceToolsSeo(marketCode, slug);
    if (invoiceSeo) return invoiceSeo;
    const codeSeo = getCodeToolsPageSeo(marketCode, slug);
    if (codeSeo) return codeSeo;
    const taxSeo = getTaxToolsPageSeo(marketCode, slug);
    if (taxSeo) return taxSeo;
  }
  if (marketCode === 'gn') return getGnPageSeo(slug);
  if (marketCode === 'sn') return getSnPageSeo(slug);
  if (marketCode === 'ci') return getCiPageSeo(slug);
  return null;
}

export function getMarketSeoPath(slug: string[]): string {
  return getGnSeoPath(slug);
}

export function getMarketHomeSeoContent(marketCode: MarketCode) {
  if (marketCode === 'sn') return SN_HOME_SEO_CONTENT;
  if (marketCode === 'ci') return CI_HOME_SEO_CONTENT;
  return GN_HOME_SEO_CONTENT;
}

export function getMarketPricingLinkLabel(marketCode: MarketCode): string {
  if (marketCode === 'gn') return 'Voir les tarifs en GNF →';
  return 'Voir les tarifs en FCFA →';
}

const BLOG_SLUGS: Record<string, { guide: string; payment: string; accounting: string; sectorLabel: string }> = {
  gn: {
    guide: 'choisir-logiciel-gestion-entreprise-guinee',
    payment: 'orange-money-caisse-pos-conakry',
    accounting: 'syscohada-tva-dgi-digitaliser-comptabilite-guinee',
    sectorLabel: 'Secteurs en Guinée',
  },
  sn: {
    guide: 'choisir-logiciel-gestion-entreprise-senegal',
    payment: 'wave-orange-money-caisse-pos-dakar',
    accounting: 'syscohada-tva-dgi-digitaliser-comptabilite-senegal',
    sectorLabel: 'Secteurs au Sénégal',
  },
  ci: {
    guide: 'choisir-logiciel-gestion-entreprise-cote-ivoire',
    payment: 'wave-orange-money-caisse-pos-abidjan',
    accounting: 'syscohada-tva-dgi-digitaliser-comptabilite-cote-ivoire',
    sectorLabel: 'Secteurs en Côte d\'Ivoire',
  },
};

export function getMarketInternalLinkGroups(marketCode: MarketCode) {
  const slugs = BLOG_SLUGS[marketCode] ?? BLOG_SLUGS.gn;

  return [
    {
      title: 'Modules ERP & POS',
      paths: [
        'solutions/point-of-sale',
        'solutions/restaurant-pos',
        'solutions/inventory-management',
        'solutions/invoicing',
        'solutions/financial-management',
        'solutions/employee-management',
        'solutions/recurring-billing-subscriptions',
        'solutions/logistics',
      ],
    },
    {
      title: 'WhatsApp, IA & Croissance',
      paths: [
        'solutions/whatsapp-business-hub',
        'solutions/ai-marketing-studio',
        'solutions/meta-facebook-shopping',
        'solutions/crm-sales-pipeline',
        'solutions/marketplace',
        'solutions/dropshipping',
        'solutions/cloud-telephony-video',
        'solutions/api-developer-platform',
      ],
    },
    {
      title: slugs.sectorLabel,
      paths: [
        'industries/retail',
        'industries/restaurants',
        'industries/salons',
        'industries/pharmacies',
        'industries/logistics',
        'industries/services',
      ],
    },
    {
      title: 'Blog & guides PME',
      paths: ['blog', `blog/${slugs.guide}`, `blog/${slugs.payment}`, `blog/${slugs.accounting}`],
    },
    {
      title: marketCode === 'us' ? 'Free Tools' : 'Outils fiscaux & gratuits',
      paths: [
        'outils',
        'outils/generateur-qr-code',
        'outils/generateur-code-barres',
        'outils/facture-gratuite',
        'outils/modeles-facture-recu',
        'outils/calculateur-tva',
        'outils/calculateur-impot-revenu',
        'outils/calculateur-impot-societes',
        'outils/calculateur-salaire-net',
      ],
    },
    {
      title: 'Découvrir ZYVO',
      paths: ['solutions', 'features', 'pricing', 'faq', 'demo', 'contact', 'partnerships'],
    },
  ] as const;
}
