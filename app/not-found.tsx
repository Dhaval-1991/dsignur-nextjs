import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center bg-background px-5 text-center">
      <div className="mb-8 flex items-center">
        <Image
          src="/my-logo-black.png"
          alt={siteConfig.name}
          width={140}
          height={36}
          className="h-auto w-auto"
          style={{ objectFit: 'contain' }}
        />
      </div>
      <p className="label-mono-sm text-muted mb-6">404 — Page not found</p>
      <h1 className="font-sans text-display-md font-medium tracking-tight md:text-display-lg">
        This page is <span className="text-primary">undecided</span>.
      </h1>
      <div className="mt-4 flex items-center gap-3">
        <ScriptAccent text="this wasn't designed" />
        <MicroAnimation type="asterisk" />
      </div>
      <p className="mt-6 max-w-md text-body-lg text-ink/70">
        The page you are looking for does not exist, or it has moved.
      </p>
      <Link
        href="/"
        className="label-mono group mt-10 flex items-center gap-2 rounded-full border border-ink px-6 py-3 transition-colors hover:bg-ink hover:text-background"
      >
        Back home
        <ArrowUpRight
          size={14}
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </Link>
    </section>
  );
}
