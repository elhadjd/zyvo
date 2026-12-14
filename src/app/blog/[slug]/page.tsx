import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import BlogPostPage from '@/views/BlogPostPage';
import JsonLd from '@/components/JsonLd';
import { blogPosts, getBlogPostBySlug } from '@/data/blog';
import { getArticleSchema, getBreadcrumbSchema, getFAQSchema } from '@/data/structured-data';
import { SITE_URL } from '@/data/site';
import { buildMetadata } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  const base = buildMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    canonical: `/blog/${post.slug}`,
    ogType: 'article',
  });
  const imageUrl = `${SITE_URL}${post.heroImage}`;
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      section: post.category,
      images: [{ url: imageUrl, width: 1440, height: 900, alt: post.heroImageAlt }],
    },
    twitter: {
      ...base.twitter,
      images: [imageUrl],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const schemas: Record<string, unknown>[] = [
    getBreadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'Blog', url: `${SITE_URL}/blog` },
      { name: post.title, url: `${SITE_URL}/blog/${post.slug}` },
    ]),
    getArticleSchema({
      title: post.title,
      description: post.metaDescription,
      author: post.author,
      date: post.date,
      slug: post.slug,
      imageUrl: post.heroImage,
      category: post.category,
      keywords: post.keywords,
    }),
  ];

  if (post.faqs && post.faqs.length > 0) {
    schemas.push(getFAQSchema(post.faqs));
  }

  return (
    <>
      <JsonLd data={schemas} />
      <BlogPostPage slug={slug} />
    </>
  );
}
