import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/services';
import { process } from '@/data/studio';
import { CtaBand } from '@/components/site/CtaBand';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export const metadata = {
  title: 'Services',
  description: 'Brand identity, web design, development, motion, and strategy from DSIGNUR.',
};

export default function ServicesPage() {
  return (
    <section className="bg-background pt-24 md:pt-28">
      <div className="container-sitee px-6 lg:px-10">
        <div className="mb-16 md:mb-24">
          <h1 className="font-sans text-display-sm font-medium tracking-tight text-balance pacifico-font title-accent-bg">
            What we do, and how we do it
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-ink/70">
            Five disciplines, one team. We bring the full stack to every engagement,
            and we are honest about where each one starts and ends.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="built around your brand" />
            <MicroAnimation type="line" />
          </div>
        </div>

        <div className="space-y-22 md:space-y-30">
          {services.map((service) => (
            <div
              key={service.slug}
              id={service.slug}
              className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12"
            >
              <div className="md:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-secondary">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-7">
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="label-mono-sm text-muted">{service.index}</span>
                  <span className="h-px w-8 bg-muted" />
                  <span className="label-mono-sm text-muted">Service</span>
                </div>
                <h2 className="font-sans font-medium tracking-tight text-display-sm pacifico-font title-accent-bg">
                  {service.title}
                </h2>
                <p className="mt-4 text-body-lg text-ink/70 max-w-lg">
                  {service.description}
                </p>

                <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <p className="label-mono-sm text-muted mb-4">Capabilities</p>
                    <ul className="space-y-2">
                      {service.capabilities.map((c) => (
                        <li key={c} className="text-body-sm flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-primary" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="label-mono-sm text-muted mb-4">Deliverables</p>
                    <ul className="space-y-2">
                      {service.deliverables.map((d) => (
                        <li key={d} className="text-body-sm flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-accent" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-22 md:mt-30">
          <div className="mb-12 md:mb-16">
            <p className="label-mono-sm text-muted mb-4">Process</p>
            <h2 className="font-sans text-display-sm font-medium tracking-tight md:text-display-md pacifico-font title-accent-bg">
              How we work
            </h2>
          </div>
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

        <div className="mt-16 flex flex-wrap gap-3 md:mt-20">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services#${s.slug}`}
              className="label-mono flex items-center gap-1.5 rounded-full border border-ink px-4 py-2 transition-colors hover:bg-ink hover:text-background"
            >
              {s.title}
              <ArrowUpRight size={12} />
            </Link>
          ))}
        </div>
      </div>

      <CtaBand />
    </section>
  );
}
