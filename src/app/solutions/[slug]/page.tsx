import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import SolutionPage from '@/views/SolutionPage';
import JsonLd from '@/components/JsonLd';
import { getSolutionBySlug, solutions } from '@/data/solutions';
import { getBreadcrumbSchema, getFAQSchema } from '@/data/structured-data';
import { getModuleHeroImage } from '@/data/module-images';
import { SITE_URL } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return {};
  return buildMetadata({
    title: solution.metaTitle,
    description: solution.metaDescription,
    keywords: solution.keywords,
    canonical: `/solutions/${solution.slug}`,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) notFound();

  const canonicalUrl = `${SITE_URL}/solutions/${solution.slug}`;
  const heroImageUrl = `${SITE_URL}${getModuleHeroImage(solution.slug)}`;

  const softwareModuleSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `ZYVO ${solution.shortTitle}`,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: solution.category,
    operatingSystem: 'Web, Windows, macOS, iOS, Android',
    url: canonicalUrl,
    image: heroImageUrl,
    screenshot: heroImageUrl,
    description: solution.metaDescription,
    featureList: solution.features,
    offers: {
      '@type': 'Offer',
      price: '20',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${SITE_URL}/pricing`,
      description: '7-day free trial included. Plans start at $20/month billed annually.',
    },
  };

  const schemas: Record<string, unknown>[] = [
    getBreadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'Solutions', url: `${SITE_URL}/solutions` },
      { name: solution.shortTitle, url: canonicalUrl },
    ]),
    softwareModuleSchema,
  ];

  if (solution.faqs.length > 0) {
    schemas.push(getFAQSchema(solution.faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <SolutionPage slug={slug} />
    </>
  );
}
