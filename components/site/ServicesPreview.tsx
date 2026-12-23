import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { serviceSummaries } from '@/data/services';

export function ServicesPreview() {
  return (
    <section className="bg-ink py-22 text-background md:py-30">
      <div className="container-site">
        <div className="mb-12 md:mb-16">
          <p className="label-mono-sm text-muted mb-4">03 — What we do</p>
          <h2 className="font-sans text-display-sm font-medium tracking-tight md:text-display-md title-accent-bg">
            Services built for work that lasts
          </h2>
        </div>

        <ul className="border-t border-background/20">
          {serviceSummaries.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services#${service.slug}`}
                className="group flex items-center justify-between border-b border-background/20 py-6 transition-colors hover:text-accent md:py-8"
              >
                <div className="flex items-baseline gap-6 md:gap-10">
                  <span className="label-mono-sm text-muted">{service.index}</span>
                  <div>
                    <h3 className="font-sans text-heading-md font-medium tracking-tight md:text-heading-lg">
                      {service.title}
                    </h3>
                    <p className="text-body-sm text-muted mt-1 max-w-md">
                      {service.tagline}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={24}
                  className="text-muted transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
