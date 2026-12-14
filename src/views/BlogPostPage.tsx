'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductScreenshot from '../components/modules/ProductScreenshot';
import { getBlogPostBySlug } from '../data/blog';

interface Props {
  slug: string;
}

export default function BlogPostPage({ slug }: Props) {
  const post = getBlogPostBySlug(slug);
  if (!post) return null;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'Blog', href: '/blog' },
          { label: post.title },
        ]}
      />
      <article className="py-16 lg:py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-medium px-3 py-1 bg-brand-primary-light dark:bg-brand-primary/20 text-brand-primary dark:text-brand-accent rounded-full">
                {post.category}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">{post.readTime}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex items-center gap-4 mb-10 pb-6 border-b border-gray-200 dark:border-gray-700">
              <span className="text-gray-600 dark:text-gray-300 font-medium">By {post.author}</span>
              <span className="text-gray-400">·</span>
              <time dateTime={post.date} className="text-gray-500 dark:text-gray-400">
                {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </time>
            </div>

            <div className="mb-12">
              <ProductScreenshot
                src={post.heroImage}
                alt={post.heroImageAlt}
                variant="hero"
                priority
              />
            </div>

            <div className="prose prose-lg dark:prose-invert max-w-none">
              {post.content.map((paragraph, index) => (
                <p key={index} className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                  {paragraph}
                </p>
              ))}
            </div>

            {post.relatedModules && post.relatedModules.length > 0 && (
              <div className="mt-10 p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Explore Related ZYVO ERP Modules
                </h2>
                <div className="flex flex-wrap gap-3">
                  {post.relatedModules.map((mod) => (
                    <Link
                      key={mod.href}
                      href={mod.href}
                      className="inline-flex items-center px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-semibold text-brand-primary dark:text-brand-accent hover:border-brand-primary transition-colors"
                    >
                      {mod.label}
                      <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {post.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700"
                    >
                      <summary className="p-5 cursor-pointer font-semibold text-gray-900 dark:text-white">
                        {faq.question}
                      </summary>
                      <div className="px-5 pb-5 text-gray-600 dark:text-gray-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-12 p-8 bg-gradient-to-r from-brand-primary to-brand-primary-hover rounded-2xl text-white text-center">
              <h2 className="text-2xl font-bold mb-4">Ready to put these insights into action?</h2>
              <p className="text-white/80 mb-6">Start your 7-day free trial of ZYVO Cloud ERP—no credit card required.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/getting-started"
                  prefetch={false}
                  className="inline-flex items-center px-8 py-4 bg-white text-brand-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex items-center px-8 py-4 border-2 border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                >
                  Book a Live Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
