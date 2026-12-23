import { studio } from '@/data/studio';

export function Manifesto() {
  return (
    <section className="bg-background py-22 md:py-38">
      <div className="container-site">
        <div className="max-w-4xl">
          <p className="label-mono-sm text-muted mb-8">— Manifesto</p>
          <p className="font-sans text-heading-lg font-medium tracking-tight text-balance md:text-display-sm">
            {studio.manifesto}
          </p>
        </div>
      </div>
    </section>
  );
}
