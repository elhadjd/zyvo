import type { Metadata } from 'next';
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/data/site';
import { getMarketAlternates } from '@/lib/markets/registry';

export interface PageSeoInput {
  title: string;
  description?: string;
  keywords?: string | string[];
  canonical?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  noindex?: boolean;
  locale?: string;
}

export function buildPageTitle(title: string): string {
  return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
}

export function buildMetadata({
  title,
  description = SITE_DESCRIPTION,
  keywords,
  canonical,
  ogType = 'website',
  ogImage,
  noindex = false,
  locale = 'en_US',
}: PageSeoInput): Metadata {
  const fullTitle = buildPageTitle(title);
  const canonicalUrl = canonical
    ? `${SITE_URL}${canonical === '/' ? '' : canonical}`
    : undefined;
  const resolvedOgImage = ogImage
    ? ogImage.startsWith('http')
      ? ogImage
      : `${SITE_URL}${ogImage}`
    : `${SITE_URL}/og-image.png`;

  return {
    title: { absolute: fullTitle },
    description,
    keywords,
    alternates:
      canonical && !noindex
        ? {
            canonical: canonicalUrl,
            languages: getMarketAlternates(canonical, 'us'),
          }
        : undefined,
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
        },
    openGraph: {
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      type: ogType,
      url: canonicalUrl,
      locale,
      images: [
        {
          url: resolvedOgImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [resolvedOgImage],
    },
  };
}
