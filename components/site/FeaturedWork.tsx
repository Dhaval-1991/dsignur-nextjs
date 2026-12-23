import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { projectSummaries } from '@/data/projects';

export function FeaturedWork() {
  const featured = projectSummaries.slice(0, 4);

  return (
    <section className="bg-background py-22 md:py-30">
      <div className="container-sitee px-6 lg:px-10">
        <div className="mb-12 flex items-end justify-between md:mb-16">
          <div>
            <p className="label-mono-sm text-muted mb-4">02 — Selected work</p>
            <h2 className="font-sans text-display-sm font-medium tracking-tight md:text-display-md title-accent-bg">
              Recent projects
            </h2>
          </div>
          <Link
            href="/work"
            className="label-mono group hidden items-center gap-2 border-b border-ink pb-1 transition-colors hover:text-primary md:flex"
          >
            All projects
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 md:gap-y-16">
          {featured.map((project, i) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className={`group ${i % 2 === 1 ? 'md:mt-16' : ''}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-secondary">
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-studio group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/10" />
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-background opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <ArrowUpRight size={16} />
                </div>
              </div>
              <div className="mt-5 flex items-baseline justify-between">
                <div>
                  <h3 className="font-sans text-heading-sm font-medium tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-body-sm text-muted mt-1">{project.client}</p>
                </div>
                <div className="text-right">
                  <p className="label-mono-sm text-muted">{project.category}</p>
                  <p className="label-mono-sm text-muted mt-1">{project.year}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/work"
          className="label-mono group mt-12 flex items-center gap-2 border-b border-ink pb-1 transition-colors hover:text-primary md:hidden"
        >
          All projects
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </section>
  );
}
