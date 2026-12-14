'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowUp, MessageCircle, ExternalLink } from 'lucide-react';
import { TRUST_MESSAGE } from '../data/site';
import { industryLandings } from '../data/industry-landings';
import { useMarket } from '@/contexts/market-context';
import LocalizedLink from '@/components/markets/LocalizedLink';
import ZyvoLogo from '@/components/ZyvoLogo';

const usFooterLinks: Record<string, { label: string; href: string }[]> = {
  Product: [
    { label: 'Platform Features', href: '/features' },
    { label: 'Pricing Plans', href: '/pricing' },
    { label: 'Integrations & API', href: '/integrations' },
    { label: 'Free Tax & QR Tools', href: '/tools' },
    { label: 'ZYVO Marketplace', href: 'https://marketplace.zyvoerp.com' },
    { label: 'Developer API Docs', href: 'https://app.zyvoerp.com/documentation/developers' },
    { label: 'Security', href: '/security' },
    { label: 'Help Center', href: '/help-center' },
  ],
  Solutions: [
    { label: 'Point of Sale (POS)', href: '/solutions/point-of-sale' },
    { label: 'Restaurant POS & KDS', href: '/solutions/restaurant-pos' },
    { label: 'WhatsApp Business Hub', href: '/solutions/whatsapp-business-hub' },
    { label: 'AI Marketing Studio', href: '/solutions/ai-marketing-studio' },
    { label: 'Inventory & Multi-Store', href: '/solutions/inventory-management' },
    { label: 'Invoicing & Billing', href: '/solutions/invoicing' },
    { label: 'Walk-In Queue & SMS', href: '/solutions/customer-queue-management' },
    { label: 'All 22 Solutions →', href: '/solutions' },
  ],
  Industries: industryLandings.map((l) => ({ label: l.industryName, href: l.path })),
  Company: [
    { label: 'About ZYVO', href: '/about' },
    { label: 'Partner Programs', href: '/partnerships' },
    { label: 'Development Services', href: '/development-services' },
    { label: 'Book a Live Demo', href: '/demo' },
    { label: 'Business Blog', href: '/blog' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'FAQ', href: '/faq' },
  ],
  Services: [
    { label: 'Custom Websites', href: '/custom-website-development' },
    { label: 'Custom Software', href: '/custom-software-development' },
    { label: 'Maintenance Plans', href: '/website-maintenance-services' },
    { label: 'View Portfolio', href: '/development-services#portfolio' },
  ],
};

const legalLinks = [
  { label: 'Privacy Policy', labelFr: 'Confidentialité', href: '/privacy-policy' },
  { label: 'Terms of Service', labelFr: 'Conditions d\'utilisation', href: '/terms-of-service' },
  { label: 'Refund Policy', labelFr: 'Remboursement', href: '/refund-policy' },
  { label: 'Cookie Policy', labelFr: 'Cookies', href: '/cookie-policy' },
];

