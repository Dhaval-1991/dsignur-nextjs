'use client';

import { useState } from 'react';
import { faqItems, faqCategories } from '@/data/faq';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { CtaBand } from '@/components/site/CtaBand';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export function FaqClient() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [search, setSearch] = useState('');

  const filtered = faqItems.filter((item) => {
    const matchesCategory =
      activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      search === '' ||
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="bg-background pt-24 md:pt-28">
      <div className="container-sitee px-6 lg:px-10">
        <div className="mb-16 md:mb-24">
          <h1 className="font-sans text-display-sm font-medium tracking-tight text-balance pacifico-font title-accent-bg">
            Questions, answered
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-ink/70">
            Everything you might want to know before reaching out. If your
            question is not here, write to us.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="straight answers" />
            <MicroAnimation type="dot" />
          </div>
        </div>

        <div className="mb-8">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="w-full max-w-md border-b border-ink bg-transparent pb-3 text-body-lg placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors"
          />
        </div>

        <div className="mb-12 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory('All')}
            className={`label-mono-sm rounded-full border px-4 py-2 transition-colors ${
              activeCategory === 'All'
                ? 'bg-ink text-background border-ink'
                : 'border-ink/20 text-muted hover:border-ink hover:text-ink'
            }`}
          >
            All
          </button>
          {faqCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`label-mono-sm rounded-full border px-4 py-2 transition-colors ${
                activeCategory === cat
                  ? 'bg-ink text-background border-ink'
                  : 'border-ink/20 text-muted hover:border-ink hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <Accordion type="single" collapsible className="mb-22 md:mb-30">
            {filtered.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left text-heading-sm font-medium tracking-tight hover:text-primary">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-body-lg text-ink/70">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <p className="mb-22 text-body-lg text-muted md:mb-30">
            No questions match your search.
          </p>
        )}
      </div>

      <CtaBand />
    </section>
  );
}
