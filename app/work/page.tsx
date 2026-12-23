import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export const metadata = {
  title: 'Work',
  description: 'Selected projects from DSIGNUR across brand, web, and product.',
};

export default function WorkPage() {
  return (
    <section className="bg-background pt-28 pb-22 md:pt-36 md:pb-30">
      <div className="container-siteee px-6 lg:px-10">
        <div className="mb-16 md:mb-24">
          <h1 className="font-sans text-display-md font-medium tracking-tight text-balance pacifico-font title-accent-bg">
            Selected projects
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-ink/70">
            A cross-section of recent work across brand identity, web, and product.
            Each project starts with the business, not the canvas.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="selected with intent" />
            <MicroAnimation type="arrow" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {projects.map((project, i) => (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className={`group ${i % 2 === 1 ? 'md:mt-20' : ''}`}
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
                  <h2 className="font-sans text-heading-md font-medium tracking-tight md:text-heading-lg">
                    {project.title}
                  </h2>
                  <p className="text-body-sm text-muted mt-1">{project.client}</p>
                </div>
                <div className="text-right">
                  <p className="label-mono-sm text-muted">{project.category}</p>
                  <p className="label-mono-sm text-muted mt-1">{project.year}</p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-body-sm text-ink/70">
                {project.summary}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