const Footer = () => {
  const { isDefaultMarket, market } = useMarket();
  const NavLink = isDefaultMarket ? Link : LocalizedLink;

  const footerLinks: Record<string, { label: string; href: string }[]> = isDefaultMarket
    ? usFooterLinks
    : {
        Produit: [
          { label: 'Fonctionnalités', href: '/features' },
          { label: 'Tarifs', href: '/pricing' },
          { label: 'Outils Gratuits (TVA, Paie, Facture)', href: '/outils' },
          { label: 'ZYVO Marketplace', href: 'https://marketplace.zyvoerp.com' },
          { label: 'Documentation API REST', href: 'https://app.zyvoerp.com/documentation/developers' },
          { label: 'FAQ', href: '/faq' },
        ],
        Solutions: [
          { label: 'Caisse POS Cloud', href: '/solutions/point-of-sale' },
          { label: 'POS Restaurant & KDS', href: '/solutions/restaurant-pos' },
          { label: 'Hub WhatsApp Business', href: '/solutions/whatsapp-business-hub' },
          { label: 'Studio Marketing IA', href: '/solutions/ai-marketing-studio' },
          { label: 'Stock Multi-Boutiques', href: '/solutions/inventory-management' },
          { label: 'Facturation & TVA', href: '/solutions/invoicing' },
          { label: 'Les 22 Solutions →', href: '/solutions' },
        ],
        Secteurs: [
          ...(market.navigation[1]?.submenu?.slice(0, 5) ?? []),
          { label: 'Tous les secteurs & villes →', href: '/industries' },
        ],
        Entreprise: [
          { label: 'À propos', href: '/about' },
          { label: 'Partenariats', href: '/partnerships' },
          { label: 'Services web & logiciel', href: '/services' },
          { label: 'Demander une démo', href: '/demo' },
          { label: 'Blog PME', href: '/blog' },
          { label: 'Contact', href: '/contact' },
        ],
        Services: [
          { label: 'Sites web sur mesure', href: '/services/custom-website-development' },
          { label: 'Logiciels métier', href: '/services/custom-software-development' },
          { label: 'Maintenance', href: '/services/website-maintenance-services' },
          { label: 'Voir le portfolio', href: '/services#portfolio' },
        ],
      };

  const contactInfo = isDefaultMarket
    ? [
        { icon: <Mail className="w-4 h-4" />, text: 'commercial@zyvoerp.com', href: 'mailto:commercial@zyvoerp.com' },
        { icon: <Phone className="w-4 h-4" />, text: '+1 (973) 524-9725', href: 'tel:+19735249725' },
        {
          icon: <MapPin className="w-4 h-4" />,
          text: '358 Hutchinson Ave, Columbus, OH',
          href: 'https://www.google.com/maps/place/358+Hutchinson+Ave,+Columbus,+OH+43235',
        },
      ]
    : [
        { icon: <Mail className="w-4 h-4" />, text: market.contact.email, href: `mailto:${market.contact.email}` },
        { icon: <Phone className="w-4 h-4" />, text: market.contact.phone, href: `tel:${market.contact.phone.replace(/\s/g, '')}` },
        ...(market.contact.whatsapp
          ? [
              {
                icon: <MessageCircle className="w-4 h-4" />,
                text: 'WhatsApp Commercial',
                href: `https://wa.me/${market.contact.whatsapp.replace(/\D/g, '')}`,
              },
            ]
          : []),
        {
          icon: <MapPin className="w-4 h-4" />,
          text: `${market.contact.address.city}, ${market.countryNameLocal}`,
          href: `${market.routePrefix}/contact`,
        },
      ];

  const tagline = isDefaultMarket ? TRUST_MESSAGE : market.footerTagline;
  const rightsLabel = isDefaultMarket
    ? `© ${new Date().getFullYear()} ZYVO Technologies, Inc. All rights reserved.`
    : `© ${new Date().getFullYear()} ZYVO — ${market.countryNameLocal}. Tous droits réservés.`;

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid lg:grid-cols-12 gap-10 mb-12">
          <div className="lg:col-span-3">
            <NavLink href="/" className="flex items-center space-x-3 mb-6">
              <ZyvoLogo size={40} className="rounded-lg" />
              <span className="text-2xl font-bold">
                ZYVO {!isDefaultMarket && market.flag}
              </span>
            </NavLink>

            <p className="text-gray-400 mb-6 text-sm leading-relaxed">{tagline}</p>

            <div className="space-y-3">
              {contactInfo.map((info, index) =>
                info.href.startsWith('/') ? (
                  <Link
                    key={index}
                    href={info.href}
                    className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {info.icon}
                    <span>{info.text}</span>
                  </Link>
                ) : (
                  <a
                    key={index}
                    href={info.href}
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {info.icon}
                    <span>{info.text}</span>
                  </a>
                )
              )}
            </div>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="font-semibold text-base mb-4">{category}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.href + link.label}>
                      {link.href.startsWith('http') ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-gray-400 hover:text-white transition-colors text-sm"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <NavLink href={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                          {link.label}
                        </NavLink>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-800 my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">{rightsLabel}</div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-gray-400 hover:text-white text-sm transition-colors">
                {isDefaultMarket ? link.label : link.labelFr}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-brand-primary flex items-center justify-center text-white shadow-lg hover:bg-brand-primary-hover transition-all z-40"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
};

export default Footer;
