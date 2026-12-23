'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { services } from '@/data/services';
import { solutions } from '@/data/solutions';
import { projects } from '@/data/projects';
import { blogPosts } from '@/data/blog';
import { faqItems } from '@/data/faq';
import { ArrowUpRight, Search } from 'lucide-react';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

type Result = {
  title: string;
  href: string;
  category: string;
  excerpt: string;
};

export default function SearchPage() {
  const [query, setQuery] = useState('');

  const results = useMemo<Result[]>(() => {
    if (query.trim().length < 2) return [];

    const q = query.toLowerCase();
    const results: Result[] = [];

    services.forEach((s) => {
      if (s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)) {
        results.push({
          title: s.title,
          href: `/services/${s.slug}`,
          category: 'Service',
          excerpt: s.description,
        });
      }
    });

    solutions.forEach((s) => {
      if (s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)) {
        results.push({
          title: s.title,
          href: `/solutions/${s.slug}`,
          category: 'Solution',
          excerpt: s.description,
        });
      }
    });

    projects.forEach((p) => {
      if (p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)) {
        results.push({
          title: p.title,
          href: `/work/${p.slug}`,
          category: 'Project',
          excerpt: p.summary,
        });
      }
    });

    blogPosts.forEach((p) => {
      if (p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)) {
        results.push({
          title: p.title,
          href: `/blog/${p.slug}`,
          category: 'Article',
          excerpt: p.excerpt,
        });
      }
    });

    faqItems.forEach((item, i) => {
      if (item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)) {
        results.push({
          title: item.question,
          href: '/faq',
          category: 'FAQ',
          excerpt: item.answer,
        });
      }
    });

    return results;
  }, [query]);

  return (
    <section className="bg-background pt-24 md:pt-28">
      <div className="container-sitee px-6 lg:px-10">
        <div className="mb-16 md:mb-24">
          <p className="label-mono-sm text-muted mb-6">Search</p>
          <h1 className="font-sans text-display-sm font-medium tracking-tight text-balance pacifico-font title-accent-bg">
            Find what you need
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="find what matters" />
            <MicroAnimation type="arrow" />
          </div>
        </div>

        <div className="relative mb-12">
          <Search
            size={20}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, solutions, projects, articles..."
            className="w-full border-b border-ink bg-transparent pb-3 pl-8 text-body-lg placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors"
            autoFocus
          />
        </div>

        {query.trim().length >= 2 && (
          <div>
            {results.length > 0 ? (
              <>
                <p className="label-mono-sm text-muted mb-6">
                  {results.length} result{results.length !== 1 ? 's' : ''}
                </p>
                <div className="space-y-3">
                  {results.map((result, i) => (
                    <Link
                      key={i}
                      href={result.href}
                      className="group flex items-start justify-between border-b border-ink/10 py-6"
                    >
                      <div className="flex-1">
                        <span className="label-mono-sm text-primary mb-2 block">
                          {result.category}
                        </span>
                        <h2 className="font-sans text-heading-sm font-medium tracking-tight transition-colors group-hover:text-primary">
                          {result.title}
                        </h2>
                        <p className="mt-2 text-body-sm text-ink/70 max-w-lg">
                          {result.excerpt}
                        </p>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="text-muted transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <p className="text-body-lg text-muted">
                No results for &ldquo;{query}&rdquo;. Try a different term.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
