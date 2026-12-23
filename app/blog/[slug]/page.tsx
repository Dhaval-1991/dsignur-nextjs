import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { blogPosts, getPost } from '@/data/blog';
import { CtaBand } from '@/components/site/CtaBand';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2);

  return (
    <section className="bg-background pt-24 md:pt-28">
      <article className="container-siteee max-w-[1400px] px-6 lg:px-10">
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-6">
            <span className="label-mono-sm text-muted">{post.category}</span>
            <span className="h-px w-8 bg-muted" />
            <span className="label-mono-sm text-muted">
              {new Date(post.date).toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })}
            </span>
            <span className="label-mono-sm text-muted">{post.readTime}</span>
          </div>
          <h1 className="pacifico-font text-display-sm font-medium tracking-tight text-balance md:text-display-md title-accent-bg">
            {post.title}
          </h1>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="a thought worth sharing" />
            <MicroAnimation type="bracket" />
          </div>
        </div>

        <div className="space-y-6">
          {post.content.map((paragraph, i) => (
            <p key={i} className="text-body-lg text-ink/80 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        {related.length > 0 && (
          <div className="mt-16 border-t border-ink/10 pt-12">
            <p className="label-mono-sm text-muted mb-6">Related articles</p>
            <div className="space-y-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group flex items-center justify-between"
                >
                  <span className="font-sans text-heading-sm font-medium tracking-tight transition-colors group-hover:text-primary">
                    {r.title}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-muted transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <div className="mt-22 md:mt-30">
        <CtaBand />
      </div>
    </section>
  );
}
