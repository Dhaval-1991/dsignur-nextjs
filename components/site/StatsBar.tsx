import { studio } from '@/data/studio';

export function StatsBar() {
  return (
    <section className="bg-background border-y border-ink/10 py-16 md:py-22">
      <div className="container-site">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {studio.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <p className="font-sans text-display-sm font-medium tracking-tight md:text-display-md">
                {stat.value}
              </p>
              <p className="label-mono-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
