import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects, getProject } from '@/data/projects';
import { CtaBand } from '@/components/site/CtaBand';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <article className="bg-background pt-24 md:pt-28">
      <div className="container-sitee px-6 lg:px-10">
        <Link
          href="/work"
          className="label-mono group mb-12 flex items-center gap-2 text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
          Back to work
        </Link>

        <header className="mb-16 md:mb-24">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="label-mono-sm text-muted">{project.index}</span>
            <span className="h-px w-8 bg-muted" />
            <span className="label-mono-sm text-muted">{project.category}</span>
            <span className="label-mono-sm text-muted">— {project.year}</span>
          </div>
          <h1 className="font-sans text-display-sm font-medium tracking-tight text-balance pacifico-font title-accent-bg">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-ink/70">
            {project.summary}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="made to be remembered" />
            <MicroAnimation type="asterisk" />
          </div>
        </header>
        
        <div className='grid grid-cols-10 gap-6 md:gap-12'>

            <div className="relative col-span-12 lg:col-span-6 aspect-[16/9] overflow-hidden rounded-sm bg-secondary mb-16 md:mb-24">
              <Image
                src={project.cover.src}
                alt={project.cover.alt}
                fill
                sizes="100vw"
                priority
                className="object-cover"
              />
            </div>

             <div className="grid col-span-12 lg:col-span-4 grid-cols-1 gap-0">
              <div>
                <p className="label-mono-sm text-black mb-4">Client</p>
                <p className="text-[18px] md:text-[22px] lg:text-[26px]">{project.client}</p>
              </div>
              <div>
                <p className="label-mono-sm text-black mb-4">Services</p>
                <ul className="space-y-1">
                  {project.services.map((s) => (
                    <li key={s} className="text-[18px] md:text-[22px] lg:text-[26px]">{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label-mono-sm text-black mb-4">Year</p>
                <p className="text-[18px] md:text-[22px] lg:text-[26px]" >{project.year}</p>
              </div>
            </div>

        </div>

       

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16 mb-16 md:mb-24">
          <div className="md:col-span-4">
            <h2 className="font-sans text-heading-md font-medium tracking-tight title-accent-bg">
              The challenge
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-[18px] md:text-[22px] lg:text-[26px] text-ink/80">{project.challenge}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16 mb-16 md:mb-24">
          <div className="md:col-span-4">
            <h2 className="font-sans text-heading-md font-medium tracking-tight title-accent-bg">
              The approach
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-[18px] md:text-[22px] lg:text-[26px] text-ink/80">{project.approach}</p>
          </div>
        </div>

        <div className=" mb-16 md:mb-24 grid md:grid-cols-3 gap-6">
          {project.gallery.map((image, i) => (
            <div
              key={i}
              className={`relative aspect-[16/10] overflow-hidden rounded-sm bg-secondary`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 80vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16 mb-16 md:mb-24">
          <div className="md:col-span-4">
            <h2 className="font-sans text-heading-md font-medium tracking-tight title-accent-bg">
              The outcome
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-body-lg text-ink/80">{project.outcome}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 border-t border-ink/10 pt-12 mb-16 md:mb-24">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-sans text-display-sm font-medium tracking-tight md:text-display-md">
                {metric.value}
              </p>
              <p className="label-mono-sm text-muted mt-2">{metric.label}</p>
            </div>
          ))}
        </div>

        {project.testimonial && (
          <blockquote className="mb-16 md:mb-24">
            <p className="font-sans text-heading-lg font-medium tracking-tight text-balance md:text-display-sm">
              &ldquo;{project.testimonial.quote}&rdquo;
            </p>
            <footer className="mt-6 flex items-center gap-3">
              <span className="label-mono">{project.testimonial.author}</span>
              <span className="h-px w-8 bg-muted" />
              <span className="label-mono text-muted">{project.testimonial.role}</span>
            </footer>
          </blockquote>
        )}

        <div className="border-t border-ink/10 pt-12">
          <p className="label-mono-sm text-muted mb-6">Next project</p>
          <NextProject currentIndex={projects.findIndex((p) => p.slug === project.slug)} />
        </div>
      </div>

      <CtaBand />
    </article>
  );
}

function NextProject({ currentIndex }: { currentIndex: number }) {
  const projects = [
    { slug: 'meridian-finance', title: 'Meridian' },
    { slug: 'field-notes', title: 'Field Notes' },
    { slug: 'atlas-collective', title: 'Atlas Collective' },
    { slug: 'harbor-health', title: 'Harbor' },
    { slug: 'northwind-roastery', title: 'Northwind' },
    { slug: 'verdant-architecture', title: 'Verdant' },
  ];
  const next = projects[(currentIndex + 1) % projects.length];
  return (
    <Link
      href={`/work/${next.slug}`}
      className="group flex items-center justify-between"
    >
      <span className="font-sans text-heading-md font-medium tracking-tight transition-colors group-hover:text-primary md:text-heading-lg">
        {next.title}
      </span>
      <ArrowUpRight
        size={28}
        className="text-muted transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary"
      />
    </Link>
  );
}
