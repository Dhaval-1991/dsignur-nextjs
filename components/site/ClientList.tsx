import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { clients } from '@/data/studio';

export function ClientList() {
  return (
    <section className="bg-background py-22 md:py-30">
      <div className="container-siteee px-6 lg:px-12">
        <div className="mb-12 md:mb-16">
          <p className="label-mono-sm text-muted mb-4">Trusted by</p>
          <h2 className="font-sans text-display-sm font-medium tracking-tight md:text-display-md title-accent-bg">
            Teams we work with
          </h2>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/10 pt-8 md:grid-cols-3 lg:grid-cols-5">
          {clients.map((client) => (
            <li
              key={client}
              className="font-sans text-heading-sm font-medium tracking-tight text-ink/40 transition-colors hover:text-ink"
            >
              {client}
            </li>
          ))}
        </ul>
        <Link
          href="/work"
          className="label-mono group mt-12 flex items-center gap-2 border-b border-ink pb-1 transition-colors hover:text-primary md:w-fit"
        >
          See the work
          <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </section>
  );
}
