import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { blogPosts } from '@/data/blog';
import { CtaBand } from '@/components/site/CtaBand';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export const metadata = {
  title: 'Blog',
  description: 'Notes on design, brand, motion, and the studio model from DSIGNUR.',
};

export default function BlogPage() {
  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <section className="bg-background pt-24 md:pt-28">
      <div className="container-siteee px-6 lg:px-10">
        <div className="mb-16 md:mb-24">
          <h1 className="font-sans text-display-sm font-medium tracking-tight text-balance pacifico-font title-accent-bg">
            Notes from the studio
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-ink/70">
            Thinking on design, brand systems, motion, and the craft of running
            an independent creative agency.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="notes on making things matter" />
            <MicroAnimation type="arrow" />
          </div>
        </div>

        <div className="space-y-3">
          {sorted.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group grid grid-cols-1 gap-4 border-b border-ink/10 py-6 md:grid-cols-12 md:gap-8 md:py-8"
            >
              <div className="md:col-span-2">
                <span className="label-mono-sm text-muted">{post.category}</span>
              </div>
              <div className="md:col-span-7">
                <h2 className="font-sans text-heading-sm font-medium tracking-tight transition-colors group-hover:text-primary md:text-heading-md">
                  {post.title}
                </h2>
                <p className="mt-2 text-body-sm text-ink/70 max-w-lg">
                  {post.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-between md:col-span-3 md:justify-end">
                <div className="flex items-center gap-4">
                  <span className="label-mono-sm text-muted">
                    {new Date(post.date).toLocaleDateString('en-GB', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="label-mono-sm text-muted">{post.readTime}</span>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-muted transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>

      <CtaBand />
    </section>
  );
}
