import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { Inter } from 'next/font/google';
import Providers from './providers';
import LayoutShell from '@/components/LayoutShell';
import { SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME, SITE_URL } from '@/data/site';
import { getOrganizationSchema, getWebSiteSchema } from '@/data/structured-data';
import JsonLd from '@/components/JsonLd';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Cloud ERP, POS, WhatsApp CRM & AI Marketing Platform`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: 'ZYVO Technologies, Inc.', url: SITE_URL }],
  manifest: '/manifest.webmanifest',
  openGraph: {
    siteName: SITE_NAME,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ZYVO ERP — Cloud Point of Sale, WhatsApp Business CRM, Inventory & Invoicing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const hdrs = await headers();
  const htmlLang = hdrs.get('x-zyvo-lang') || 'en';
  const activeMarket = hdrs.get('x-zyvo-market') || 'us';
  const isUsMarket = activeMarket === 'us';

  return (
    <html lang={htmlLang} suppressHydrationWarning>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="ZYVO ERP LLM Summary" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="ZYVO ERP Full LLM Documentation" />
        <link rel="alternate" type="application/json" href="/identity.json" title="ZYVO Brand Identity JSON" />
        <link
          rel="alternate"
          type="application/rss+xml"
          href={isUsMarket ? '/blog/rss.xml' : `/${activeMarket}/blog/rss.xml`}
          title={`ZYVO ERP Blog RSS (${activeMarket.toUpperCase()})`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=localStorage.theme==='dark'||(!('theme' in localStorage)&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);})();`,
          }}
        />
        {isUsMarket && <JsonLd data={[getOrganizationSchema(), getWebSiteSchema()]} />}
      </head>
      <body className={`${inter.className} antialiased`}>
        <Providers>
          <LayoutShell>{children}</LayoutShell>
        </Providers>
      </body>
    </html>
  );
}
