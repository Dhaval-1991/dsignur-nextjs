import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { solutions } from '@/data/solutions';
import { CtaBand } from '@/components/site/CtaBand';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export const metadata = {
  title: 'Solutions',
  description: 'Goal-based solutions from DSIGNUR — build a brand, launch a website, grow online, create content, and campaign design.',
};

export default function SolutionsPage() {
  return (
    <section className="bg-background pt-24 md:pt-28">
      <div className="container-sitee px-6 lg:px-10">
        <div className="mb-16 md:mb-24">
          <h1 className="font-sans text-display-sm font-medium tracking-tight text-balance pacifico-font title-accent-bg">
            What are you trying to do?
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-ink/70">
            We package our disciplines around goals, not deliverables. Pick the
            outcome you are after — we will bring the team to get you there.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <ScriptAccent text="start with the right idea" />
            <MicroAnimation type="dot" />
          </div>
        </div>

        <div className="space-y-20 md:space-y-28">
          {solutions.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </div>
      </div>

      <CtaBand />
    </section>
  );
}

function SolutionCard({ solution }: { solution: (typeof solutions)[number] }) {
  return (
    <Link
      href={`/solutions/${solution.slug}`}
      className="solution-card group block"
    >
      <div className="solution-card-inner">
        {/* Left: index + heading + tagline + CTA */}
        <div className="solution-card-left min-w-0">
          <div className="flex items-baseline gap-4 mb-4">
            <span className="label-mono-sm text-muted">{solution.index}</span>
            <span className="h-px w-8 bg-muted flex-shrink-0" />
            <span className="label-mono-sm text-muted">Solution</span>
          </div>

          {/* Controlled two-line heading: "Launch a" / "Website" */}
          <h2 className="solution-title font-sans font-medium tracking-tight text-display-sm lg:text-display-md pacifico-font title-accent-bg">
            {solution.titleLine1 ? (
              <>
                <span className="solution-title-line">{solution.titleLine1} {solution.titleLine2}</span>
                {/* <span className="solution-title-line"></span> */}
              </>
            ) : (
              <span className="solution-title-line">{solution.title}</span>
            )}
          </h2>

          <p className="mt-4 text-body-lg text-ink/70 max-w-xs">
            {solution.tagline}
          </p>
          <span className="label-mono mt-6 inline-flex items-center gap-2 border-b border-ink pb-1 transition-colors group-hover:text-primary">
            Explore
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        {/* Right: description + deliverable pills */}
        <div className="solution-card-right min-w-0">
          <p className="text-body-lg text-ink/70">
            {solution.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {solution.deliverables.map((d) => (
              <span
                key={d}
                className="label-mono-sm rounded-full border border-ink/20 px-3 py-1.5 text-muted"
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
