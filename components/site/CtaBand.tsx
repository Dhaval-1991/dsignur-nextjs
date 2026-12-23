import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type CtaBandProps = {
  title?: string;
  label?: string;
  href?: string;
  className?: string;
};

export function CtaBand({
  title = 'Let us make something considered.',
  label = 'Start a project',
  href = '/contact',
  className,
}: CtaBandProps) {
  return (
    <section className={cn('bg-background py-22 md:py-30', className)}>
      <div className="container-sitee px-6 lg:px-10">
        <Link
          href={href}
          className="group flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between"
        >
          <h2 className="font-sans text-display-sm font-medium tracking-tight text-balance md:text-display-md pacifico-font title-accent-bg">
            {title}
          </h2>
          <div className="flex items-center gap-3 rounded-full border border-ink px-6 py-3 transition-colors group-hover:bg-ink group-hover:text-background">
            <span className="label-mono whitespace-pre">{label}</span>
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
        </Link>
      </div>
    </section>
  );
}
