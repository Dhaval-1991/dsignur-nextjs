import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { solutions, getSolution } from '@/data/solutions';
import { services } from '@/data/services';
import { projects } from '@/data/projects';
import { process } from '@/data/studio';
import { CtaBand } from '@/components/site/CtaBand';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const solution = getSolution(params.slug);
  if (!solution) return {};
  return {
    title: solution.title,
    description: solution.description,
  };
}

export default function SolutionDetailPage({ params }: { params: { slug: string } }) {
  const solution = getSolution(params.slug);
  if (!solution) notFound();

  const recommendedServices = services.filter((s) =>
    solution.services.includes(s.slug),
  );
  const relatedProjects = projects.filter((p) =>
    solution.relatedProjectSlugs.includes(p.slug),
  );

  return (
    <section className="bg-background pt-24 md:pt-28">
      <div className="container-sitee px-6 lg:px-10">
        {/* Hero */}
        <div className="mb-16 md:mb-24">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="label-mono-sm text-muted">{solution.index}</span>
            <span className="h-px w-8 bg-muted" />
            <span className="label-mono-sm text-muted">Solution</span>
          </div>
          <h1 className="text-display-sm font-medium tracking-tight text-balance pacifico-font title-accent-bg">
            {solution.title}
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-ink/70">
            {solution.description}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="start with the right idea" />
            <MicroAnimation type="line" />
          </div>
        </div>

        {/* Problem */}
        <div className="mb-16 md:mb-24">
          <p className="label-mono-sm text-muted mb-4">The problem</p>
          <p className="text-heading-md font-medium tracking-tight max-w-[1300px] pacifico-font text-ink/80">
            {solution.problem}
          </p>
        </div>

        {/* Recommended services */}
        <div className="mb-16 md:mb-24">
          <p className="label-mono-sm text-muted mb-4">Recommended services</p>
          <div className="space-y-3">
            {recommendedServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex items-center justify-between border-b border-ink/10 pb-4"
              >
                <div className="flex items-baseline gap-6">
                  <span className="label-mono-sm text-muted">{service.index}</span>
                  <span className="font-sans text-heading-sm font-medium tracking-tight transition-colors group-hover:text-primary">
                    {service.title}
                  </span>
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-muted transition-all group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="mb-16 md:mb-24">
          <p className="label-mono-sm text-muted mb-4">Process</p>
          <h2 className="font-sans text-display-sm font-medium tracking-tight mb-10 pacifico-font title-accent-bg">
            How we get there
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

        {/* Deliverables */}
        <div className="mb-16 md:mb-24">
          <p className="label-mono-sm text-muted mb-4">Deliverables</p>
          <div className="flex flex-wrap gap-3">
            {solution.deliverables.map((d) => (
              <span
                key={d}
                className="label-mono rounded-full border border-ink px-4 py-2"
              >
                {d}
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
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.cover.src}
                      alt={project.cover.alt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-studio group-hover:scale-105"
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
      </div>

      <CtaBand />
    </section>
  );
}
