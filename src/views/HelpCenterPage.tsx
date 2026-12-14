import Link from 'next/link';
import { HelpCircle, BookOpen, MessageCircle, FileText, Code2, ExternalLink } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import JsonLd from '../components/JsonLd';
import { getBreadcrumbSchema, getFAQSchema } from '../data/structured-data';
import { SITE_URL } from '../data/site';

export const helpCenterFaqs = [
  {
    question: 'How do I get started with ZYVO ERP?',
    answer:
      'Start a free 7-day trial directly at app.zyvoerp.com or click Start Free Trial on zyvoerp.com. Enter your business details and currency, enable Simple or Advanced Workspace Mode, and access all core modules within minutes.',
  },
  {
    question: 'Where can I find ZYVO user documentation and REST API guides?',
    answer:
      'Complete module guides are published at https://app.zyvoerp.com/documentation, and 18 technical REST API & Webhook specifications (Site API, Multi-Company Consolidation API, Accounting API, and Partner Webhooks) are publicly available at https://app.zyvoerp.com/documentation/developers.',
  },
  {
    question: 'What payment methods and currencies does ZYVO support?',
    answer:
      'In the United States, we accept major credit/debit cards (Visa, Mastercard, American Express) and ACH transfers in USD. In Guinea (GNF), Senegal (FCFA), and Côte d\'Ivoire (FCFA), ZYVO natively supports Orange Money, Wave, MTN Mobile Money, Moov Money, and local bank transfers.',
  },
  {
    question: 'Can I import products, customers, and inventory from my previous system?',
    answer:
      'Yes. ZYVO supports bulk CSV/Excel imports for product catalogs, variants, barcodes, suppliers, and customer lists, plus one-click product imports from CJdropshipping and AliExpress.',
  },
  {
    question: 'How does WhatsApp Business Hub & AI Automation work?',
    answer:
      'Connect your official WhatsApp Business Cloud API number or QR session inside ZYVO to unlock a multi-agent shared inbox, group and broadcast campaigns, DeepSeek AI auto-replies, and conversion analytics.',
  },
  {
    question: 'How do I contact ZYVO technical support?',
    answer:
      'Email support@zyvoerp.com or call +1 (973) 524-9725 in the US (or our local Conakry, Dakar, and Abidjan WhatsApp desks). Growth and Business plan subscribers receive priority onboarding and SLA response times.',
  },
];

const resources = [
  {
    icon: BookOpen,
    title: 'User Documentation',
    description: 'Step-by-step guides for POS, WhatsApp Hub, Inventory, Billing & HR',
    href: 'https://app.zyvoerp.com/documentation',
    external: true,
  },
  {
    icon: Code2,
    title: 'Developer & REST API Hub',
    description: '18 public guides for Site API, Multi-Company API & HMAC Webhooks',
    href: 'https://app.zyvoerp.com/documentation/developers',
    external: true,
  },
  {
    icon: MessageCircle,
    title: 'Contact Support',
    description: 'Reach our support & onboarding specialists',
    href: '/contact',
    external: false,
  },
  {
    icon: FileText,
    title: 'Business Blog & Guides',
    description: 'Operational playbooks, POS tips, and growth tutorials',
    href: '/blog',
    external: false,
  },
  {
    icon: HelpCircle,
    title: 'Security & Architecture',
    description: 'Encryption, role-based permissions, backups & compliance',
    href: '/security',
    external: false,
  },
];

export default function HelpCenterPage() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', url: SITE_URL },
            { name: 'Help Center', url: `${SITE_URL}/help-center` },
          ]),
          getFAQSchema(helpCenterFaqs),
        ]}
      />
      <Breadcrumbs items={[{ label: 'Help Center' }]} />
      <section className="py-16 lg:py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              How can we help your team?
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Browse official ZYVO ERP documentation, explore our 18-guide Developer REST API Hub, or connect directly with our support engineers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16 max-w-6xl mx-auto">
            {resources.map((resource) => {
              const cardContent = (
                <>
                  <div className="w-12 h-12 rounded-lg bg-brand-primary-light dark:bg-brand-primary/20 flex items-center justify-center mx-auto mb-4">
                    <resource.icon className="w-6 h-6 text-brand-primary dark:text-brand-accent" />
                  </div>
                  <h2 className="font-semibold text-gray-900 dark:text-white mb-2 inline-flex items-center justify-center gap-1.5">
                    {resource.title}
                    {resource.external && <ExternalLink className="w-3.5 h-3.5 text-gray-400" />}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{resource.description}</p>
                </>
              );

              return resource.external ? (
                <a
                  key={resource.title}
                  href={resource.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand-primary/40 dark:hover:border-brand-accent/40 transition-all text-center flex flex-col"
                >
                  {cardContent}
                </a>
              ) : (
                <Link
                  key={resource.title}
                  href={resource.href}
                  className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand-primary/40 dark:hover:border-brand-accent/40 transition-all text-center flex flex-col"
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>

          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {helpCenterFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700"
                >
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-medium text-gray-900 dark:text-white">
                    {faq.question}
                  </summary>
                  <div className="px-6 pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
