import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/services';
import { projects } from '@/data/projects';
import { process } from '@/data/studio';
import { CtaBand } from '@/components/site/CtaBand';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const currentIndex = services.findIndex((s) => s.slug === params.slug);
  const nextService = services[(currentIndex + 1) % services.length];
  const relatedProjects = projects.filter((p) => p.services.includes(service.title)).slice(0, 2);

  return (
    <section className="bg-background pt-24 md:pt-28">
      <div className="container-sitee px-6 lg:px-10">
        {/* Hero */}
        <div className="mb-16 md:mb-24">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="label-mono-sm text-muted">{service.index}</span>
            <span className="h-px w-8 bg-muted" />
            <span className="label-mono-sm text-muted">Service</span>
          </div>
          <h1 className="text-display-sm font-medium tracking-tight text-balance pacifico-font title-accent-bg">
            {service.title}
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-ink/70">
            {service.description}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="details make the difference" />
            <MicroAnimation type="bracket" />
          </div>
        </div>

        {/* Hero image */}
        <div className="mb-16 md:mb-24">

          <div className='grid grid-cols-10 gap-6 md:gap-12'>
            <div className="relative  col-span-12 lg:col-span-6 aspect-[16/9] overflow-hidden rounded-sm bg-secondary">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>

            {/* Proposition + Deliverables */}
            <div className="mb-16 grid col-span-12 lg:col-span-4 gap-12 md:mb-24">
              <div className="">
                <p className="label-mono-sm text-muted mb-4">Proposition</p>
                <h2 className="pacifico-font text-heading-md font-medium tracking-tight title-accent-bg">
                  {service.tagline}
                </h2>
              </div>
              <div className="">
                <p className="label-mono-sm text-muted mb-4">Deliverables</p>
                <ul className="space-y-2">
                  {service.deliverables.map((d) => (
                    <li key={d} className="text-body-lg flex items-center gap-3">
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* Process */}
        <div className="mb-16 md:mb-24">
          <p className="label-mono-sm text-muted mb-4">Process</p>
          <h2 className="font-sans text-display-sm font-medium tracking-tight mb-10 pacifico-font title-accent-bg">
            How we work
          </h2>
          <ol className="grid grid-cols-1 gap-8 md:grid-cols-5 md:gap-6">
            {process.map((step) => (
              <li key={step.index} className="flex flex-col gap-3">
                <span className="label-mono-sm text-primary">{step.index}</span>
                <h3 className="font-sans text-heading-sm font-medium tracking-tight">
                  {step.title}
                </h3>
                <p className="text-body-sm text-ink/70">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Capabilities */}
        <div className="mb-16 md:mb-24">
          <p className="label-mono-sm text-muted mb-4">Capabilities</p>
          <div className="flex flex-wrap gap-3">
            {service.capabilities.map((c) => (
              <span
                key={c}
                className="label-mono rounded-full border border-ink px-4 py-2"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Related projects */}
        {relatedProjects.length > 0 && (
          <div className="mb-16 md:mb-24">
            <p className="label-mono-sm text-muted mb-4">Related projects</p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/work/${project.slug}`}
                  className="group"
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-secondary">
                    <Image
                      src={project.cover.src}
                      alt={project.cover.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-studio group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between">
                    <h3 className="font-sans text-heading-sm font-medium tracking-tight">
                      {project.title}
                    </h3>
                    <span className="label-mono-sm text-muted">{project.year}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Next service */}
        <div className="mb-16 border-t border-ink/10 pt-12 md:mb-24">
          <p className="label-mono-sm text-muted mb-4">Next service</p>
          <Link
            href={`/services/${nextService.slug}`}
            className="group flex items-center justify-between"
          >
            <span className="font-sans text-heading-lg font-medium tracking-tight transition-colors group-hover:text-primary">
              {nextService.title}
            </span>
            <ArrowUpRight
              size={32}
              className="text-muted transition-all group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>

      <CtaBand />
    </section>
  );
}
