'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, CheckCircle, TrendingUp, Clock, Users, Sparkles } from 'lucide-react';
import { solutions } from '../data/solutions';

const SolutionsSection = () => {
  const categories = [...new Set(solutions.map((s) => s.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const stats = [
    { value: '22', label: 'Integrated ERP Modules', icon: <CheckCircle className="w-4 h-4" /> },
    { value: '7-day', label: 'Free Trial (No Card)', icon: <TrendingUp className="w-4 h-4" /> },
    { value: 'Cloud', label: '& Offline POS Ready', icon: <Clock className="w-4 h-4" /> },
    { value: 'REST API', label: '& Multi-Company Sync', icon: <Users className="w-4 h-4" /> },
  ];

  const filteredSolutions =
    activeCategory === 'All' ? solutions : solutions.filter((s) => s.category === activeCategory);

  return (
    <section id="product" className="py-16 lg:py-32 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-brand-primary-light dark:bg-brand-primary/20 border border-brand-primary/20 dark:border-brand-primary/30 mb-4">
            <span className="text-sm font-medium text-brand-primary dark:text-brand-accent">ALL-IN-ONE CLOUD ERP</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Everything you need to run and scale your business
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            22 native modules sharing one real-time database—from checkout counter and WhatsApp inbox to warehouse, payroll, and multi-company consolidation.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-center mb-2">
                <div className="w-8 h-8 rounded-full bg-brand-primary-light dark:bg-brand-primary/20 flex items-center justify-center text-brand-primary dark:text-brand-accent">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveCategory('All')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              activeCategory === 'All'
                ? 'bg-brand-primary text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            All 22 Modules
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-brand-primary text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSolutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <Link
                key={solution.slug}
                href={`/solutions/${solution.slug}`}
                className="group p-6 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-brand-primary/40 dark:hover:border-brand-accent/40 transition-all hover:shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-4 gap-2">
                    <div className="w-12 h-12 rounded-lg bg-brand-primary-light dark:bg-brand-primary/20 flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                      <Icon className="w-6 h-6 text-brand-primary dark:text-brand-accent group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      {solution.isNew && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 rounded-full">
                          <Sparkles className="w-3 h-3" />
                          New
                        </span>
                      )}
                      <span className="text-xs font-medium px-2.5 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
                        {solution.category}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-brand-primary dark:group-hover:text-brand-accent transition-colors">
                    {solution.shortTitle}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{solution.description}</p>
                </div>
                <span className="inline-flex items-center text-sm font-medium text-brand-primary dark:text-brand-accent">
                  Explore module & screenshots
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center p-4 bg-brand-surface dark:bg-brand-primary/10 rounded-xl border border-brand-primary/20 dark:border-brand-primary/30 gap-4">
            <span className="text-sm text-gray-700 dark:text-gray-300">
              Switch between Simple and Advanced workspace modes anytime as your team grows.
            </span>
            <Link href="/solutions" className="text-brand-primary dark:text-brand-accent text-sm font-semibold hover:underline">
              Explore all 22 modules →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
