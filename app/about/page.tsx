import Image from 'next/image';
import { studio, values, team, process } from '@/data/studio';
import { CtaBand } from '@/components/site/CtaBand';
import { ScriptAccent } from '@/components/site/ScriptAccent';
import { MicroAnimation } from '@/components/site/MicroAnimation';

export const metadata = {
  title: 'About',
  description: 'DSIGNUR is an independent creative and digital agency in Ahmedabad, India.',
};

export default function AboutPage() {
  return (
    <section className="bg-background pt-24 md:pt-28">
      <div className="container-siteee px-6 lg:px-10">
        <div className="mb-16 md:mb-24">
          <h1 className="text-display-sm font-medium tracking-tight text-balance reddit-sans-font title-accent-bg">
            An agency for work that holds up
          </h1>
          <p className="mt-6 max-w-2xl text-body-lg text-ink/70">
            {studio.intro}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <ScriptAccent text="independent by choice" />
            <MicroAnimation type="dot" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16 mb-16 md:mb-24">
          <div className="md:col-span-8">
            <p className="label-mono-sm text-black mb-4">Manifesto</p>
            <p className="reddit-sans-font text-heading-md font-medium tracking-tight text-balance">
              {studio.manifesto}
            </p>
          </div>
          <div className="md:col-span-4 md:pt-8">
            <div className="grid grid-cols-1 gap-5">
              {studio.stats.map((stat) => (
                <div key={stat.label} className="border-t border-ink/10 pt-4">
                  <p className="font-sans text-[30px] font-medium tracking-tight">
                    {stat.value}
                  </p>
                  <p className="label-mono-sm text-muted mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-16 md:mb-24">
          <div className="mb-12">
            <p className="label-mono-sm text-black mb-4">What we believe</p>
            <h2 className="reddit-sans-font text-display-sm font-medium tracking-tight title-accent-bg">
              Principles
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
            {values.map((value) => (
              <div key={value.index} className="border-t border-ink/10 pt-6">
                <div className="flex items-center gap-4 mb-3">
                  <span className="label-mono-md text-primary">{value.index}</span>
                  <h3 className="reddit-sans-font text-[28px] lg:text-[34px] !font-medium tracking-tight">
                    {value.title}
                  </h3>
                </div>
                <p className="text-body-lg">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16 md:mb-24">
          <div className="mb-12">
            <p className="label-mono-sm text-black mb-4">How we work</p>
            <h2 className="reddit-sans-font text-display-sm font-medium tracking-tight title-accent-bg">
              Process
            </h2>
          </div>
          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-5 md:gap-6">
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

        <div className="mb-16 md:mb-24">
          <div className="mb-12">
            <p className="label-mono-sm text-muted mb-4">The team</p>
            <h2 className="reddit-sans-font text-display-sm font-medium tracking-tight  title-accent-bg">
              People behind the work
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
            {team.map((member) => (
              <div key={member.name}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-secondary mb-4">
                  <Image
                    src={member.image.src}
                    alt={member.image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover grayscale transition-all duration-700 hover:grayscale-0"
                  />
                </div>
                <h3 className="font-sans text-heading-sm font-medium tracking-tight">
                  {member.name}
                </h3>
                <p className="label-mono-sm text-primary mt-1">{member.role}</p>
                <p className="text-body-sm text-ink/70 mt-3">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CtaBand />
    </section>
  );
}
